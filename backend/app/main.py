from fastapi import FastAPI
from app.routers import videojuegos

app = FastAPI(title="Nexus API")

app.include_router(videojuegos.router)
