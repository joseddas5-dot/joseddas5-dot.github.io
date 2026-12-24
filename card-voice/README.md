# Dictado por voz de la tarjeta

El visitante graba hasta 60 segundos, en cualquier idioma, y el texto aparece en el campo de `tarjeta.html`, donde puede corregirlo. Es un Worker separado de `joseg-card-ai`: si falla o se apaga, el resto de la tarjeta sigue funcionando.

## Activación
1. `cd card-voice`, `npx wrangler login`, `npx wrangler deploy`.
2. `npx wrangler secret put TURNSTILE_SECRET` y pegar la clave secreta del widget de Turnstile que ya usa la tarjeta. Sin ella, el Worker rechaza todo.
3. Comprobar que la dirección publicada coincide con la de `config.js`.

Para apagar el dictado, dejar vacía la dirección de `config.js`.

## Datos
La página convierte la grabación a WAV mono de 16 kHz y la envía solo cuando el visitante termina de grabar. El Worker la pasa a Workers AI (Whisper large v3 turbo) y devuelve el texto. No guarda ni registra audio ni texto.

## Límites
5 grabaciones por minuto y dirección IP. El plan gratuito de Workers AI da 10.000 neuronas al día, compartidas con `joseg-card-ai`; un minuto de audio gasta unas 47. Al agotarse, el visitante ve un aviso y puede escribir.
