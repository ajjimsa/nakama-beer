# Nakama Beer MVP

Prototipo estático para validar la idea de "Consejos de mierda".

## Probar en local

```bash
cd /Users/antonio/ajjimsa_projects/nakama-beer-mvp
npm install
cp .env.example .env
npm run dev
```

Abre `http://localhost:4173`.

Para probar NVIDIA, pega en `.env` una key de NVIDIA:

```bash
NVIDIA_API_KEY=tu_api_key
NVIDIA_MODEL=meta/llama-3.3-70b-instruct
```

La key se usa solo desde `server.js`; no se expone en el navegador. Si no hay `NVIDIA_API_KEY`, el servidor puede caer a Gemini si existe `GEMINI_API_KEY`.

## Qué incluye

- Entrada de drama.
- Selección de colegas/personajes.
- Creación rápida de un colega personalizado.
- Generador demo sin API ni coste.
- Backend local con NVIDIA API, fallback opcional a Gemini y fallback demo si la API falla.
- Copia del resultado en texto.
- Descarga de una imagen compartible.

## Siguiente paso lógico

Cuando el formato haga gracia, mover `server.js` a un backend desplegable:

```js
generateAdvice({ problem, friends, language: "es" })
```
