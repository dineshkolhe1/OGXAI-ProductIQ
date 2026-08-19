import React from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip
} from "recharts";
import { Card, CardHeader } from "../common/Card";
import { ShieldCheck, Award } from "lucide-react";
import { getScoreGrade } from "../../utils/helpers";

export function IntelligenceScore({ metrics, averageScore = 92.4 }) {
  const data = metrics || [
    { metric: "Completeness", value: 94, fullMark: 100 },
    { metric: "Accuracy", value: 96, fullMark: 100 },
    { metric: "Consistency", value: 92, fullMark: 100 },
    { metric: "Source Coverage", value: 90, fullMark: 100 },
    { metric: "AI Confidence", value: 93, fullMark: 100 },
  ];

  const grade = getScoreGrade(averageScore);

  return (
    <Card className="h-full flex flex-col justify-between">
      <CardHeader
        title="Product Quality Index"
        subtitle="Cross-catalog fidelity & validation benchmarks"
        icon={ShieldCheck}
        action={
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30">
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-xs font-mono font-bold text-cyan-300">{averageScore}</span>
            <span className="text-[10px] text-slate-400">/ 100</span>
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        {/* Radar Visual */}
        <div className="h-56 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={data} outerRadius="70%">
              <PolarGrid stroke="#1E293B" />
              <PolarAngleAxis
                dataKey="metric"
                stroke="#94A3B8"
                fontSize={10}
                tickLine={false}
              />
              <Radar
                name="Quality Score"
                dataKey="value"
                stroke="#06B6D4"
                fill="#06B6D4"
                fillOpacity={0.25}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Breakdown List */}
        <div className="space-y-3 pr-2">
          {data.map((item) => (
            <div key={item.metric} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">{item.metric}</span>
                <span className="text-cyan-400 font-mono font-semibold">{item.value}%</span>
              </div>
              <div className="w-full bg-[#111827] h-1.5 rounded-full overflow-hidden border border-[#1E293B]">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
