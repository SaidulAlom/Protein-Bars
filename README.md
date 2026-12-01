# Stride — Plant Protein Bars

A single-page Next.js App Router project for the Stride plant protein bar concept. The landing page includes the Three.js carousel and travelling bar, flavour/shop sections, and pack builder.

## Run locally

```bash
npm install
npm run dev
```

The development server binds to `0.0.0.0:3000` for preview hosting. Production build and start:

```bash
npm run build
npm start
```

## Project structure

- `app/page.jsx` — page structure and client runtime bootstrap
- `app/layout.jsx` — document metadata and global stylesheet
- `app/globals.css` — page styling and embedded font faces
- `app/stride-runtime.js` — Three.js rendering and page interactions
