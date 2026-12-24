/* Dictado de la tarjeta: recibe un WAV corto y devuelve su transcripción.
   El idioma lo detecta el modelo. No guarda ni registra audio ni texto. */
import { Buffer } from "node:buffer";

const MODEL = "@cf/openai/whisper-large-v3-turbo";
const MAX_BYTES = 2_000_000; // 60 s de WAV mono de 16 kHz y 16 bits, con margen

async function humanVerified(token, ip, env) {
  if (!token || token.length > 2048) return false;
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: env.TURNSTILE_SECRET, response: token, remoteip: ip }),
  });
  const result = await response.json();
  return result.success === true && result.hostname === new URL(env.ALLOWED_ORIGIN).hostname;
}

async function readLimited(body) {
  const chunks = [];
  let size = 0;
  for await (const chunk of body) {
    size += chunk.byteLength;
    if (size > MAX_BYTES) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

async function handle(request, env) {
  const cors = {
    "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Turnstile-Token",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
    "Cache-Control": "no-store",
  };
  const reply = (data, status = 200) => Response.json(data, { status, headers: cors });

  if (request.headers.get("Origin") !== env.ALLOWED_ORIGIN) return reply({ error: "origin" }, 403);
  if (new URL(request.url).pathname !== "/transcribe") return reply({ error: "path" }, 404);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (request.method !== "POST") return reply({ error: "method" }, 405);
  if (request.headers.get("Content-Type") !== "audio/wav") return reply({ error: "type" }, 415);
  if (!env.AI || !env.RATE_LIMITER || !env.TURNSTILE_SECRET) return reply({ error: "unavailable" }, 503);
  if (Number(request.headers.get("Content-Length")) > MAX_BYTES) return reply({ error: "size" }, 413);

  try {
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    if (!(await env.RATE_LIMITER.limit({ key: ip })).success) return reply({ error: "rate" }, 429);
    if (!(await humanVerified(request.headers.get("X-Turnstile-Token"), ip, env))) return reply({ error: "verification" }, 403);

    if (!request.body) return reply({ error: "audio" }, 400);
    const audio = await readLimited(request.body);
    if (!audio) return reply({ error: "size" }, 413);
    if (audio.toString("latin1", 0, 4) !== "RIFF" || audio.toString("latin1", 8, 12) !== "WAVE") return reply({ error: "audio" }, 400);

    const output = await env.AI.run(MODEL, { audio: audio.toString("base64"), task: "transcribe", vad_filter: true });
    return reply({ text: (output.text || "").trim(), language: output.transcription_info?.language || null });
  } catch {
    return reply({ error: "unavailable" }, 503);
  }
}

export default { fetch: handle };
