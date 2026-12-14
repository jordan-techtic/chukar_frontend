# chukar_frontend

Frontend for the Chukar marketing calendar.

## Development

```bash
npm install --legacy-peer-deps
cp .env.example .env
npm run dev
```

Set `VITE_API_URL` to the backend origin (default `http://127.0.0.1:8001`). API paths include `/api/v1/...`.

## Scripts

- `npm run dev` — Vite dev server
- `npm run build` — production build
- `npm run typecheck` — TypeScript
- `npm run lint` — ESLint
- `npm run test` — Vitest