from fastapi import FastAPI
from app.routers import videojuegos

app = FastAPI(title="GameDex API")

app.include_router(videojuegos.router)
