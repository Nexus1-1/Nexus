from pydantic import BaseModel


class VideojuegoCreate(BaseModel):
    titulo: str
    plataforma: str
    horas: int | float = 0
    puntuacion: int | float = 0
    imagen_url: str | None = None
    precio: int | float = 0


class VideojuegoPatch(BaseModel):
    titulo: str | None = None
    plataforma: str | None = None
    horas: int | float | None = None
    puntuacion: int | float | None = None
    imagen_url: str | None = None
    precio: int | float | None = None
