from dataclasses import dataclass, field
from pathlib import Path
from uuid import UUID, uuid4

from misifus_api.domain.value_objects.image_dimensions import ImageDimensions


@dataclass(frozen=True, slots=True)
class ImageAsset:
    filename: str
    content_type: str
    dimensions: ImageDimensions
    path: Path | None = None
    asset_id: UUID = field(default_factory=uuid4)
