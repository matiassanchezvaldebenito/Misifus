from misifus_api.application.dto.health_status import HealthStatusDTO
from misifus_api.config import Settings


class GetHealthStatus:
    """Return a lightweight status payload for UI and smoke checks."""

    def __call__(self, settings: Settings) -> HealthStatusDTO:
        return HealthStatusDTO(
            status="ok",
            environment=settings.env,
            version=settings.api_version,
        )
