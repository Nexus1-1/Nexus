from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import videojuegos

app = FastAPI(title="GameDex API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,  # <-- Aquí faltaba la coma
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(videojuegos.router)


@app.get("/")
def root():
    return {"mensaje": "GameDex API funcionando correctamente"}