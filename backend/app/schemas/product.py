"""
OGXAI ProductIQ - Pydantic Schemas
Strict data contracts for AI extraction, validation, enrichment, and API endpoints.
"""

from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field
from datetime import datetime

class SourceEvidence(BaseModel):
    document: Optional[str] = None
    page: Optional[int] = None
    snippet: Optional[str] = None
    boundingBox: Optional[Dict[str, Any]] = None

class SpecificationItem(BaseModel):
    id: Optional[str] = None
    field: str
    key: Optional[str] = None
    value: str
    unit: Optional[str] = None
    confidence: int = Field(default=95, ge=0, le=100)
    status: str = Field(default="verified")  # verified | suggested | review | rejected
    isAiEnriched: bool = False
    enrichmentReason: Optional[str] = None
    source: Optional[SourceEvidence] = None

class EnrichmentItem(BaseModel):
    id: Optional[str] = None
    specKey: str
    field: str
    suggestedValue: str
    confidence: int = Field(default=80, ge=0, le=100)
    reason: str
    warning: Optional[str] = None
    actionStatus: str = Field(default="pending")  # pending | accepted | rejected

class ValidationCheck(BaseModel):
    id: Optional[str] = None
    field: str
    status: str = Field(default="passed")  # passed | warning | failed
    severity: str = Field(default="low")   # low | medium | high
    message: str
    type: str = Field(default="deterministic")

class ValidationSummary(BaseModel):
    overallStatus: str = "PASSED"
    summary: str = ""
    checks: List[ValidationCheck] = []

class IntelligenceMetrics(BaseModel):
    completeness: int = 85
    accuracy: int = 90
    consistency: int = 88
    sourceCoverage: int = 85
    aiConfidence: int = 88

class ProductOverview(BaseModel):
    brand: Optional[str] = None
    model: Optional[str] = None
    category: Optional[str] = None
    productType: Optional[str] = None
    frameSize: Optional[str] = None
    poles: Optional[str] = None
    application: Optional[str] = None
    coolingMethod: Optional[str] = None
    mountingType: Optional[str] = None
    insulationClass: Optional[str] = None

class ProductBase(BaseModel):
    id: str
    name: str
    subtitle: Optional[str] = None
    brand: str
    model: str
    category: str
    productType: Optional[str] = None
    application: Optional[str] = None
    score: int = 0
    status: str = "Needs Review"
    sourceDocument: Optional[str] = None
    sourceFileSize: Optional[str] = None
    sourcePageCount: Optional[int] = 1
    description: Optional[str] = None
    overview: Optional[Dict[str, Any]] = None
    intelligenceMetrics: Optional[IntelligenceMetrics] = None
    uploadedAt: Optional[str] = None
    updatedAt: Optional[str] = None
    specifications: List[SpecificationItem] = []
    aiEnrichments: List[EnrichmentItem] = []
    validation: Optional[ValidationSummary] = None

class ProductListResponse(BaseModel):
    success: bool = True
    data: List[ProductBase]
    total: int

class ProductDetailResponse(BaseModel):
    success: bool = True
    data: ProductBase

class EnrichmentActionRequest(BaseModel):
    action: str = Field(..., pattern="^(accepted|rejected|pending)$")

class AnalyzeResponse(BaseModel):
    success: bool = True
    productId: str
    status: str = "completed"
    message: str = "Product intelligence successfully extracted and validated"
    product: ProductBase

class HealthResponse(BaseModel):
    status: str = "ok"
    service: str = "OGXAI ProductIQ API"
    version: str = "1.0.0"
    geminiConfigured: bool = False
    demoMode: bool = True
    timestamp: str

class DashboardStatsResponse(BaseModel):
    success: bool = True
    data: Dict[str, Any]

class AnalyticsResponse(BaseModel):
    success: bool = True
    data: Dict[str, Any]
