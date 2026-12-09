# Piloto de tarjeta conversacional
La tarjeta V3 mantiene la foto y los contactos de V2. No hay registro de visitantes ni almacenamiento de descripciones. Sin endpoint configurado funciona el envío directo, sin IA.
## Activación
1. Crear o acceder a una cuenta Cloudflare y mantener Workers Free. Revisar el DPA, condiciones, transferencias y aviso de privacidad antes de aceptar datos reales. Desactivar logs de contenido y no activar AI Gateway logging/caching.
2. Desde un clon del repositorio: cd card-ai; npx wrangler login; npx wrangler deploy. Confirmar que AI y RATE_LIMITER aparecen como bindings. Si el modelo no está disponible en Free, elegir un modelo compatible en el catálogo, sin activar pago automáticamente.
3. Probar /compose con un origen permitido, consentimiento true y texto ficticio. Comprobar respuestas en es/it/en, error sin consentimiento, límite de longitud y límite de frecuencia. Verificar no se escriben descripciones en logs. CORS no constituye autenticación; antes de difusión amplia añadir Turnstile verificado en servidor y controlar cuota.
4. Editar config.js con la URL HTTPS real del Worker, terminada en /compose. No introducir tokens. Confirmar que GitHub Pages publicó tarjeta-v3.html y config.js.
5. Probar móvil Android/iOS, cambio de idioma, edición de borrador, error de IA y apertura WhatsApp sin enviar. No enviar mensajes reales de prueba sin autorización.
## Datos
Entrada: description, lang, consent. Salida: message, lead {schemaVersion, category, profile, summary}. La clasificación se mantiene solo en memoria de la página y se descarta al modificar el borrador. No hay CRM ni automatización de WhatsApp todavía. La persona decide si abre WhatsApp y si envía el mensaje.
