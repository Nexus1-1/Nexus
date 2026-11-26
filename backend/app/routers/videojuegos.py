from fastapi import APIRouter
from app.schemas import VideojuegoOut

router = APIRouter(tags=["videojuegos"])

# Catálogo demo alineado con el frontend (showcase-games)
DEMO_GAMES: list[dict] = [
    {
        "id": "zelda",
        "title": "The Legend of Zelda: Breath of the Wild",
        "nombre": "The Legend of Zelda: Breath of the Wild",
        "description": "Despierta tras un letargo de cien años y explora el inmenso y salvaje reino de Hyrule.",
        "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBh9x_5LXy3NyiBy0g7fRdalw07d0y9rTpeUksj8RWYw1y2eADFs2KadwCD-AnZER2ZtPObHyoJlQ7P12VsaTFiwMLGXt8VuTGYvFKcYVm6rM3JPDzdunuf-IFKYUrSalZg1VZuPbmWBc1m8TZOub_F8BsEE4cq7YuD1AGBcVM2n2nE49ALjPrlnor1JvdvPlnd91fX0iPGCEJZsWUV87TR2wcGw1g_0Tuj7bZAMZ9v",
        "category": "accion",
        "categoria": "accion",
        "metascore": 97,
        "valoracion": 97,
    },
    {
        "id": "cyberpunk",
        "title": "Cyberpunk 2077: Phantom Liberty",
        "nombre": "Cyberpunk 2077: Phantom Liberty",
        "description": "Sumérgete en la megalópolis obsesionada con el poder, el glamur y la modificación corporal.",
        "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAHk5efEMZmrMOzpTz3JZ2dgYpHZNFsKTz4y9-WzXZEQBb8rg4bYOg-_fWUyuM8s2h6fsBZpE367qtfUEtARXOBqypE0CRhXYEM5IUhmLjlECRi3WlQNy1pD1JzTluQUANTeTVQlBaF1jQzcY0K8w493GgZ1m1Qp132rd646PTfTmpL6X3rA2jV0ATtzrQiIAfpnd42TQGpYAIlSTm0WUsOkJyVHsIQgEWxCAXZ44mY",
        "category": "ciencia-ficcion",
        "categoria": "ciencia-ficcion",
        "metascore": 86,
        "valoracion": 86,
    },
    {
        "id": "elden-ring",
        "title": "Elden Ring: Shadow of the Erdtree",
        "nombre": "Elden Ring: Shadow of the Erdtree",
        "description": "Levántate, Sinluz, y déjate guiar por la gracia para esgrimir el poder del Círculo de Elden.",
        "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBIuV9lKDvC4Y3eRSiAjZUfTw2SDitfi-vAdQufwkJPXjP4X7H9K6gc_KJG-nVZ8Qz8-OqgbFb9yvlCY51e2250t9AaFU5bCjpzENnWdgpcY92S_dGketYMAQ9zeaebyRpUGHNYWD7ddtWF5j2m7lUV2YJBSvvev5hGr0QBAd3GOXBrFxu8k-lds7Cr5PqqSn0gZlF31YiyNggpqC4HyB6NFs65HgFfp7xKftazYi5Q",
        "category": "accion",
        "categoria": "accion",
        "metascore": 96,
        "valoracion": 96,
    },
    {
        "id": "silent-hill-2",
        "title": "Silent Hill 2: Remake",
        "nombre": "Silent Hill 2: Remake",
        "description": "Adéntrate en la niebla opresiva de Silent Hill tras recibir una carta imposible.",
        "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBIuV9lKDvC4Y3eRSiAjZUfTw2SDitfi-vAdQufwkJPXjP4X7H9K6gc_KJG-nVZ8Qz8-OqgbFb9yvlCY51e2250t9AaFU5bCjpzENnWdgpcY92S_dGketYMAQ9zeaebyRpUGHNYWD7ddtWF5j2m7lUV2YJBSvvev5hGr0QBAd3GOXBrFxu8k-lds7Cr5PqqSn0gZlF31YiyNggpqC4HyB6NFs65HgFfp7xKftazYi5Q",
        "category": "terror",
        "categoria": "terror",
        "metascore": 89,
        "valoracion": 89,
    },
    {
        "id": "horizon",
        "title": "Horizon Forbidden West: Complete Edition",
        "nombre": "Horizon Forbidden West: Complete Edition",
        "description": "Acompaña a Aloy mientras desafía el Oeste Prohibido, una frontera majestuosa pero letal.",
        "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDXynehchOJW9myQvXrpuGFjT_gfxkqz-5eJuPr8Nf5AL9MWDDOXZVxsRnfuYFulG2VqOCKPAL8QsfBa5TMqc932TFNsKe_JjmWSu2r4zYFYay93kLTptFtLiGwf3npyctd0La4IB5uY7k2ebOgXM9RdyjRlWG5wCFdQNnvwuqhXAR8hXiXOtZ600IKsN-ppxHwMomxioF5VdmiGvk0mJYANT0jNHzNv65YmfR1u0K",
        "category": "ciencia-ficcion",
        "categoria": "ciencia-ficcion",
        "metascore": 88,
        "valoracion": 88,
    },
]


@router.get("/videojuegos", response_model=list[VideojuegoOut])
@router.get("/games", response_model=list[VideojuegoOut])
@router.get("/api/videojuegos", response_model=list[VideojuegoOut])
@router.get("/api/games", response_model=list[VideojuegoOut])
async def list_videojuegos():
    """Lista de videojuegos para el frontend NEXUS Showcase."""
    return DEMO_GAMES


@router.get("/videojuegos/{game_id}", response_model=VideojuegoOut)
async def get_videojuego(game_id: str):
    for g in DEMO_GAMES:
        if g["id"] == game_id:
            return g
    from fastapi import HTTPException

    raise HTTPException(status_code=404, detail="Videojuego no encontrado")
