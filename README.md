# Asistente de normativa argentina con IA

API serverless que responde preguntas sobre la Ley 24.240 de Defensa del Consumidor, usando solo el texto oficial y citando el artículo.

**Demo:** https://asistente-docs.santiagobazan.workers.dev/preguntar?q=Cuanto%20dura%20la%20garantia%20de%20un%20celular%20usado

## Cómo funciona

1. Convierte la pregunta y los artículos en embeddings.
2. Busca los 3 artículos más parecidos (similitud coseno).
3. Un LLM responde usando solo esos artículos, cita la fuente y avisa si no encuentra la respuesta.

## Tecnologías

TypeScript, Cloudflare Workers y Workers AI (bge-m3 y Gemma 4)

## Límites

- Incluye 6 artículos, copiados del texto oficial en diciembre de 2026.
- La IA puede equivocarse. No reemplaza a un abogado.

## Próximos pasos

- Guardar los embeddings en Vectorize
- Controlar automáticamente si una norma cambió