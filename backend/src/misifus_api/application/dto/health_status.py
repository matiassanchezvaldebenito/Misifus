from pydantic import BaseModel


class HealthStatusDTO(BaseModel):
    status: str
    environment: str
    version: str
