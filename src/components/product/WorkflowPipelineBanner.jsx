import React from "react";
import { FileText, Cpu, Database, Sparkles, CheckCircle2, ShieldCheck, ShoppingBag, ArrowRight } from "lucide-react";

export function WorkflowPipelineBanner({ currentStep = 5 }) {
  const steps = [
    { label: "Document", icon: FileText, desc: "PDF / Spec Sheet" },
    { label: "Extraction", icon: Cpu, desc: "OCR & Key-Values" },
    { label: "Enrichment", icon: Sparkles, desc: "AI Synthesis" },
    { label: "Validation", icon: CheckCircle2, desc: "Rules & Bounds" },
    { label: "Evidence", icon: ShieldCheck, desc: "Source Citations" },
    { label: "Human Verify", icon: CheckCircle2, desc: "Expert Approval" },
    { label: "Commerce Ready", icon: ShoppingBag, desc: "API / ERP Feed" },
  ];

  return (
    <div className="p-4 rounded-xl bg-gradient-to-r from-[#0D1321] via-[#111827] to-[#0D1321] border border-[#1E293B] mb-6 overflow-x-auto">
      <div className="flex items-center justify-between min-w-[720px] gap-2">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isPassed = idx < currentStep;
          const isCurrent = idx === currentStep;

          return (
            <React.Fragment key={step.label}>
              <div className="flex items-center gap-2.5">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-lg border transition-all ${
                    isCurrent
                      ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-glow-cyan"
                      : isPassed
                      ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                      : "bg-slate-800/60 border-slate-700/50 text-slate-400"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p
                    className={`text-xs font-semibold ${
                      isCurrent
                        ? "text-cyan-300"
                        : isPassed
                        ? "text-emerald-300"
                        : "text-slate-400"
                    }`}
                  >
                    {step.label}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate max-w-[90px]">
                    {step.desc}
                  </p>
                </div>
              </div>

              {idx < steps.length - 1 && (
                <div className="flex-1 max-w-[28px] flex items-center justify-center">
                  <ArrowRight
                    className={`w-3.5 h-3.5 ${
                      isPassed ? "text-emerald-500/50" : "text-slate-700"
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
