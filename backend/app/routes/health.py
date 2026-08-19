"""
OGXAI ProductIQ - Health Endpoint
"""

from datetime import datetime
from fastapi import APIRouter
from ..services.ai_service import AIService, DEMO_MODE
from ..schemas.product import HealthResponse

router = APIRouter(tags=["System"])

@router.get("/health", response_model=HealthResponse)
def health_check():
    """Returns service health, Gemini API configuration status, and active mode."""
    return HealthResponse(
        status="ok",
        service="OGXAI ProductIQ API",
        version="1.0.0",
        geminiConfigured=AIService.is_gemini_configured(),
        demoMode=DEMO_MODE or not AIService.is_gemini_configured(),
        timestamp=datetime.utcnow().isoformat()
    )
