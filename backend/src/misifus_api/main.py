from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from misifus_api.config import get_settings
from misifus_api.interfaces.http.routers import health, jobs, presets


def create_app() -> FastAPI:
    settings = get_settings()

    app = FastAPI(
        title=settings.api_title,
        version=settings.api_version,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.allowed_origins,
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["*"],
    )

    app.include_router(health.router, prefix="/api/v1")
    app.include_router(jobs.router, prefix="/api/v1")
    app.include_router(presets.router, prefix="/api/v1")

    return app


app = create_app()
