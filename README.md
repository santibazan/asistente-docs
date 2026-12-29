# Asistente de documentos con IA

API serverless que responde preguntas sobre energía solar usando solo documentos propios, y muestra las fuentes.

**Demo:** https://asistente-docs.santiagobazan.workers.dev/preguntar?q=Cuanto%20duran%20los%20paneles

## Cómo funciona

1. Convierte la pregunta y los documentos en embeddings.
2. Busca los 2 documentos más parecidos (similitud coseno).
3. Un LLM responde usando solo esos textos y cita la fuente.

## Tecnologías

TypeScript, Cloudflare Workers y Workers AI (bge-m3 y Gemma 4)

## Correrlo en tu compu

```bash
npm install
npm install --global cf
cf auth login
cf dev
```

## Próximos pasos

- Guardar los embeddings en Vectorize
- Subir documentos propios