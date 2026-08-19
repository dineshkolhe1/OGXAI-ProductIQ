"""
OGXAI ProductIQ - Database Seeding Utility
Populates initial rich industrial product records (ABB, Siemens, WEG, Schneider).
"""

from datetime import datetime
from sqlalchemy.orm import Session
from ..models.product import Product, ProductSpecification, EnrichmentSuggestion, ValidationResult

def seed_initial_catalog(db: Session):
    """Seeds default industrial catalog if database is empty."""
    if db.query(Product).count() > 0:
        return

    print("[Seed] Seeding initial industrial product catalog...")

    # 1. ABB M3BP Industrial Motor
    abb = Product(
        id="abb-m3bp",
        name="ABB M3BP",
        subtitle="Industrial 3-Phase Induction Motor",
        brand="ABB",
        model="M3BP 160 MLA 4",
        category="Electric Motor",
        product_type="3-Phase Induction Motor",
        application="Heavy Industrial Machinery & Pumps",
        score=94,
        status="Validated",
        source_document="ABB_Motor_Catalog_Rev4.pdf",
        source_file_size="2.4 MB",
        source_page_count=48,
        description="High-performance cast iron 3-phase induction motor engineered for demanding harsh-environment industrial process applications with high operational efficiency.",
        overview_data={
            "brand": "ABB",
            "model": "M3BP 160 MLA 4",
            "frameSize": "160 MLA",
            "poles": "4 Poles",
            "category": "Electric Motor",
            "productType": "3-Phase Induction Motor",
            "application": "Industrial Machinery & Processing",
            "coolingMethod": "IC411 (Totally Enclosed Fan Cooled)",
            "mountingType": "IM B3 (Foot-mounted)",
            "insulationClass": "Class F (Temp rise Class B)"
        },
        intelligence_metrics={
            "completeness": 95,
            "accuracy": 96,
            "consistency": 92,
            "sourceCoverage": 91,
            "aiConfidence": 94
        },
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow()
    )
    db.add(abb)

    abb_specs = [
        ("spec-abb-1", "Rated Output Power", "power", "7.5 kW (10 HP)", "kW", 98, "verified", False, None, "ABB_Motor_Catalog_Rev4.pdf", 12, "Rated output at 50 Hz: 7.5 kW (10.0 HP), continuous duty S1 according to IEC 60034-1."),
        ("spec-abb-2", "Rated Voltage", "voltage", "400/690 V (Delta/Star)", "V", 97, "verified", False, None, "ABB_Motor_Catalog_Rev4.pdf", 12, "Operating voltage nominal range: 400 V Delta / 690 V Star ±10%, 50 Hz."),
        ("spec-abb-3", "Operating Frequency", "frequency", "50 Hz", "Hz", 96, "verified", False, None, "ABB_Motor_Catalog_Rev4.pdf", 12, "Standard design frequency: 50 Hz base grid operation."),
        ("spec-abb-4", "Phase Configuration", "phase", "3 Phase (3~)", "Phase", 99, "verified", False, None, "ABB_Motor_Catalog_Rev4.pdf", 4, "Cast iron 3-phase low voltage squirrel cage induction motor architecture."),
        ("spec-abb-5", "Ingress Protection (IP)", "ipRating", "IP55 (Standard) / IP65 (Optional)", "IP Code", 95, "verified", False, None, "ABB_Motor_Catalog_Rev4.pdf", 18, "Enclosure protection rating: IP55 standard execution according to IEC 60034-5."),
        ("spec-abb-6", "Efficiency Class", "efficiency", "IE3 Premium Efficiency (90.4%)", "IEC Class", 91, "verified", False, None, "ABB_Motor_Catalog_Rev4.pdf", 14, "Full load efficiency rating complies with IEC 60034-30-1: IE3 Premium (90.4%)."),
        ("spec-abb-7", "Full Load Current", "current", "14.2 A @ 400V", "A", 93, "verified", False, None, "ABB_Motor_Catalog_Rev4.pdf", 13, "Rated current IN: 14.2 A at 400 V Delta connection, power factor cos φ = 0.84."),
        ("spec-abb-8", "Rated Speed (RPM)", "rpm", "1475 RPM", "RPM", 78, "suggested", True, "Derived from synchronous 1500 RPM (4 poles @ 50 Hz) and 1.67% slip coefficient for 7.5kW IE3 motors.", "AI Synthesis Engine", None, "AI inferred slip-corrected operating rotational speed based on 4-pole synchronous baseline."),
        ("spec-abb-9", "Thermal Protection", "thermalProtection", "PTC Thermistors (150°C)", "Sensor", 72, "suggested", True, "Detected standard ABB frame 160 MLA factory default protection sensor option.", "AI Synthesis Engine", None, "Inferred from accessory matrix section 6.2 for frame 160 MLA configuration.")
    ]

    for sid, fn, kn, val, unit, conf, st, is_ai, reason, doc, pg, snip in abb_specs:
        s_obj = ProductSpecification(
            id=sid,
            product_id="abb-m3bp",
            field_name=fn,
            key_name=kn,
            value=val,
            unit=unit,
            confidence=conf,
            status=st,
            is_ai_enriched=is_ai,
            enrichment_reason=reason,
            source_document=doc,
            source_page=pg,
            evidence_snippet=snip,
            bounding_box={"x": 140, "y": 320, "width": 280, "height": 42}
        )
        db.add(s_obj)

    abb_enrichments = [
        EnrichmentSuggestion(
            id="enrich-abb-1",
            product_id="abb-m3bp",
            spec_key="rpm",
            field_name="Rated Speed (RPM)",
            suggested_value="1475 RPM",
            confidence=78,
            reason="Derived from synchronous speed formula: Ns = (120 × 50 Hz) / 4 Poles = 1500 RPM. Calculated standard 1.67% rotor slip yields 1475 RPM.",
            warning="Requires human verification against exact rotor slip curves.",
            action_status="pending"
        ),
        EnrichmentSuggestion(
            id="enrich-abb-2",
            product_id="abb-m3bp",
            spec_key="thermalProtection",
            field_name="Thermal Protection",
            suggested_value="PTC Thermistors (150°C)",
            confidence=72,
            reason="Source document omitted winding sensor code. ABB standard for Frame 160 MLA embeds 3x PTC thermistors in stator slots.",
            warning="Verify customer motor variant ordering code prefix.",
            action_status="pending"
        )
    ]
    for e in abb_enrichments:
        db.add(e)

    abb_validations = [
        ValidationResult(id="val-abb-1", product_id="abb-m3bp", field_name="Rated Output Power", status="passed", severity="low", message="Power rating 7.5 kW conforms to IEC standard frame sizes for 160MLA.", validation_type="deterministic"),
        ValidationResult(id="val-abb-2", product_id="abb-m3bp", field_name="Voltage & Frequency", status="passed", severity="low", message="400/690 V @ 50 Hz matches international low-voltage grid standards.", validation_type="deterministic"),
        ValidationResult(id="val-abb-3", product_id="abb-m3bp", field_name="Ingress Protection (IP)", status="passed", severity="low", message="IP55 format verified against IEC 60034-5 specification syntax.", validation_type="deterministic"),
        ValidationResult(id="val-abb-4", product_id="abb-m3bp", field_name="Efficiency Rating", status="passed", severity="low", message="IE3 classification verified with efficiency curve >= 90.4% at 100% load.", validation_type="deterministic"),
        ValidationResult(id="val-abb-5", product_id="abb-m3bp", field_name="Rated Speed (RPM)", status="warning", severity="medium", message="RPM was synthesized via AI pole-frequency slip model. Human verification required.", validation_type="ai"),
        ValidationResult(id="val-abb-6", product_id="abb-m3bp", field_name="Thermal Protection", status="warning", severity="medium", message="PTC sensor specification was inferred from accessory catalogue.", validation_type="ai")
    ]
    for v in abb_validations:
        db.add(v)

    # 2. Siemens 1LE1 General Purpose Motor
    siemens = Product(
        id="siemens-1le1",
        name="Siemens 1LE1",
        subtitle="SIMOTICS GP Low-Voltage General Purpose Motor",
        brand="Siemens",
        model="1LE1001-1DB2",
        category="Electric Motor",
        product_type="Low Voltage Aluminum Housing Motor",
        application="Pumps, Fans, Conveyor Systems",
        score=91,
        status="Needs Review",
        source_document="Siemens_1LE1_Catalog_D81.pdf",
        source_file_size="4.1 MB",
        source_page_count=84,
        description="Compact aluminum-housed SIMOTICS GP motor designed for standard industrial duty cycles with flexible terminal box orientation and high energy efficiency.",
        overview_data={
            "brand": "Siemens",
            "model": "1LE1001-1DB2",
            "frameSize": "160M",
            "poles": "4 Poles",
            "category": "Electric Motor",
            "productType": "Low Voltage Aluminum Housing Motor",
            "application": "Pumps, Fans, Material Handling",
            "coolingMethod": "IC411 (Self-ventilated)",
            "mountingType": "IM B35 (Flange & Foot)",
            "insulationClass": "Class 155 (F) to 130 (B)"
        },
        intelligence_metrics={
            "completeness": 89,
            "accuracy": 94,
            "consistency": 90,
            "sourceCoverage": 88,
            "aiConfidence": 91
        },
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow()
    )
    db.add(siemens)

    siemens_specs = [
        ("spec-sie-1", "Rated Output Power", "power", "11.0 kW (15 HP)", "kW", 98, "verified", False, None, "Siemens_1LE1_Catalog_D81.pdf", 24, "Rated power at 50 Hz: 11.0 kW according to standard duty S1."),
        ("spec-sie-2", "Rated Voltage", "voltage", "400/690 V Delta/Star", "V", 97, "verified", False, None, "Siemens_1LE1_Catalog_D81.pdf", 24, "Rated voltage: 400 V Delta / 690 V Star, 50 Hz."),
        ("spec-sie-3", "Operating Frequency", "frequency", "50 Hz", "Hz", 96, "verified", False, None, "Siemens_1LE1_Catalog_D81.pdf", 24, "Nominal frequency standard: 50 Hz."),
        ("spec-sie-4", "Efficiency Class", "efficiency", "IE2 High Efficiency (89.8%)", "IEC Class", 92, "verified", False, None, "Siemens_1LE1_Catalog_D81.pdf", 25, "Efficiency classification conforms to IEC 60034-30-1: IE2 High Efficiency (89.8%)."),
        ("spec-sie-5", "Ingress Protection (IP)", "ipRating", "IP55", "IP Code", 95, "verified", False, None, "Siemens_1LE1_Catalog_D81.pdf", 12, "Degree of protection: IP55 standard execution."),
        ("spec-sie-6", "Rated Speed (RPM)", "rpm", "1460 RPM", "RPM", 76, "suggested", True, "Derived from 4-pole synchronous speed and aluminum rotor slip characteristics.", "AI Synthesis Engine", None, "AI inferred rotor slip value for 11kW frame 160M.")
    ]
    for sid, fn, kn, val, unit, conf, st, is_ai, reason, doc, pg, snip in siemens_specs:
        db.add(ProductSpecification(
            id=sid,
            product_id="siemens-1le1",
            field_name=fn,
            key_name=kn,
            value=val,
            unit=unit,
            confidence=conf,
            status=st,
            is_ai_enriched=is_ai,
            enrichment_reason=reason,
            source_document=doc,
            source_page=pg,
            evidence_snippet=snip
        ))

    db.add(EnrichmentSuggestion(
        id="enrich-sie-1",
        product_id="siemens-1le1",
        spec_key="rpm",
        field_name="Rated Speed (RPM)",
        suggested_value="1460 RPM",
        confidence=76,
        reason="Calculated from 1500 RPM synchronous speed and 2.67% slip coefficient for SIMOTICS GP 160M.",
        warning="Verify exact tachometer test certificate.",
        action_status="pending"
    ))

    db.add(ValidationResult(
        id="val-sie-1",
        product_id="siemens-1le1",
        field_name="Rated Output Power",
        status="passed",
        severity="low",
        message="11 kW rating verified against Siemens D81 catalogue table.",
        validation_type="deterministic"
    ))
    db.add(ValidationResult(
        id="val-sie-2",
        product_id="siemens-1le1",
        field_name="Rated Speed (RPM)",
        status="warning",
        severity="medium",
        message="RPM requires confirmation from motor rating plate.",
        validation_type="ai"
    ))

    # 3. WEG W22 Severe Duty Motor
    weg = Product(
        id="weg-w22",
        name="WEG W22",
        subtitle="Mining & Severe Duty Cast Iron Motor",
        brand="WEG",
        model="W22 Mining Premium",
        category="Electric Motor",
        product_type="Severe Duty Cast Iron Motor",
        application="Mining, Crushers & Petrochemical Plants",
        score=96,
        status="Validated",
        source_document="WEG_W22_Industrial_Catalog.pdf",
        source_file_size="3.8 MB",
        source_page_count=64,
        description="Heavy-duty cast iron motor engineered for continuous severe duty in harsh environments with optimized cooling aerodynamic frame.",
        overview_data={
            "brand": "WEG",
            "model": "W22 Mining Premium",
            "frameSize": "180M/L",
            "poles": "4 Poles",
            "category": "Electric Motor",
            "productType": "Severe Duty Cast Iron Motor",
            "application": "Mining, Heavy Industry, Slurry Pumps",
            "coolingMethod": "IC411 (TEFC)",
            "mountingType": "IM B3",
            "insulationClass": "Class H (180°C) with Class F rise"
        },
        intelligence_metrics={
            "completeness": 98,
            "accuracy": 97,
            "consistency": 95,
            "sourceCoverage": 94,
            "aiConfidence": 96
        },
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow()
    )
    db.add(weg)

    db.commit()
    print("[Seed] Initial industrial product catalog successfully seeded!")
