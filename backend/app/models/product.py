"""
OGXAI ProductIQ - SQLAlchemy Database Models
Defines Product, ProductSpecification, EnrichmentSuggestion, and ValidationResult tables.
"""

from datetime import datetime
import json
from sqlalchemy import (
    Column,
    String,
    Integer,
    Float,
    Boolean,
    Text,
    DateTime,
    ForeignKey,
    JSON
)
from sqlalchemy.orm import relationship
from ..database.database import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(String(100), primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    subtitle = Column(String(255), nullable=True)
    brand = Column(String(100), nullable=False, index=True)
    model = Column(String(100), nullable=False, index=True)
    category = Column(String(100), nullable=False, index=True)
    product_type = Column(String(150), nullable=True)
    application = Column(String(255), nullable=True)
    score = Column(Integer, default=0)
    status = Column(String(50), default="Needs Review", index=True)  # Validated | Needs Review | Failed
    raw_text = Column(Text, nullable=True)
    source_document = Column(String(255), nullable=True)
    source_file_size = Column(String(50), nullable=True)
    source_page_count = Column(Integer, default=1)
    description = Column(Text, nullable=True)
    overview_data = Column(JSON, nullable=True)
    intelligence_metrics = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    specifications = relationship("ProductSpecification", back_populates="product", cascade="all, delete-orphan")
    ai_enrichments = relationship("EnrichmentSuggestion", back_populates="product", cascade="all, delete-orphan")
    validations = relationship("ValidationResult", back_populates="product", cascade="all, delete-orphan")

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "subtitle": self.subtitle or f"{self.brand} {self.product_type or self.category}",
            "brand": self.brand,
            "model": self.model,
            "category": self.category,
            "productType": self.product_type,
            "application": self.application,
            "score": self.score,
            "status": self.status,
            "sourceDocument": self.source_document,
            "sourceFileSize": self.source_file_size,
            "sourcePageCount": self.source_page_count,
            "description": self.description,
            "overview": self.overview_data or {},
            "intelligenceMetrics": self.intelligence_metrics or {
                "completeness": 85,
                "accuracy": 90,
                "consistency": 88,
                "sourceCoverage": 85,
                "aiConfidence": 88
            },
            "uploadedAt": self.created_at.isoformat() if self.created_at else None,
            "updatedAt": self.updated_at.isoformat() if self.updated_at else None,
            "specifications": [s.to_dict() for s in self.specifications],
            "aiEnrichments": [e.to_dict() for e in self.ai_enrichments],
            "validation": {
                "overallStatus": self.status.upper().replace(" ", "_"),
                "summary": f"Automated AI & rule verification completed with status: {self.status}",
                "checks": [v.to_dict() for v in self.validations]
            }
        }


class ProductSpecification(Base):
    __tablename__ = "product_specifications"

    id = Column(String(100), primary_key=True, index=True)
    product_id = Column(String(100), ForeignKey("products.id", ondelete="CASCADE"), nullable=False, index=True)
    field_name = Column(String(150), nullable=False)
    key_name = Column(String(100), nullable=False)
    value = Column(String(255), nullable=False)
    unit = Column(String(50), nullable=True)
    confidence = Column(Integer, default=95)
    status = Column(String(50), default="verified")  # verified | suggested | review | rejected
    is_ai_enriched = Column(Boolean, default=False)
    enrichment_reason = Column(Text, nullable=True)
    source_document = Column(String(255), nullable=True)
    source_page = Column(Integer, nullable=True)
    evidence_snippet = Column(Text, nullable=True)
    bounding_box = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    product = relationship("Product", back_populates="specifications")

    def to_dict(self):
        return {
            "id": self.id,
            "field": self.field_name,
            "key": self.key_name,
            "value": self.value,
            "unit": self.unit,
            "confidence": self.confidence,
            "status": self.status,
            "isAiEnriched": self.is_ai_enriched,
            "enrichmentReason": self.enrichment_reason,
            "source": {
                "document": self.source_document,
                "page": self.source_page,
                "snippet": self.evidence_snippet,
                "boundingBox": self.bounding_box
            }
        }


class EnrichmentSuggestion(Base):
    __tablename__ = "enrichment_suggestions"

    id = Column(String(100), primary_key=True, index=True)
    product_id = Column(String(100), ForeignKey("products.id", ondelete="CASCADE"), nullable=False, index=True)
    spec_key = Column(String(100), nullable=False)
    field_name = Column(String(150), nullable=False)
    suggested_value = Column(String(255), nullable=False)
    confidence = Column(Integer, default=80)
    reason = Column(Text, nullable=False)
    warning = Column(String(255), nullable=True)
    action_status = Column(String(50), default="pending")  # pending | accepted | rejected
    created_at = Column(DateTime, default=datetime.utcnow)

    product = relationship("Product", back_populates="ai_enrichments")

    def to_dict(self):
        return {
            "id": self.id,
            "specKey": self.spec_key,
            "field": self.field_name,
            "suggestedValue": self.suggested_value,
            "confidence": self.confidence,
            "reason": self.reason,
            "warning": self.warning,
            "actionStatus": self.action_status
        }


class ValidationResult(Base):
    __tablename__ = "validation_results"

    id = Column(String(100), primary_key=True, index=True)
    product_id = Column(String(100), ForeignKey("products.id", ondelete="CASCADE"), nullable=False, index=True)
    field_name = Column(String(150), nullable=False)
    status = Column(String(50), default="passed")  # passed | warning | failed
    severity = Column(String(50), default="low")   # low | medium | high
    message = Column(Text, nullable=False)
    validation_type = Column(String(50), default="deterministic")  # deterministic | ai
    created_at = Column(DateTime, default=datetime.utcnow)

    product = relationship("Product", back_populates="validations")

    def to_dict(self):
        return {
            "id": self.id,
            "field": self.field_name,
            "status": self.status,
            "severity": self.severity,
            "message": self.message,
            "type": self.validation_type
        }
