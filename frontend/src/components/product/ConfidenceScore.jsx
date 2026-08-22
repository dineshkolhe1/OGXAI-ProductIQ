import React from "react";
import { getConfidenceColor } from "../../utils/helpers";
import { Sparkles, ShieldCheck, HelpCircle } from "lucide-react";

export function ConfidenceScore({ confidence = 0, isAiEnriched = false, status = "verified" }) {
  const meta = getConfidenceColor(confidence);

  return (
    <div className="flex flex-col gap-1 min-w-[140px]">
      <div className="flex items-center justify-between text-xs">
        <span className="flex items-center gap-1 font-mono font-bold text-slate-200">
          {confidence}%
        </span>
        <span className="text-[10px] text-slate-400 font-medium">
          {isAiEnriched ? (
            <span className="text-purple-400 flex items-center gap-0.5 font-sans">
              <Sparkles className="w-2.5 h-2.5" /> AI Inferred
            </span>
          ) : (
            <span className="text-emerald-400 flex items-center gap-0.5 font-sans">
              <ShieldCheck className="w-2.5 h-2.5" /> Source-backed
            </span>
          )}
        </span>
      </div>

      <div className="w-full bg-[#111827] h-1.5 rounded-full overflow-hidden border border-[#1E293B]">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            isAiEnriched
              ? "bg-gradient-to-r from-purple-500 to-indigo-400"
              : meta.bar
          }`}
          style={{ width: `${Math.min(100, Math.max(0, confidence))}%` }}
        />
      </div>
    </div>
  );
}
