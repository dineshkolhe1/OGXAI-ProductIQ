import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card } from "../common/Card";

export function StatCard({
  title,
  value,
  subtitle = null,
  change = null,
  isPositive = true,
  icon: Icon,
  accentColor = "cyan" // cyan | purple | emerald | amber
}) {
  const accentGradients = {
    cyan: "from-cyan-500/10 to-transparent text-cyan-400 border-cyan-500/20",
    purple: "from-purple-500/10 to-transparent text-purple-400 border-purple-500/20",
    emerald: "from-emerald-500/10 to-transparent text-emerald-400 border-emerald-500/20",
    amber: "from-amber-500/10 to-transparent text-amber-400 border-amber-500/20",
  };

  const iconStyles = {
    cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
    purple: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    amber: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  };

  return (
    <Card className={`relative overflow-hidden bg-gradient-to-br ${accentGradients[accentColor]}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{title}</p>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1.5 tracking-tight font-mono">
            {value}
          </h3>
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-xl border ${iconStyles[accentColor]}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs">
        {change && (
          <div className="flex items-center gap-1">
            <span
              className={`inline-flex items-center font-medium ${
                isPositive ? "text-emerald-400" : "text-amber-400"
              }`}
            >
              {isPositive ? (
                <ArrowUpRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5" />
              )}
              {change}
            </span>
            <span className="text-slate-400">vs last month</span>
          </div>
        )}
        {subtitle && <span className="text-slate-400 ml-auto">{subtitle}</span>}
      </div>
    </Card>
  );
}
