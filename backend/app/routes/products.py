"""
OGXAI ProductIQ - Products API Router
Handles PDF document upload & analysis, catalog search, specification retrieval,
human enrichment approval/rejection, validation inspections, and authoritative exports.
"""

import io
import csv
import json
import uuid
from typing import List, Optional
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, Query, Response
from fastapi.responses import JSONResponse, StreamingResponse
from sqlalchemy.orm import Session

from ..database.database import get_db
from ..models.product import Product, ProductSpecification, EnrichmentSuggestion, ValidationResult
from ..schemas.product import (
    ProductBase,
    ProductListResponse,
    ProductDetailResponse,
    AnalyzeResponse,
    EnrichmentActionRequest
)
from ..services.pdf_service import PDFService
from ..services.ai_service import AIService
from ..services.validation_service import ValidationService
from ..services.scoring_service import ScoringService

router = APIRouter(prefix="/products", tags=["Products"])

def utcnow():
    return datetime.now(timezone.utc)

def utcnow_str():
    return datetime.now(timezone.utc).isoformat()

@router.post("/analyze", response_model=AnalyzeResponse)
async def analyze_product(
    file: Optional[UploadFile] = File(None),
    sample_id: Optional[str] = Form(None),
    db: Session = Depends(get_db)
):
    """
    Primary pipeline endpoint:
    PDF Upload -> Text Extraction -> AI Extraction -> AI Enrichment -> Validation -> Scoring -> DB Persistence.
    """
    try:
        if file and file.filename:
            filename = file.filename
            contents = await file.read()
            if len(contents) == 0:
                raise HTTPException(status_code=400, detail="Uploaded file is empty.")
            
            # Check 10MB limit
            if len(contents) > 10 * 1024 * 1024:
                raise HTTPException(status_code=400, detail="File size exceeds the 10 MB maximum limit.")
            
            # Extract PDF / document text
            doc_info = PDFService.extract_document_pages(contents, filename)
        else:
            # Handle sample pick (e.g. ABB Motor Catalog)
            sample_target = sample_id or "abb-m3bp"
            sample_name = "ABB_Motor_Catalog_Rev4.pdf" if "abb" in sample_target.lower() else "Siemens_1LE1_Catalog_D81.pdf"
            doc_info = {
                "filename": sample_name,
                "file_size": "2.4 MB",
                "page_count": 48,
                "full_text": "ABB Process Performance Motors M3BP 160 MLA 4 7.5 kW 400/690 V 50 Hz IP55 IE3 Premium 14.2A",
                "pages": [
                    {
                        "page_number": 12,
                        "text": "Rated output at 50 Hz: 7.5 kW (10.0 HP), continuous duty S1 according to IEC 60034-1.\nOperating voltage: 400/690 V Delta/Star, 50 Hz.",
                        "char_count": 120
                    }
                ]
            }

        # 1. AI Product & Specification Extraction + Missing Attributes Enrichment
        ai_result = AIService.process_document(doc_info)
        product_id = ai_result["id"]

        # 2. Rule & AI Validation
        val_status, val_summary, val_checks = ValidationService.validate_product(
            specs=ai_result["specifications"],
            enrichments=ai_result["aiEnrichments"],
            overview=ai_result.get("overview")
        )

        # 3. Dynamic Product Intelligence Score Calculation
        score, metrics = ScoringService.calculate_score(
            specs=ai_result["specifications"],
            enrichments=ai_result["aiEnrichments"],
            validation_checks=val_checks,
            overview=ai_result.get("overview")
        )

        # 4. Save or Update in SQLite Database (clean previous children if re-analyzing)
        existing = db.query(Product).filter(Product.id == product_id).first()
        if existing:
            for s in existing.specifications:
                db.delete(s)
            for e in existing.ai_enrichments:
                db.delete(e)
            for v in existing.validations:
                db.delete(v)
            db.delete(existing)
            db.flush()

        product = Product(
            id=product_id,
            name=ai_result["name"],
            subtitle=ai_result.get("subtitle"),
            brand=ai_result["brand"],
            model=ai_result["model"],
            category=ai_result.get("category", "Electric Motor"),
            product_type=ai_result.get("productType", "3-Phase Induction Motor"),
            application=ai_result.get("application", "Industrial Process Machinery"),
            score=score,
            status="Validated" if val_status == "PASSED" else "Needs Review",
            raw_text=doc_info.get("full_text"),
            source_document=doc_info.get("filename"),
            source_file_size=doc_info.get("file_size"),
            source_page_count=doc_info.get("page_count", 1),
            description=ai_result.get("description"),
            overview_data=ai_result.get("overview"),
            intelligence_metrics=metrics,
            created_at=utcnow(),
            updated_at=utcnow()
        )
        db.add(product)
        db.flush()

        # Add Specifications
        for s in ai_result["specifications"]:
            spec_id = s.get("id") or f"spec-{uuid.uuid4().hex[:8]}"
            spec = ProductSpecification(
                id=spec_id,
                product_id=product_id,
                field_name=s["field"],
                key_name=s.get("key") or s["field"].lower(),
                value=s["value"],
                unit=s.get("unit"),
                confidence=s.get("confidence", 95),
                status=s.get("status", "verified"),
                is_ai_enriched=s.get("isAiEnriched", False),
                enrichment_reason=s.get("enrichmentReason"),
                source_document=s.get("source", {}).get("document") if s.get("source") else doc_info.get("filename"),
                source_page=s.get("source", {}).get("page") if s.get("source") else 1,
                evidence_snippet=s.get("source", {}).get("snippet") if s.get("source") else None,
                bounding_box=s.get("source", {}).get("boundingBox") if s.get("source") else None,
                created_at=utcnow()
            )
            db.add(spec)

        # Add AI Enrichments
        for e in ai_result["aiEnrichments"]:
            enrich_id = e.get("id") or f"enrich-{uuid.uuid4().hex[:8]}"
            enrich = EnrichmentSuggestion(
                id=enrich_id,
                product_id=product_id,
                spec_key=e["specKey"],
                field_name=e["field"],
                suggested_value=e["suggestedValue"],
                confidence=e.get("confidence", 80),
                reason=e["reason"],
                warning=e.get("warning"),
                action_status=e.get("actionStatus", "pending"),
                created_at=utcnow()
            )
            db.add(enrich)

        # Add Validation Results
        for v in val_checks:
            v_id = f"val-{uuid.uuid4().hex[:8]}"
            v_rec = ValidationResult(
                id=v_id,
                product_id=product_id,
                field_name=v["field"],
                status=v["status"],
                severity=v.get("severity", "low"),
                message=v["message"],
                validation_type=v.get("type", "deterministic"),
                created_at=utcnow()
            )
            db.add(v_rec)

        db.commit()
        db.refresh(product)

        return AnalyzeResponse(
            success=True,
            productId=product.id,
            status="completed",
            message="Product intelligence successfully extracted, enriched, and validated.",
            product=product.to_dict()
        )
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to process and analyze product: {str(e)}")

@router.get("", response_model=ProductListResponse)
def get_products(
    search: Optional[str] = Query(None),
    category: Optional[str] = Query("all"),
    status: Optional[str] = Query("all"),
    brand: Optional[str] = Query("all"),
    db: Session = Depends(get_db)
):
    """List all products with search, category, brand, and status filtering."""
    query = db.query(Product)

    if category and category.lower() != "all":
        query = query.filter(Product.category.ilike(category))

    if status and status.lower() != "all":
        query = query.filter(Product.status.ilike(status))

    if brand and brand.lower() != "all":
        query = query.filter(Product.brand.ilike(brand))

    products = query.order_by(Product.updated_at.desc()).all()

    # Filter by search string across name, brand, model, specifications
    if search and search.strip():
        q = search.strip().lower()
        filtered = []
        for p in products:
            p_dict = p.to_dict()
            if (
                q in p.name.lower() or
                q in p.brand.lower() or
                q in p.model.lower() or
                q in (p.category or "").lower() or
                any(q in s.get("value", "").lower() or q in s.get("field", "").lower() for s in p_dict["specifications"])
            ):
                filtered.append(p_dict)
        return ProductListResponse(
            success=True,
            data=filtered,
            total=len(filtered)
        )

    data = [p.to_dict() for p in products]
    return ProductListResponse(
        success=True,
        data=data,
        total=len(data)
    )

@router.get("/{id}", response_model=ProductDetailResponse)
def get_product(id: str, db: Session = Depends(get_db)):
    """Fetch complete product intelligence record by ID."""
    product = db.query(Product).filter(Product.id == id).first()
    if not product:
        product = db.query(Product).filter(Product.id.ilike(id)).first()
    if not product:
        raise HTTPException(status_code=404, detail=f"Product with ID '{id}' not found.")

    return ProductDetailResponse(
        success=True,
        data=product.to_dict()
    )

@router.post("/{id}/enrichment/{enrichment_id}/approve", response_model=ProductDetailResponse)
def approve_enrichment(
    id: str,
    enrichment_id: str,
    db: Session = Depends(get_db)
):
    """
    Human-in-the-loop: Accepts AI suggested specification.
    Transitions status from 'suggested' to 'verified', updates score and validation checks.
    """
    product = db.query(Product).filter(Product.id == id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found.")

    enrichment = db.query(EnrichmentSuggestion).filter(
        EnrichmentSuggestion.id == enrichment_id,
        EnrichmentSuggestion.product_id == id
    ).first()
    if not enrichment:
        raise HTTPException(status_code=404, detail="Enrichment suggestion not found.")

    enrichment.action_status = "accepted"

    # Update corresponding specification row to verified and boost confidence
    target_spec = db.query(ProductSpecification).filter(
        ProductSpecification.product_id == id,
        ProductSpecification.key_name == enrichment.spec_key
    ).first()
    if target_spec:
        target_spec.status = "verified"
        target_spec.confidence = 96
        target_spec.is_ai_enriched = False
        target_spec.evidence_snippet = f"Human verified AI synthesis: {enrichment.suggested_value} ({enrichment.reason})"

    # Recalculate validations and score
    all_specs = [s.to_dict() for s in product.specifications]
    all_enrichments = [e.to_dict() for e in product.ai_enrichments]
    val_status, val_summary, val_checks = ValidationService.validate_product(
        specs=all_specs,
        enrichments=all_enrichments,
        overview=product.overview_data
    )
    new_score, metrics = ScoringService.calculate_score(
        specs=all_specs,
        enrichments=all_enrichments,
        validation_checks=val_checks,
        overview=product.overview_data
    )

    # Check if all enrichments are addressed
    pending_count = db.query(EnrichmentSuggestion).filter(
        EnrichmentSuggestion.product_id == id,
        EnrichmentSuggestion.action_status == "pending"
    ).count()

    if pending_count == 0:
        product.status = "Validated"

    product.score = new_score
    product.intelligence_metrics = metrics
    product.updated_at = utcnow()

    # Update validations: delete existing and create new with fresh IDs
    for v in product.validations:
        db.delete(v)
    db.flush()

    for v in val_checks:
        v_rec = ValidationResult(
            id=f"val-{uuid.uuid4().hex[:8]}",
            product_id=id,
            field_name=v["field"],
            status=v["status"],
            severity=v.get("severity", "low"),
            message=v["message"],
            validation_type=v.get("type", "deterministic"),
            created_at=utcnow()
        )
        db.add(v_rec)

    db.commit()
    db.refresh(product)

    return ProductDetailResponse(success=True, data=product.to_dict())

@router.post("/{id}/enrichment/{enrichment_id}/reject", response_model=ProductDetailResponse)
def reject_enrichment(
    id: str,
    enrichment_id: str,
    db: Session = Depends(get_db)
):
    """
    Human-in-the-loop: Rejects AI suggested specification.
    Transitions status to 'rejected' and excludes from verified catalog.
    """
    product = db.query(Product).filter(Product.id == id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found.")

    enrichment = db.query(EnrichmentSuggestion).filter(
        EnrichmentSuggestion.id == enrichment_id,
        EnrichmentSuggestion.product_id == id
    ).first()
    if not enrichment:
        raise HTTPException(status_code=404, detail="Enrichment suggestion not found.")

    enrichment.action_status = "rejected"

    # Update corresponding specification
    target_spec = db.query(ProductSpecification).filter(
        ProductSpecification.product_id == id,
        ProductSpecification.key_name == enrichment.spec_key
    ).first()
    if target_spec:
        target_spec.status = "rejected"
        target_spec.confidence = 0

    # Recalculate validations and score
    all_specs = [s.to_dict() for s in product.specifications]
    all_enrichments = [e.to_dict() for e in product.ai_enrichments]
    val_status, val_summary, val_checks = ValidationService.validate_product(
        specs=all_specs,
        enrichments=all_enrichments,
        overview=product.overview_data
    )
    new_score, metrics = ScoringService.calculate_score(
        specs=all_specs,
        enrichments=all_enrichments,
        validation_checks=val_checks,
        overview=product.overview_data
    )

    product.score = new_score
    product.intelligence_metrics = metrics
    product.updated_at = utcnow()

    # Update validations: delete existing and create new with fresh IDs
    for v in product.validations:
        db.delete(v)
    db.flush()

    for v in val_checks:
        v_rec = ValidationResult(
            id=f"val-{uuid.uuid4().hex[:8]}",
            product_id=id,
            field_name=v["field"],
            status=v["status"],
            severity=v.get("severity", "low"),
            message=v["message"],
            validation_type=v.get("type", "deterministic"),
            created_at=utcnow()
        )
        db.add(v_rec)

    db.commit()
    db.refresh(product)

    return ProductDetailResponse(success=True, data=product.to_dict())

@router.get("/{id}/validation")
def get_product_validation(id: str, db: Session = Depends(get_db)):
    """Returns detailed validation checklist and rule outcomes for a product."""
    product = db.query(Product).filter(Product.id == id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found.")

    checks = db.query(ValidationResult).filter(ValidationResult.product_id == id).all()
    return {
        "success": True,
        "productId": id,
        "overallStatus": product.status.upper().replace(" ", "_"),
        "score": product.score,
        "checks": [c.to_dict() for c in checks]
    }

@router.get("/{id}/evidence")
def get_product_evidence(id: str, db: Session = Depends(get_db)):
    """Returns all source evidence citations and page references for a product."""
    product = db.query(Product).filter(Product.id == id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found.")

    specs = db.query(ProductSpecification).filter(
        ProductSpecification.product_id == id,
        ProductSpecification.status != "rejected"
    ).all()

    evidence_items = []
    for s in specs:
        evidence_items.append({
            "field": s.field_name,
            "value": s.value,
            "confidence": s.confidence,
            "status": s.status,
            "isAiEnriched": s.is_ai_enriched,
            "document": s.source_document or product.source_document,
            "page": s.source_page,
            "snippet": s.evidence_snippet
        })

    return {
        "success": True,
        "productId": id,
        "sourceDocument": product.source_document,
        "totalPages": product.source_page_count,
        "citations": evidence_items
    }

@router.get("/{id}/export/json")
def export_product_json(id: str, db: Session = Depends(get_db)):
    """Authoritative commerce-ready JSON export for downstream ERP/e-commerce catalogs."""
    product = db.query(Product).filter(Product.id == id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found.")

    payload = product.to_dict()
    export_data = {
        "schemaVersion": "1.0.0",
        "exportedAt": utcnow_str(),
        "publisher": "OGXAI ProductIQ Platform",
        "catalogStatus": "COMMERCE_READY" if product.score >= 90 else "REQUIRES_REVIEW",
        "product": payload
    }

    content = json.dumps(export_data, indent=2)
    filename = f"{product.id}_productiq.json"

    return Response(
        content=content,
        media_type="application/json",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'}
    )

@router.get("/{id}/export/csv")
def export_product_csv(id: str, db: Session = Depends(get_db)):
    """Authoritative CSV export of verified technical specifications."""
    product = db.query(Product).filter(Product.id == id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found.")

    output = io.StringIO()
    writer = csv.writer(output)

    writer.writerow([
        "Product ID",
        "Product Name",
        "Brand",
        "Model",
        "Specification Field",
        "Specification Value",
        "Confidence (%)",
        "Verification Status",
        "AI Enriched",
        "Source Document",
        "Source Page",
        "Source Evidence Snippet"
    ])

    for s in product.specifications:
        writer.writerow([
            product.id,
            product.name,
            product.brand,
            product.model,
            s.field_name,
            s.value,
            s.confidence,
            s.status,
            "Yes" if s.is_ai_enriched else "No",
            s.source_document or product.source_document,
            s.source_page or "",
            s.evidence_snippet or ""
        ])

    csv_content = output.getvalue()
    filename = f"{product.id}_specifications.csv"

    return Response(
        content=csv_content,
        media_type="text/csv",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'}
    )
