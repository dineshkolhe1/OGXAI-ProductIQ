import React from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";
import { PageHeader } from "../components/layout/PageHeader";
import { Card, CardHeader } from "../components/common/Card";
import { StatCard } from "../components/dashboard/StatCard";
import { IntelligenceScore } from "../components/dashboard/IntelligenceScore";
import {
  BarChart3,
  PieChart as PieIcon,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Boxes,
  Database,
  Cpu
} from "lucide-react";
import { useProductContext } from "../context/ProductContext";

export function Analytics() {
  const { stats } = useProductContext();

  const analyticsStats = stats || {
    totalProducts: 1248,
    processedCount: 1180,
    avgScore: 92.4,
    needsReviewCount: 68,
  };

  const validationDistribution = [
    { name: "Validated (82%)", value: 1024, color: "#10B981" },
    { name: "Needs Review (15%)", value: 187, color: "#F59E0B" },
    { name: "Failed Rules (3%)", value: 37, color: "#EF4444" },
  ];

  const topMissingAttributes = [
    { attribute: "Rated RPM / Slip", count: 412, confidence: 81 },
    { attribute: "Thermal PTC Code", count: 345, confidence: 76 },
    { attribute: "Efficiency Subclass", count: 289, confidence: 88 },
    { attribute: "Mounting Flange", count: 234, confidence: 84 },
    { attribute: "IP Rating Subtype", count: 190, confidence: 93 },
  ];

  const confidenceBuckets = [
    { range: "90-100% (High)", count: 820, fill: "#10B981" },
    { range: "75-89% (Moderate)", count: 310, fill: "#06B6D4" },
    { range: "50-74% (Review)", count: 98, fill: "#F59E0B" },
    { range: "<50% (Flagged)", count: 20, fill: "#EF4444" },
  ];

  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0D1321]/95 border border-slate-700/80 rounded-xl p-3 shadow-xl backdrop-blur-md text-xs">
          <p className="font-semibold text-slate-100 mb-1">{payload[0].name}</p>
          <p className="text-cyan-400 font-mono font-bold">
            {payload[0].value.toLocaleString()} Products
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <PageHeader
        title="Catalog Intelligence Analytics"
        subtitle="Real-time macro fidelity telemetry, automated AI enrichment velocity, and validation distribution curves across your enterprise industrial assets."
      />

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Total Products Cataloged"
          value="1,248"
          change="+12.5%"
          icon={Boxes}
          accentColor="cyan"
        />
        <StatCard
          title="Validated Products"
          value="1,024"
          subtitle="82.0% of Catalog"
          change="+18.2%"
          icon={CheckCircle2}
          accentColor="emerald"
        />
        <StatCard
          title="Average AI Confidence"
          value="93.8%"
          change="+3.4%"
          icon={Sparkles}
          accentColor="purple"
        />
        <StatCard
          title="Fields Enriched by AI"
          value="1,470"
          subtitle="Across 892 Models"
          change="+24.1%"
          icon={Cpu}
          accentColor="amber"
        />
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Validation Distribution Donut */}
        <div className="lg:col-span-5">
          <Card className="h-full flex flex-col justify-between">
            <CardHeader
              title="Validation Distribution"
              subtitle="Breakdown of rule engine verification outcomes"
              icon={PieIcon}
            />

            <div className="h-64 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip content={<CustomPieTooltip />} />
                  <Pie
                    data={validationDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {validationDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#0D1321" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Legend
                    verticalAlign="bottom"
                    formatter={(value) => <span className="text-xs text-slate-300">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center pt-3 border-t border-[#1E293B] text-xs">
              <div>
                <p className="text-slate-400 text-[10px] uppercase font-bold">Validated</p>
                <p className="text-emerald-400 font-mono font-bold mt-0.5">82.0%</p>
              </div>
              <div>
                <p className="text-slate-400 text-[10px] uppercase font-bold">Review</p>
                <p className="text-amber-400 font-mono font-bold mt-0.5">15.0%</p>
              </div>
              <div>
                <p className="text-slate-400 text-[10px] uppercase font-bold">Failed</p>
                <p className="text-rose-400 font-mono font-bold mt-0.5">3.0%</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Top Missing Attributes Enriched by AI */}
        <div className="lg:col-span-7">
          <Card className="h-full flex flex-col justify-between">
            <CardHeader
              title="Top AI-Enriched Specifications"
              subtitle="Most frequent parameters synthesized to resolve incomplete datasheets"
              icon={Sparkles}
            />

            <div className="h-64 w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topMissingAttributes} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" horizontal={false} />
                  <XAxis type="number" stroke="#64748B" fontSize={11} />
                  <YAxis dataKey="attribute" type="category" stroke="#94A3B8" fontSize={11} width={120} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-[#0D1321]/95 border border-slate-700 rounded-xl p-2.5 shadow-xl text-xs">
                            <p className="font-semibold text-slate-100">{payload[0].payload.attribute}</p>
                            <p className="text-purple-400 font-mono">Enriched in: {payload[0].value} documents</p>
                            <p className="text-cyan-400 font-mono">Avg Confidence: {payload[0].payload.confidence}%</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="count" fill="#8B5CF6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <p className="text-[11px] text-slate-400 pt-3 border-t border-[#1E293B] text-center">
              AI mathematical slip equations and accessory matrices resolve 91% of missing OEM catalog fields automatically.
            </p>
          </Card>
        </div>
      </div>

      {/* Second Row: Confidence Distribution & Quality Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Confidence Tier Distribution */}
        <div className="lg:col-span-6">
          <Card className="h-full flex flex-col justify-between">
            <CardHeader
              title="Confidence Score Distribution"
              subtitle="Statistical reliability clustering across extracted parameter dataset"
              icon={ShieldCheck}
            />

            <div className="h-60 w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={confidenceBuckets} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                  <XAxis dataKey="range" stroke="#94A3B8" fontSize={11} />
                  <YAxis stroke="#64748B" fontSize={11} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-[#0D1321]/95 border border-slate-700 rounded-xl p-2.5 shadow-xl text-xs">
                            <p className="font-semibold text-slate-100">{payload[0].payload.range}</p>
                            <p className="text-cyan-400 font-mono font-bold">{payload[0].value} Parameters</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {confidenceBuckets.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Quality Dimensions */}
        <div className="lg:col-span-6">
          <IntelligenceScore
            metrics={stats?.qualityMetrics}
            averageScore={stats?.avgScore || 92.4}
          />
        </div>
      </div>
    </div>
  );
}
