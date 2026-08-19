import React from "react";
import { getStatusBadgeVariant } from "../../utils/helpers";

export function Badge({
  children,
  variant, // validated | review | failed | ai | neutral | custom
  size = "sm", // xs | sm | md
  withDot = true,
  className = "",
  pulse = false
}) {
  const meta = variant ? getStatusBadgeVariant(variant) : null;

  const sizeClasses = {
    xs: "text-[10px] px-2 py-0.5 font-medium",
    sm: "text-xs px-2.5 py-1 font-medium",
    md: "text-sm px-3 py-1.5 font-medium",
  };

  const bg = meta?.bg || "bg-slate-800/80";
  const text = meta?.text || "text-slate-300";
  const border = meta?.border || "border-slate-700/60";
  const dotColor = meta?.dot || "bg-slate-400";
  const displayLabel = children || meta?.label;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border backdrop-blur-sm transition-colors ${sizeClasses[size]} ${bg} ${text} ${border} ${className}`}
    >
      {withDot && (
        <span className="relative flex h-2 w-2">
          {pulse && (
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColor}`} />
          )}
          <span className={`relative inline-flex rounded-full h-2 w-2 ${dotColor}`} />
        </span>
      )}
      <span>{displayLabel}</span>
    </span>
  );
}
