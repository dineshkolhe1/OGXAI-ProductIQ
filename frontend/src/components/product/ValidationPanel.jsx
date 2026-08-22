import React from "react";
import { Card, CardHeader } from "../common/Card";
import { CheckCircle2, AlertTriangle, XCircle, ShieldCheck, FileCheck } from "lucide-react";

export function ValidationPanel({ validation }) {
  const valData = validation || {
    overallStatus: "PASSED_WITH_WARNINGS",
    summary: "Rule engine passed 8 mandatory electrical & mechanical constraints.",
    checks: [
      { id: "val-1", field: "Rated Output Power", status: "passed", message: "Power specification is valid and matches standard IEC frame sizes." },
      { id: "val-2", field: "Voltage & Frequency", status: "passed", message: "Voltage & frequency specifications follow international grid standard formats." },
      { id: "val-3", field: "Ingress Protection", status: "passed", message: "IP rating follows expected IEC 60034-5 format (IP55)." },
      { id: "val-4", field: "Efficiency Class", status: "passed", message: "Efficiency rating conforms to IE3 Premium standards." },
      { id: "val-5", field: "Rated Speed (RPM)", status: "warning", message: "RPM is AI-enriched and requires human verification." },
    ]
  };

  const isPassedClean = valData.overallStatus === "PASSED";

  return (
    <Card className="h-full">
      <CardHeader
        title="AI + Rule Validation"
        subtitle="Automated cross-parameter consistency and domain boundary checks"
        icon={ShieldCheck}
      />

      {/* Top Banner Status */}
      <div
        className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 mb-4 ${
          isPassedClean
            ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-300"
            : "bg-amber-950/30 border-amber-500/40 text-amber-300"
        }`}
      >
        <div className="flex items-center gap-2.5">
          {isPassedClean ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
          )}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider">
              {isPassedClean ? "✓ PASSED ALL VALIDATION RULES" : "✓ PASSED WITH WARNINGS"}
            </p>
            <p className="text-[11px] text-slate-300 mt-0.5">
              {valData.summary}
            </p>
          </div>
        </div>

        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#070B14] border border-[#1E293B]">
          {valData.checks.filter(c => c.status === "passed").length} / {valData.checks.length} Passed
        </span>
      </div>

      {/* Check Items List */}
      <div className="space-y-2.5">
        {valData.checks.map((check) => {
          const isPassed = check.status === "passed";
          return (
            <div
              key={check.id}
              className="p-3 rounded-lg bg-[#111827]/70 border border-[#1E293B] flex items-start gap-3 text-xs"
            >
              {isPassed ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              )}
              <div className="min-w-0">
                <p className="font-semibold text-slate-200">
                  {check.field}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                  {check.message}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
