import React from "react";
import { getConfidenceColor } from "../../utils/helpers";

export function ProgressBar({
  value = 0,
  max = 100,
  showLabel = true,
  label = null,
  size = "md", // sm | md | lg
  variant = "confidence", // confidence | cyan | purple | emerald
  animate = true,
  className = "",
}) {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  const confidenceMeta = getConfidenceColor(percentage);

  const sizeClasses = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  };

  const getVariantBg = () => {
    switch (variant) {
      case "confidence":
        return confidenceMeta.bar;
      case "cyan":
        return "bg-gradient-to-r from-cyan-500 to-blue-500";
      case "purple":
        return "bg-gradient-to-r from-purple-500 to-indigo-500";
      case "emerald":
        return "bg-gradient-to-r from-emerald-500 to-teal-400";
      default:
        return "bg-cyan-500";
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
          <span className="text-slate-300">{label || "Confidence"}</span>
          <span className={variant === "confidence" ? confidenceMeta.text : "text-cyan-300"}>
            {percentage}%
          </span>
        </div>
      )}
      <div className={`w-full bg-[#111827] border border-[#1E293B] rounded-full overflow-hidden ${sizeClasses[size]}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${getVariantBg()} ${
            animate ? "shadow-sm" : ""
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
