"""
OGXAI ProductIQ - Backend Test Suite
Verifies all core endpoints, PDF processing, AI extraction, validation, scoring, and exports.
"""

import os
import sys
import pytest
from fastapi.testclient import TestClient

# Add backend directory to sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.main import app
from app.services.pdf_service import PDFService
from app.services.validation_service import ValidationService
from app.services.scoring_service import ScoringService

client = TestClient(app)

def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    assert data["service"] == "OGXAI ProductIQ API"

def test_get_dashboard():
    response = client.get("/api/dashboard")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "totalProducts" in data["data"]
    assert "avgScore" in data["data"]

def test_get_analytics():
    response = client.get("/api/analytics")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "validationDistribution" in data["data"]
    assert "topMissingAttributes" in data["data"]

def test_get_products_list():
    response = client.get("/api/products")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert len(data["data"]) >= 1
    assert any(p["brand"] == "ABB" for p in data["data"])

def test_get_product_detail():
    response = client.get("/api/products/abb-m3bp")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    product = data["data"]
    assert product["id"] == "abb-m3bp"
    assert product["brand"] == "ABB"
    assert len(product["specifications"]) > 0
    assert len(product["aiEnrichments"]) > 0

def test_validation_and_scoring_services():
    mock_specs = [
        {"field": "Rated Output Power", "key": "power", "value": "7.5 kW", "confidence": 98, "status": "verified"},
        {"field": "Rated Voltage", "key": "voltage", "value": "400 V", "confidence": 97, "status": "verified"},
        {"field": "Operating Frequency", "key": "frequency", "value": "50 Hz", "confidence": 96, "status": "verified"},
        {"field": "Ingress Protection (IP)", "key": "ipRating", "value": "IP55", "confidence": 95, "status": "verified"},
    ]
    mock_enrichments = [
        {"id": "e1", "field": "Rated Speed (RPM)", "suggestedValue": "1475 RPM", "confidence": 78, "actionStatus": "pending"}
    ]

    val_status, val_summary, checks = ValidationService.validate_product(mock_specs, mock_enrichments)
    assert val_status in ("PASSED", "PASSED_WITH_WARNINGS")
    assert len(checks) >= 4

    score, metrics = ScoringService.calculate_score(mock_specs, mock_enrichments, checks)
    assert 50 <= score <= 100
    assert "completeness" in metrics
    assert "accuracy" in metrics

def test_enrichment_approval_and_rejection():
    res = client.get("/api/products/abb-m3bp")
    product = res.json()["data"]
    enrichments = product["aiEnrichments"]
    assert len(enrichments) > 0
    first_enrich_id = enrichments[0]["id"]

    # Test approve
    approve_res = client.post(f"/api/products/abb-m3bp/enrichment/{first_enrich_id}/approve")
    assert approve_res.status_code == 200
    updated = approve_res.json()["data"]
    approved_item = next(e for e in updated["aiEnrichments"] if e["id"] == first_enrich_id)
    assert approved_item["actionStatus"] == "accepted"

    # Test reject second enrichment if exists
    if len(enrichments) > 1:
        second_id = enrichments[1]["id"]
        reject_res = client.post(f"/api/products/abb-m3bp/enrichment/{second_id}/reject")
        assert reject_res.status_code == 200
        rejected_updated = reject_res.json()["data"]
        rejected_item = next(e for e in rejected_updated["aiEnrichments"] if e["id"] == second_id)
        assert rejected_item["actionStatus"] == "rejected"

def test_json_and_csv_exports():
    # JSON Export
    json_res = client.get("/api/products/abb-m3bp/export/json")
    assert json_res.status_code == 200
    assert "application/json" in json_res.headers["content-type"]
    exported_json = json_res.json()
    assert exported_json["publisher"] == "OGXAI ProductIQ Platform"

    # CSV Export
    csv_res = client.get("/api/products/abb-m3bp/export/csv")
    assert csv_res.status_code == 200
    assert "text/csv" in csv_res.headers["content-type"]
    assert "Specification Field" in csv_res.text
    assert "Rated Output Power" in csv_res.text

def test_analyze_sample_upload():
    response = client.post("/api/products/analyze", data={"sample_id": "abb-m3bp"})
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "abb" in data["productId"]
    assert data["product"]["score"] >= 80

def test_analyze_multipart_file_upload():
    file_content = b"ABB Industrial Cast Iron 3-Phase Motor M3BP 160 MLA 4\nRated output: 7.5 kW 400V 50Hz IP55 IE3"
    files = {"file": ("ABB_Test_Catalog.txt", file_content, "text/plain")}
    response = client.post("/api/products/analyze", files=files)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "abb" in data["productId"]
    assert len(data["product"]["specifications"]) > 0

if __name__ == "__main__":
    pytest.main(["-v", __file__])
