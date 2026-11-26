from app.core.database import supabase
from app.schemas.videojuegos import VideojuegoCreate

TABLE_NAME = "videojuegos"


def get_all_videojuegos():
    response = supabase.table(TABLE_NAME).select("*").order("id").execute()
    return response.data


def create_videojuego(data: VideojuegoCreate):
    response = supabase.table(TABLE_NAME).insert(data.model_dump()).execute()
    if not response.data:
        raise ValueError("No se pudo crear el videojuego")
    return response.data[0]