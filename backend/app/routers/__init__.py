from typing import List
from fastapi import APIRouter, HTTPException
from app.schemas.videojuegos import VideojuegoCreate, VideojuegoResponse
from app.services import videojuego_service

router = APIRouter(prefix="/videojuegos", tags=["Videojuegos"])


@router.get("/", response_model=List[VideojuegoResponse])
def list_videojuegos():
    try:
        return videojuego_service.get_all_videojuegos()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/", response_model=VideojuegoResponse, status_code=201)
def add_videojuego(data: VideojuegoCreate):
    try:
        return videojuego_service.create_videojuego(data)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))