from typing import Optional
from pydantic import BaseModel, Field


class VideojuegoBase(BaseModel):
    titulo: str = Field(..., min_length=1)
    valoracion: Optional[float] = Field(default=None, ge=0, le=10)
    precios: Optional[float] = Field(default=None, ge=0)


class VideojuegoCreate(VideojuegoBase):
    pass


class VideojuegoResponse(VideojuegoBase):
    id: int
    created_at: Optional[str] = None
