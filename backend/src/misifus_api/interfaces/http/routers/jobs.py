from typing import Literal

from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel

router = APIRouter(prefix="/jobs", tags=["jobs"])


class JobRequest(BaseModel):
    job_type: Literal["remove-background", "resize", "enhance-basic"]


class JobResponse(BaseModel):
    accepted: bool
    message: str


@router.post("", response_model=JobResponse, status_code=status.HTTP_202_ACCEPTED)
def create_job(payload: JobRequest) -> JobResponse:
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail=f"Job pipeline '{payload.job_type}' is not implemented yet.",
    )
