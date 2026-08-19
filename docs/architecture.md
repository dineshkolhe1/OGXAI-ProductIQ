# OGXAI ProductIQ - System Architecture

```text
From Scattered Data to Intelligent Products.
Enterprise AI Industrial Product Intelligence Platform
```

---

## 1. High-Level Architecture Diagram

```mermaid
flowchart TD
    subgraph Client Layer [Frontend Client - React 19 + Vite]
        UI[Industrial SaaS UI #070B14]
        UploadComponent[Upload & Drag-Drop Zone]
        PipelineView[Neural Pipeline Visualizer]
        ProductScreen[Product Intelligence Screen]
        CatalogView[Catalog & Search Filters]
        AnalyticsView[Macro Fidelity Analytics]
    end

    subgraph APILayer [FastAPI Backend Service]
        Router[API Gateway /api]
        HealthEP["GET /api/health"]
        AnalyzeEP["POST /api/products/analyze"]
        ProductsEP["GET /api/products"]
        EnrichEP["POST /api/products/:id/enrichment/:eid/approve|reject"]
        ExportEP["GET /api/products/:id/export/json|csv"]
    end

    subgraph IntelligenceEngine [Core Neural & Domain Pipeline]
        PDFService[PyMuPDF Page Parser]
        AIService[AI Extraction Engine - Google Gemini]
        EnrichmentService[Physics Slip & Domain Enrichment]
        ValidationService[Deterministic Rules + AI Boundary Engine]
        ScoringEngine[Product Intelligence Scoring Engine]
    end

    subgraph DataLayer [Persistent Store]
        DB[(SQLite / PostgreSQL via SQLAlchemy)]
        ProductModel[Product Master]
        SpecModel[Product Specifications]
        EnrichModel[Enrichment Suggestions]
        ValModel[Validation Results]
    end

    UI -->|REST Axios| Router
    UploadComponent -->|Binary PDF Stream| AnalyzeEP
    AnalyzeEP --> PDFService
    PDFService -->|Page Text & Metadata| AIService
    AIService -->|Extracted JSON| EnrichmentService
    EnrichmentService -->|Missing Attributes Synthesized| ValidationService
    ValidationService -->|Checked Constraints| ScoringEngine
    ScoringEngine -->|Calculated 0-100 Score| DB

    DB --> ProductModel
    DB --> SpecModel
    DB --> EnrichModel
    DB --> ValModel

    ProductsEP --> DB
    EnrichEP --> DB
    ExportEP --> DB
    Router --> ProductScreen
    Router --> CatalogView
    Router --> AnalyticsView
```

---

## 2. Document Processing Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor Engineer as Industrial Engineer
    participant Frontend as React SaaS UI
    participant FastAPI as FastAPI Backend
    participant PyMuPDF as PyMuPDF Service
    participant Gemini as Google Gemini / AI Engine
    participant Rules as Rule Engine
    participant SQLite as SQLAlchemy SQLite DB

    Engineer->>Frontend: Uploads ABB_Motor_Catalog.pdf
    Frontend->>FastAPI: POST /api/products/analyze (multipart)
    FastAPI->>PyMuPDF: Extract text page-by-page
    PyMuPDF-->>FastAPI: Vector text, line anchors & page numbers
    FastAPI->>Gemini: Structured extraction prompt (Strict anti-hallucination)
    Gemini-->>FastAPI: Verified parameters + OCR quotes
    FastAPI->>FastAPI: Detect missing fields & generate AI enrichment
    FastAPI->>Rules: Validate IEC 60034 boundary constraints
    Rules-->>FastAPI: Validation checklist & warnings
    FastAPI->>FastAPI: Calculate Product Intelligence Score (0 - 100)
    FastAPI->>SQLite: Persist Product, Specs, Enrichments, Validations
    FastAPI-->>Frontend: Commerce-Ready Product Intelligence Payload
    Frontend-->>Engineer: Render specifications, evidence & radial score
```

---

## 3. Product Intelligence Scoring Formula

The **Product Intelligence Score** dynamically rates commercial readiness from 0 to 100:

$$\text{Score} = (0.25 \times \text{Completeness}) + (0.25 \times \text{Accuracy}) + (0.20 \times \text{Consistency}) + (0.15 \times \text{SourceCoverage}) + (0.15 \times \text{AIConfidence})$$

| Dimension | Weight | Metric Description |
| :--- | :---: | :--- |
| **Completeness** | **25%** | Ratio of standard industrial taxonomy fields populated (Power, Voltage, Frequency, RPM, Efficiency, IP Rating, Insulation Class, Mounting). |
| **Accuracy** | **25%** | Percentage of deterministic electrical & mechanical constraints passed without critical errors. |
| **Consistency** | **20%** | Cross-parameter sanity (e.g. RPM matching poles and frequency, power aligned with frame size). |
| **Source Coverage** | **15%** | Proportion of non-synthetic specifications supported by direct document page citations and quote snippets. |
| **AI Confidence** | **15%** | Mean statistical confidence score across extracted and synthesized attributes. |

---

## 4. Human-In-The-Loop Workflow

```mermaid
stateDiagram-v2
    [*] --> UnstructuredPDF
    UnstructuredPDF --> PageExtraction: PyMuPDF
    PageExtraction --> AIExtraction: Gemini LLM
    AIExtraction --> AIEnrichment: Missing Attributes Detected
    AIEnrichment --> NeedsReview: Flagged with Rationale & Warning
    
    state HumanDecision {
        NeedsReview --> Accepted: [Accept & Verify]
        NeedsReview --> Rejected: [Reject]
    }
    
    Accepted --> VerifiedSpec: Boost confidence to 96% & mark verified
    Rejected --> ExcludedSpec: Exclude from active catalog
    VerifiedSpec --> RecalculateScore: Score refreshed
    ExcludedSpec --> RecalculateScore: Score refreshed
    RecalculateScore --> CommerceReady: Product Score >= 90
    CommerceReady --> [*]
```

---

## 5. Security & Isolation Architecture

1. **Zero Key Exposure**: AI API keys (`GEMINI_API_KEY`) reside strictly in the backend `.env` file and are never passed or visible to the frontend client.
2. **Deterministic Fallback (`DEMO_MODE=true`)**: Allows complete high-fidelity offline demonstrations if API keys are missing or rate-limited.
3. **Pydantic Validation**: All LLM JSON output passes through strict Pydantic schema validation before database entry.
4. **File Safety**: Uploaded files undergo MIME type verification and 10 MB size bounds before stream processing.
