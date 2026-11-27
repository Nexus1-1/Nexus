from pydantic import BaseModel
from typing import Optional, Any


class VideojuegoOut(BaseModel):
    id: str
    title: Optional[str] = None
    nombre: Optional[str] = None
    name: Optional[str] = None
    description: Optional[str] = None
    descripcion: Optional[str] = None
    image: Optional[str] = None
    imagen: Optional[str] = None
    category: Optional[str] = None
    categoria: Optional[str] = None
    metascore: Optional[int] = None
    rating: Optional[float] = None
    valoracion: Optional[Any] = None
    created_at: Optional[str] = None

    class Config:
        extra = "allow"


class HealthOut(BaseModel):
    status: str = "ok"
    app: str = "NEXUS Games API"
    version: str = "3.0"
