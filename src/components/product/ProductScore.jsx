import React from "react";
import { Card, CardHeader } from "../common/Card";
import { Award, Zap, CheckCircle2 } from "lucide-react";
import { getScoreGrade } from "../../utils/helpers";

export function ProductScore({ score = 94, metrics }) {
  const defaultMetrics = {
    completeness: 95,
    accuracy: 96,
    consistency: 92,
    sourceCoverage: 91,
    aiConfidence: 94,
  };

  const currentMetrics = metrics || defaultMetrics;
  const grade = getScoreGrade(score);

  // SVG Radial Progress Calculation
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const dimensions = [
    { label: "Completeness", value: currentMetrics.completeness, desc: "Mandatory spec fields populated" },
    { label: "Accuracy", value: currentMetrics.accuracy, desc: "Cross-checked against OEM standards" },
    { label: "Consistency", value: currentMetrics.consistency, desc: "Units and frame size alignment" },
    { label: "Source Coverage", value: currentMetrics.sourceCoverage, desc: "Direct page OCR citations" },
    { label: "AI Confidence", value: currentMetrics.aiConfidence, desc: "Statistical inference threshold" },
  ];

  return (
    <Card className="h-full flex flex-col justify-between bg-gradient-to-b from-[#0D1321] to-[#111827]">
      <CardHeader
        title="Product Intelligence Score"
        subtitle="Holistic commercial readiness & algorithmic fidelity"
        icon={Award}
      />

      <div className="flex flex-col items-center justify-center my-4">
        {/* Circular Radial Gauge */}
        <div className="relative w-44 h-44 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
            {/* Background track */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="#1E293B"
              strokeWidth="10"
              fill="transparent"
            />
            {/* Animated Score Bar */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="url(#scoreGrad)"
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06B6D4" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Central Score Label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-4xl font-extrabold font-mono text-white tracking-tight">
              {score}
            </span>
            <div className="w-12 h-[1px] bg-slate-700 my-1" />
            <span className="text-[11px] font-mono text-slate-400">/ 100</span>
            <span className="text-[10px] font-semibold text-cyan-400 mt-1 uppercase tracking-wider">
              {grade.label}
            </span>
          </div>
        </div>
      </div>

      {/* 5-Metric Breakdown */}
      <div className="space-y-3 pt-2 border-t border-[#1E293B]">
        {dimensions.map((dim) => (
          <div key={dim.label} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <div>
                <span className="font-semibold text-slate-200">{dim.label}</span>
                <span className="hidden sm:inline text-[10px] text-slate-400 ml-1.5">
                  ({dim.desc})
                </span>
              </div>
              <span className="font-mono font-bold text-cyan-400">{dim.value}%</span>
            </div>
            <div className="w-full bg-[#070B14] h-1.5 rounded-full overflow-hidden border border-[#1E293B]">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${dim.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
