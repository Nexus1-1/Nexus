from fastapi import APIRouter, HTTPException
from app.schemas.videojuegos import VideojuegoCreate, VideojuegoResponse
from app.services import videojuego_service

router = APIRouter(prefix="/videojuegos", tags=["Videojuegos"])


@router.get("/", response_model=list[VideojuegoResponse])
def listar_videojuegos():
    return videojuego_service.get_all_videojuegos()


@router.post("/", response_model=VideojuegoResponse, status_code=201)
def crear_videojuego(data: VideojuegoCreate):
    try:
        return videojuego_service.create_videojuego(data)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
