"""
OGXAI ProductIQ - FastAPI Application Entry Point
Tagline: From Scattered Data to Intelligent Products.
Team: OGXAI
"""

import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from .database.database import engine, Base, SessionLocal
from .database.seed import seed_initial_catalog
from .routes import health, products, dashboard, analytics

load_dotenv()

# Ensure tables and seed exist immediately
Base.metadata.create_all(bind=engine)
with SessionLocal() as db:
    seed_initial_catalog(db)

# Lifecycle manager
@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        seed_initial_catalog(db)
    yield

app = FastAPI(
    title="OGXAI ProductIQ API",
    description=(
        "Enterprise-grade AI Industrial Product Intelligence Platform API.\n\n"
        "Transforms scattered technical PDFs, engineering manuals, and catalogs into "
        "structured, enriched, validated, and commerce-ready product data with explainable source evidence."
    ),
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# Configure CORS
origins_env = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000")
allowed_origins = [o.strip() for o in origins_env.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"] if "*" in allowed_origins else allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Routers under /api
app.include_router(health.router, prefix="/api")
app.include_router(products.router, prefix="/api")
app.include_router(dashboard.router, prefix="/api")
app.include_router(analytics.router, prefix="/api")

@app.get("/")
def root():
    return {
        "platform": "OGXAI ProductIQ",
        "tagline": "From Scattered Data to Intelligent Products",
        "docs": "/docs",
        "health": "/api/health"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
