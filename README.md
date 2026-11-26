# NEXUS Showcase

Hub de videojuegos con apartados de **Acción**, **Terror** y **Ciencia Ficción**.

## Estructura

```
Nexus/
├── backend/          # FastAPI (Python)
│   └── app/
│       ├── main.py
│       ├── routers/videojuegos.py
│       └── ...
└── design-frontend/  # React + TanStack Start + Tailwind
    └── src/
```

## Frontend

```bash
cd design-frontend
npm install   # o bun install
npm run dev
```

Variables de entorno (`.env`):

```
VITE_API_URL=https://fast-api-3-0.onrender.com
```

Para desarrollo local contra el backend local:

```
VITE_API_URL=http://localhost:8000
```

## Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Endpoints principales:

- `GET /` o `/health` — health check
- `GET /videojuegos` o `/games` — listado de juegos
- `GET /docs` — Swagger UI

## Mejoras de UI (v2)

- Animaciones de entrada (fade / scale / stagger)
- Hero destacado con el juego de mayor metascore
- Búsqueda real (tecla `/` o Ctrl+K)
- Bookmarks persistentes en localStorage
- Grid responsive (1 → 2 → 3 columnas)
- Skeleton shimmer mejorado
- Bottom nav con safe-area para móviles
- Hover lift + glow en las cards
- Compartir nativo (Web Share API)

## Deploy

- Frontend: Lovable / Vercel / Netlify
- Backend: Render (`https://fast-api-3-0.onrender.com`)
