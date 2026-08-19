import React from "react";
import { FileText, Trash2, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "../common/Button";

export function FilePreview({ fileData, onRemove, onAnalyze, isAnalyzing = false }) {
  if (!fileData) return null;

  return (
    <div className="p-6 rounded-2xl bg-[#0D1321] border border-cyan-500/30 shadow-glow-cyan/50 animate-fadeIn space-y-5">
      {/* File row */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/40 text-cyan-400">
            <FileText className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-semibold text-white truncate max-w-sm">
                {fileData.name}
              </h4>
              <span className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 font-medium">
                <CheckCircle2 className="w-3 h-3" /> Ready
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 font-mono">
              {fileData.size} • {fileData.type || "application/pdf"}
            </p>
          </div>
        </div>

        <button
          onClick={onRemove}
          disabled={isAnalyzing}
          className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
          title="Remove selected file"
          aria-label="Remove selected file"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Simulated Upload Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Upload Verification</span>
          <span className="font-mono text-cyan-400 font-semibold">100%</span>
        </div>
        <div className="w-full bg-[#111827] h-2 rounded-full overflow-hidden border border-[#1E293B]">
          <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full w-full" />
        </div>
      </div>

      {/* Action CTA */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#1E293B]">
        <p className="text-xs text-slate-400 text-center sm:text-left">
          Ready to extract specs, run AI enrichment, and score source fidelity.
        </p>

        <Button
          variant="ai"
          size="md"
          icon={Sparkles}
          iconPosition="left"
          loading={isAnalyzing}
          onClick={onAnalyze}
          className="w-full sm:w-auto shadow-glow-purple"
        >
          Analyze Product with AI
        </Button>
      </div>
    </div>
  );
}
