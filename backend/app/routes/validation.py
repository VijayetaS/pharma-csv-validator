"""
Validation API routes for the Pharma CSV Validation Assistant.

All endpoints are async and delegate AI work to ICAService.
The frontend must only call these endpoints — it never contacts
ICA or Watsonx directly.

Endpoints
---------
POST /api/validate                 — Review a URS document for compliance gaps
POST /api/generate-test-scripts    — Generate IQ, OQ, or UAT test scripts
POST /api/upload-document          — Upload a company SOP to the knowledge base
GET  /api/health                   — Service health/readiness check
"""

import logging
from typing import Literal

from fastapi import APIRouter, HTTPException, UploadFile, File, status
from pydantic import BaseModel, Field

from app.services.ica_service import ICAService

logger = logging.getLogger(__name__)

router = APIRouter(tags=["Validation"])

# Shared service instance (stateless — safe to reuse across requests)
_ica = ICAService()


# ---------------------------------------------------------------------------
# Request / response models
# ---------------------------------------------------------------------------


class ValidatorProfileModel(BaseModel):
    """Snapshot of the validator's context used to select applicable regulations."""

    company_name: str = Field(..., description="Company or sponsor name")
    company_location: str = Field(..., description="Primary operating country")
    target_markets: list[str] = Field(
        ..., description="Markets where the product will be sold (e.g. ['US', 'EU'])"
    )
    product_type: Literal[
        "PHARMACEUTICAL", "BIOLOGIC", "DEVICE", "API", "CLINICAL"
    ] = Field(..., description="GxP product category")
    gamp5_category: Literal["1", "2", "3", "4", "5"] = Field(
        ..., description="GAMP5 software category of the system under validation"
    )


class ValidateRequest(BaseModel):
    """Request body for POST /api/validate."""

    validator_profile: ValidatorProfileModel
    urs_text: str = Field(
        ...,
        description="Full text of the User Requirements Specification document",
        min_length=50,
    )


class GenerateTestScriptsRequest(BaseModel):
    """Request body for POST /api/generate-test-scripts."""

    urs_requirements: str = Field(
        ...,
        description="URS requirements text to generate test scripts from",
        min_length=20,
    )
    script_type: Literal["IQ", "OQ", "UAT"] = Field(
        ..., description="Type of test script to generate"
    )
    gamp5_category: Literal["1", "2", "3", "4", "5"] = Field(
        ..., description="GAMP5 category of the system under validation"
    )


# ---------------------------------------------------------------------------
# Endpoints
# ---------------------------------------------------------------------------


@router.post("/validate", status_code=status.HTTP_200_OK)
async def validate_urs(request: ValidateRequest) -> dict:
    """Review a URS document against applicable regulatory requirements.

    The AI agent checks the URS text against FDA 21 CFR Part 11, EU Annex 11,
    ALCOA+ principles, and GAMP5 guidance based on the validator's profile,
    then returns structured findings and compliance gaps.

    Args:
        request: Validator profile and the raw URS document text.

    Returns:
        A dictionary containing ``status``, ``result`` (findings and gaps),
        and the raw ICA response.

    Raises:
        HTTPException 500: If the ICA workflow call fails.
    """
    prompt = (
        f"You are a pharmaceutical Computer System Validation (CSV) expert. "
        f"Review the following User Requirements Specification (URS) document "
        f"for a {request.validator_profile.product_type} company operating in "
        f"{request.validator_profile.company_location} targeting markets: "
        f"{', '.join(request.validator_profile.target_markets)}. "
        f"The system is GAMP5 category {request.validator_profile.gamp5_category}. "
        f"Identify all compliance gaps against FDA 21 CFR Part 11, EU Annex 11, "
        f"ALCOA+ principles, and GAMP5 guidance. "
        f"For each gap provide: requirement reference, gap description, "
        f"regulatory citation, severity (Critical/Major/Minor), and recommendation.\n\n"
        f"URS DOCUMENT:\n{request.urs_text}"
    )

    context = {
        "validator_profile": request.validator_profile.model_dump(),
        "task": "URS_REVIEW",
    }

    try:
        result = await _ica.call_assistant(
            message=prompt,
            validator_profile=request.validator_profile.model_dump(),
        )
    except RuntimeError as exc:
        logger.error("URS validation workflow failed: %s", exc)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Validation service error: {exc}",
        ) from exc

    return {"status": "success", "result": result}


@router.post("/generate-test-scripts", status_code=status.HTTP_200_OK)
async def generate_test_scripts(request: GenerateTestScriptsRequest) -> dict:
    """Generate IQ, OQ, or UAT test scripts from URS requirements.

    The AI agent produces fully structured test scripts including test
    objectives, step-by-step procedures, expected results, evidence
    requirements, and regulatory citations aligned with the selected
    script type and GAMP5 category.

    Args:
        request: URS requirements text, script type (IQ/OQ/UAT), and
            GAMP5 category.

    Returns:
        A dictionary containing ``status`` and ``result`` (the generated
        test script text).

    Raises:
        HTTPException 500: If the ICA workflow call fails.
    """
    script_guidance = {
        "IQ": (
            "Installation Qualification — verify hardware, software components, "
            "and network connections are correctly installed per vendor specifications."
        ),
        "OQ": (
            "Operational Qualification — verify all system functions operate as "
            "designed, with full positive, negative, and boundary testing. "
            "Cover all FDA 21 CFR Part 11 security and audit trail requirements."
        ),
        "UAT": (
            "User Acceptance Testing — verify the system meets business process "
            "requirements from the end-user perspective, including go-live readiness."
        ),
    }

    prompt = (
        f"You are a pharmaceutical CSV validation expert. "
        f"Generate a complete {request.script_type} "
        f"({script_guidance[request.script_type]}) test script "
        f"for a GAMP5 category {request.gamp5_category} system. "
        f"For each test include: test ID, title, objective, prerequisites, "
        f"step-by-step procedure, expected result, actual result field, "
        f"pass/fail criteria, evidence required, regulatory basis (FDA/EU/ALCOA+), "
        f"and tester/date signature fields.\n\n"
        f"URS REQUIREMENTS:\n{request.urs_requirements}"
    )

    context = {
        "script_type": request.script_type,
        "gamp5_category": request.gamp5_category,
        "task": "GENERATE_TEST_SCRIPT",
    }

    try:
        result = await _ica.call_assistant(
            message=prompt,
            validator_profile={
                "gamp5_category": request.gamp5_category,
            },
        )
    except RuntimeError as exc:
        logger.error("Test script generation workflow failed: %s", exc)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Test script generation error: {exc}",
        ) from exc

    return {"status": "success", "result": result}


@router.post("/upload-document", status_code=status.HTTP_200_OK)
async def upload_document(file: UploadFile = File(...)) -> dict:
    """Upload a company SOP or work instruction to the dynamic knowledge base.

    Documents uploaded here are added to Layer 2 (company-specific) of the
    knowledge base.  The regulatory Layer 1 documents are never modified.

    Accepted file types: .pdf, .docx, .txt, .md

    Args:
        file: The uploaded file from a multipart/form-data request.

    Returns:
        A dictionary with ``status``, ``filename``, and upload ``detail``.

    Raises:
        HTTPException 400: If the file type is not supported.
        HTTPException 500: If the ICA upload call fails.
    """
    allowed_extensions = {".pdf", ".docx", ".txt", ".md"}
    suffix = (
        "." + file.filename.rsplit(".", 1)[-1].lower()
        if file.filename and "." in file.filename
        else ""
    )

    if suffix not in allowed_extensions:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=(
                f"Unsupported file type '{suffix}'. "
                f"Allowed: {', '.join(sorted(allowed_extensions))}"
            ),
        )

    file_content = await file.read()

    try:
        result = await _ica.upload_document(
            file_content=file_content,
            filename=file.filename,
        )
    except RuntimeError as exc:
        logger.error("Document upload failed: %s", exc)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Document upload error: {exc}",
        ) from exc

    return result


@router.get("/health", status_code=status.HTTP_200_OK)
async def api_health() -> dict:
    """Return the readiness status of the validation API.

    Returns:
        A dictionary confirming the service is running and listing
        available endpoint groups.
    """
    return {
        "status": "ok",
        "service": "pharma-csv-validator-api",
        "endpoints": [
            "POST /api/validate",
            "POST /api/generate-test-scripts",
            "POST /api/upload-document",
            "GET  /api/health",
        ],
    }
