from typing import Annotated

from fastapi import APIRouter, Depends

from misifus_api.application.dto.health_status import HealthStatusDTO
from misifus_api.application.use_cases.get_health_status import GetHealthStatus
from misifus_api.config import Settings, get_settings

router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthStatusDTO)
def get_health(
    settings: Annotated[Settings, Depends(get_settings)],
) -> HealthStatusDTO:
    return GetHealthStatus()(settings)
