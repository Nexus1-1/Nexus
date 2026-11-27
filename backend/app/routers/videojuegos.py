from fastapi import APIRouter
from app.schemas.videojuegos import VideojuegoCreate, VideojuegoPatch
from app.services import videojuego_service

router = APIRouter(prefix="/videojuegos", tags=["Videojuegos"])


@router.get("")
def get_videojuegos():
    return videojuego_service.listar_juegos()


@router.get("/{id}")
def get_videojuego(id: int):
    return videojuego_service.obtener_juego(id)


@router.post("", status_code=201)
def post_videojuego(datos: VideojuegoCreate):
    return videojuego_service.crear_juego(datos)


@router.put("/{id}")
def put_videojuego(id: int, datos: VideojuegoCreate):
    return videojuego_service.actualizar_juego_put(id, datos)


@router.patch("/{id}")
def patch_videojuego(id: int, cambios: VideojuegoPatch):
    return videojuego_service.editar_juego_patch(id, cambios)


@router.delete("/{id}")
def delete_videojuego(id: int):
    return videojuego_service.borrar_juego(id)
