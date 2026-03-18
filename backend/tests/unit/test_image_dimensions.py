import pytest

from misifus_api.domain.errors import DomainValidationError
from misifus_api.domain.value_objects.image_dimensions import ImageDimensions


def test_image_dimensions_validates_positive_values() -> None:
    with pytest.raises(DomainValidationError):
        ImageDimensions(width=0, height=100)


def test_image_dimensions_exposes_aspect_ratio() -> None:
    dimensions = ImageDimensions(width=1920, height=1080)

    assert dimensions.aspect_ratio == pytest.approx(16 / 9)
