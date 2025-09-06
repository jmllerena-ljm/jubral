# JUBRAL Landing (Vite + Tailwind) — listo para Vercel

## Desarrollo local
```bash
npm i
npm run dev
```

## Build de producción
```bash
npm run build
```

## Deploy en Vercel (opción A: desde GitHub)
1. Crea un repo y sube este proyecto.
2. En https://vercel.com → New Project → Importa el repo.
3. Framework: Vite (auto-detect). Build: `npm run build`. Output: `dist`.
4. Deploy.

## Deploy con Vercel CLI (opción B)
```bash
npm i -g vercel
vercel login
vercel --prod
```
