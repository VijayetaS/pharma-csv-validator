"""
Pharma CSV Validation Assistant — FastAPI backend entry point.

Initialises the FastAPI application, configures CORS middleware,
mounts the validation router, and exposes a top-level health check.
"""

import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.validation import router as validation_router

# ---------------------------------------------------------------------------
# Logging — ensure app.services logs appear at INFO in the uvicorn console
# ---------------------------------------------------------------------------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s — %(message)s",
    datefmt="%H:%M:%S",
)
# Keep noisy third-party loggers quieter
logging.getLogger("httpx").setLevel(logging.WARNING)
logging.getLogger("httpcore").setLevel(logging.WARNING)

app = FastAPI(
    title="Pharma CSV Validation Assistant",
    description=(
        "AI-powered Pharmaceutical Computer System Validation (CSV) Assistant. "
        "Reviews URS documents for FDA 21 CFR Part 11, EU Annex 11, ALCOA+, "
        "and GAMP5 compliance, identifies gaps, and generates IQ/OQ/UAT test scripts."
    ),
    version="1.0.0",
)

# ---------------------------------------------------------------------------
# CORS — allow the React frontend (and local dev) to call the API
# ---------------------------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Routers
# ---------------------------------------------------------------------------
app.include_router(validation_router, prefix="/api")


# ---------------------------------------------------------------------------
# Top-level health check
# ---------------------------------------------------------------------------
@app.get("/health", tags=["Health"])
async def health_check() -> dict:
    """Return a simple liveness probe for load balancers and monitoring."""
    return {"status": "ok", "service": "pharma-csv-validator-backend"}
