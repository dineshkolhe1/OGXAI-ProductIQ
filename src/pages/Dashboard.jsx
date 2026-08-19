import React from "react";
import { useNavigate } from "react-router-dom";
import { Boxes, Cpu, Award, AlertTriangle, Plus, Sparkles, ArrowRight, FileCheck } from "lucide-react";
import { PageHeader } from "../components/layout/PageHeader";
import { StatCard } from "../components/dashboard/StatCard";
import { ProcessingChart } from "../components/dashboard/ProcessingChart";
import { IntelligenceScore } from "../components/dashboard/IntelligenceScore";
import { RecentProduct } from "../components/dashboard/RecentProduct";
import { Card, CardHeader } from "../components/common/Card";
import { Button } from "../components/common/Button";
import { useProductContext } from "../context/ProductContext";
import { Loader } from "../components/common/Loader";

export function Dashboard() {
  const navigate = useNavigate();
  const { products, stats, loading } = useProductContext();

  if (loading && !products.length) {
    return <Loader size="lg" text="Loading ProductIQ dashboard telemetry..." />;
  }

  const kpis = stats || {
    totalProducts: 1248,
    totalProductsChange: "+12.5%",
    processedCount: 1180,
    processedChange: "+18.2%",
    avgScore: 92.4,
    avgScoreChange: "+4.2%",
    needsReviewCount: 68,
    needsReviewChange: "-12.1%",
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header with Greeting & Upload CTA */}
      <PageHeader
        title="Product Intelligence Overview"
        subtitle="Monitor catalog quality, autonomous AI enrichment, multi-standard validation status, and industrial source evidence."
        actions={
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="md"
              icon={Sparkles}
              onClick={() => navigate("/products")}
            >
              Catalog View
            </Button>
            <Button
              variant="primary"
              size="md"
              icon={Plus}
              onClick={() => navigate("/upload")}
            >
              Upload Document
            </Button>
          </div>
        }
      >
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="text-sm">Good evening 👋</span>
          <span>•</span>
          <span className="text-cyan-400 font-mono">Platform Status: Active & Synced</span>
        </div>
      </PageHeader>

      {/* 4 Statistics KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Total Products"
          value={kpis.totalProducts.toLocaleString()}
          change={kpis.totalProductsChange}
          isPositive={true}
          icon={Boxes}
          accentColor="cyan"
        />
        <StatCard
          title="Processed with AI"
          value={kpis.processedCount.toLocaleString()}
          change={kpis.processedChange}
          isPositive={true}
          icon={Cpu}
          accentColor="purple"
        />
        <StatCard
          title="Average Score"
          value={`${kpis.avgScore}`}
          subtitle="Score Benchmark"
          change={kpis.avgScoreChange}
          isPositive={true}
          icon={Award}
          accentColor="emerald"
        />
        <StatCard
          title="Needs Review"
          value={kpis.needsReviewCount.toString()}
          change={kpis.needsReviewChange}
          isPositive={true} // decrease in needs review is good
          icon={AlertTriangle}
          accentColor="amber"
        />
      </div>

      {/* Charts Section: Volume & Quality Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <ProcessingChart data={kpis.weeklyProcessingData} />
        </div>
        <div className="lg:col-span-5">
          <IntelligenceScore
            metrics={kpis.qualityMetrics}
            averageScore={kpis.avgScore}
          />
        </div>
      </div>

      {/* Recent Products Table Section */}
      <Card>
        <CardHeader
          title="Recently Processed Products"
          subtitle="Latest industrial catalogs extracted, enriched and scored"
          icon={FileCheck}
          action={
            <Button
              variant="ghost"
              size="sm"
              icon={ArrowRight}
              iconPosition="right"
              onClick={() => navigate("/products")}
              className="text-cyan-400 hover:text-cyan-300"
            >
              View All Catalog ({products.length})
            </Button>
          }
        />
        <RecentProduct products={products} />
      </Card>
    </div>
  );
}
