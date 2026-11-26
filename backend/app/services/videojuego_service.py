from app.core.database import get_db
from app.schemas.videojuegos import VideojuegoCreate


def get_all_videojuegos():
    with get_db() as conn:
        with conn.cursor() as cur:
            cur.execute(
                """
                SELECT id, titulo, valoracion, precios, created_at::text
                FROM public.videojuegos
                ORDER BY id;
                """
            )
            return [dict(row) for row in cur.fetchall()]


def create_videojuego(data: VideojuegoCreate):
    with get_db() as conn:
        with conn.cursor() as cur:
            cur.execute(
                """
                INSERT INTO public.videojuegos (titulo, valoracion, precios)
                VALUES (%s, %s, %s)
                RETURNING id, titulo, valoracion, precios, created_at::text;
                """,
                (data.titulo, data.valoracion, data.precios),
            )
            row = cur.fetchone()
            if not row:
                raise ValueError("No se pudo crear el videojuego")
            return dict(row)
