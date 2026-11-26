from typing import Optional
from pydantic import BaseModel


class VideojuegoCreate(BaseModel):
    titulo: str
    valoracion: Optional[float] = None
    precios: Optional[float] = None


class VideojuegoResponse(VideojuegoCreate):
    id: int
    created_at: Optional[str] = None