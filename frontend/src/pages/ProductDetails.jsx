import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProductContext } from "../context/ProductContext";
import { Loader } from "../components/common/Loader";
import { EmptyState } from "../components/common/EmptyState";
import { WorkflowPipelineBanner } from "../components/product/WorkflowPipelineBanner";
import { ProductHeader } from "../components/product/ProductHeader";
import { ProductOverview } from "../components/product/ProductOverview";
import { SpecificationTable } from "../components/product/SpecificationTable";
import { EnrichmentPanel } from "../components/product/EnrichmentPanel";
import { ValidationPanel } from "../components/product/ValidationPanel";
import { EvidencePanel } from "../components/product/EvidencePanel";
import { ProductScore } from "../components/product/ProductScore";
import { ArrowLeft, Boxes, FileWarning } from "lucide-react";
import { Button } from "../components/common/Button";

export function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedProduct, fetchProductById, loading, error } = useProductContext();

  useEffect(() => {
    if (id) {
      fetchProductById(id);
    }
  }, [id, fetchProductById]);

  if (loading && !selectedProduct) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader size="lg" text="Loading Product Intelligence Data..." subtext="Retrieving verified OCR extractions & AI syntheses" />
      </div>
    );
  }

  if (error || !selectedProduct) {
    return (
      <div className="py-12 max-w-lg mx-auto text-center space-y-4">
        <EmptyState
          title="Product Record Not Found"
          description={`Could not find an industrial record matching ID "${id}".`}
          icon={FileWarning}
          actionText="Back to Product Catalog"
          onAction={() => navigate("/products")}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Industrial Transformation Workflow Pipeline Banner */}
      <WorkflowPipelineBanner currentStep={5} />

      {/* Product Main Header */}
      <ProductHeader product={selectedProduct} />

      {/* 2-Column Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Primary Column: Overview, Specs Table & AI Enrichment */}
        <div className="lg:col-span-7 space-y-6">
          {/* Mechanical & Electrical Topology */}
          <ProductOverview
            overview={selectedProduct.overview}
            brand={selectedProduct.brand}
            model={selectedProduct.model}
            category={selectedProduct.category}
          />

          {/* Extracted Specifications with Confidence & Evidence */}
          <SpecificationTable
            specifications={selectedProduct.specifications}
            documentName={selectedProduct.sourceDocument}
          />

          {/* AI Enrichment Panel with Accept/Reject actions */}
          <EnrichmentPanel product={selectedProduct} />
        </div>

        {/* Right Secondary Column: Score Radial Gauge, Validation & Evidence */}
        <div className="lg:col-span-5 space-y-6">
          {/* Radial Circular Product Intelligence Score */}
          <ProductScore
            score={selectedProduct.score}
            metrics={selectedProduct.intelligenceMetrics}
          />

          {/* Rule Engine & AI Validation Checklist */}
          <ValidationPanel validation={selectedProduct.validation} />

          {/* Source Document Citations & OCR Evidence */}
          <EvidencePanel
            specifications={selectedProduct.specifications}
            documentName={selectedProduct.sourceDocument}
          />
        </div>
      </div>
    </div>
  );
}
