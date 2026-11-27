from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.routers import videojuegos
from app.schemas import HealthOut

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    version=settings.api_version,
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(videojuegos.router)


@app.get("/", response_model=HealthOut)
@app.get("/health", response_model=HealthOut)
async def health():
    return HealthOut(
        status="ok",
        app=settings.app_name,
        version=settings.api_version,
    )


@app.get("/ping")
async def ping():
    return {"ping": "pong"}
