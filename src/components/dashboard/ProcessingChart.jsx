import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { Card, CardHeader } from "../common/Card";
import { Cpu, Activity } from "lucide-react";

export function ProcessingChart({ data }) {
  const chartData = data || [
    { day: "Mon", processed: 142, enriched: 98, validated: 135 },
    { day: "Tue", processed: 185, enriched: 130, validated: 172 },
    { day: "Wed", processed: 210, enriched: 165, validated: 198 },
    { day: "Thu", processed: 178, enriched: 124, validated: 169 },
    { day: "Fri", processed: 245, enriched: 192, validated: 232 },
    { day: "Sat", processed: 110, enriched: 85, validated: 104 },
    { day: "Sun", processed: 110, enriched: 80, validated: 106 },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0D1321]/95 border border-slate-700/80 rounded-xl p-3 shadow-xl backdrop-blur-md text-xs">
          <p className="font-semibold text-slate-200 mb-1.5">{label} Activity</p>
          <div className="space-y-1">
            <p className="text-cyan-400 flex items-center justify-between gap-4">
              <span>Processed Documents:</span>
              <span className="font-mono font-bold">{payload[0]?.value}</span>
            </p>
            <p className="text-purple-400 flex items-center justify-between gap-4">
              <span>AI Enriched Fields:</span>
              <span className="font-mono font-bold">{payload[1]?.value}</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="h-full flex flex-col justify-between">
      <CardHeader
        title="Products Processed"
        subtitle="Daily document throughput and AI enrichment volume"
        icon={Activity}
        action={
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
              Processed
            </span>
            <span className="flex items-center gap-1.5 text-purple-400">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
              Enriched
            </span>
          </div>
        }
      />

      <div className="h-64 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorProcessed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorEnriched" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
            <XAxis dataKey="day" stroke="#64748B" fontSize={11} tickLine={false} />
            <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="processed"
              stroke="#06B6D4"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorProcessed)"
            />
            <Area
              type="monotone"
              dataKey="enriched"
              stroke="#8B5CF6"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorEnriched)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
