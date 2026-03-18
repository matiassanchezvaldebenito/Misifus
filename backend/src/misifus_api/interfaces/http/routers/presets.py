from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/presets", tags=["presets"])


class PresetDTO(BaseModel):
    key: str
    label: str
    width: int
    height: int


@router.get("", response_model=list[PresetDTO])
def list_presets() -> list[PresetDTO]:
    return [
        PresetDTO(key="whatsapp-512", label="WhatsApp 512", width=512, height=512),
        PresetDTO(key="instagram-post", label="Instagram Post", width=1080, height=1080),
        PresetDTO(key="story", label="Story / Reel / TikTok", width=1080, height=1920),
    ]
