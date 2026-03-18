FROM python:3.12-slim AS base
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
WORKDIR /app
RUN addgroup --system misifus && adduser --system --ingroup misifus misifus
COPY pyproject.toml README.md ./
COPY src ./src
RUN python -m pip install --upgrade pip && python -m pip install .

FROM base AS development
RUN python -m pip install .[dev]
EXPOSE 8000

FROM base AS production
USER misifus
EXPOSE 8000
CMD ["python", "-m", "uvicorn", "misifus_api.main:app", "--host", "0.0.0.0", "--port", "8000"]
