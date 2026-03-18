from dataclasses import dataclass

from misifus_api.domain.errors import DomainValidationError


@dataclass(frozen=True, slots=True)
class ImageDimensions:
    width: int
    height: int

    def __post_init__(self) -> None:
        if self.width <= 0 or self.height <= 0:
            raise DomainValidationError("Image dimensions must be positive integers.")

    @property
    def aspect_ratio(self) -> float:
        return self.width / self.height
