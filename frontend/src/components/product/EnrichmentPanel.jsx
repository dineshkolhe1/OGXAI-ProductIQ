import React from "react";
import { Card, CardHeader } from "../common/Card";
import { Sparkles, Check, X, AlertTriangle, CheckCircle2, XCircle, Info } from "lucide-react";
import { Button } from "../common/Button";
import { Badge } from "../common/Badge";
import { useProductContext } from "../../context/ProductContext";

export function EnrichmentPanel({ product }) {
  const { handleEnrichmentAction } = useProductContext();
  const enrichments = product?.aiEnrichments || [];

  if (!enrichments || enrichments.length === 0) {
    return (
      <Card className="h-full bg-gradient-to-br from-purple-950/20 via-[#0D1321] to-[#0D1321] border-purple-500/30">
        <CardHeader
          title="AI Enrichment"
          subtitle="Autonomous data synthesis & missing attribute completion"
          icon={Sparkles}
        />
        <div className="p-6 text-center rounded-xl bg-[#111827]/60 border border-[#1E293B]">
          <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-200">Catalog is 100% Complete</p>
          <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
            No missing technical specifications detected in this source document. All parameters were directly verified against OEM tables.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="h-full bg-gradient-to-br from-purple-950/25 via-[#0D1321] to-[#0D1321] border-purple-500/40 shadow-glow-purple/20">
      <CardHeader
        title="✨ AI Enrichment"
        subtitle="The following information was identified as missing or incomplete in the source document."
        icon={Sparkles}
        badge={
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono font-semibold">
            {enrichments.length} AI Syntheses
          </span>
        }
      />

      <div className="space-y-4">
        {enrichments.map((enrich) => {
          const isPending = enrich.actionStatus === "pending";
          const isAccepted = enrich.actionStatus === "accepted";
          const isRejected = enrich.actionStatus === "rejected";

          return (
            <div
              key={enrich.id}
              className={`p-4 rounded-xl border transition-all duration-200 ${
                isAccepted
                  ? "bg-emerald-950/20 border-emerald-500/40 shadow-sm"
                  : isRejected
                  ? "bg-rose-950/20 border-rose-500/40 opacity-75"
                  : "bg-[#111827]/90 border-purple-500/30 hover:border-purple-400/60"
              }`}
            >
              {/* Header: Field & Suggested Value */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-2.5">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">
                      {enrich.field}
                    </h4>
                    <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/40 font-bold">
                      {enrich.suggestedValue}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Confidence: <span className="text-purple-300 font-mono font-bold">{enrich.confidence}%</span>
                  </p>
                </div>

                {/* Status Tag */}
                <div>
                  {isAccepted && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified by Human
                    </span>
                  )}
                  {isRejected && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40">
                      <XCircle className="w-3.5 h-3.5" /> Rejected by Human
                    </span>
                  )}
                  {isPending && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse-subtle">
                      <AlertTriangle className="w-3.5 h-3.5" /> Requires Verification
                    </span>
                  )}
                </div>
              </div>

              {/* AI Reasoning Box */}
              <div className="p-3 rounded-lg bg-[#070B14]/80 border border-[#1E293B] text-xs space-y-1 mb-3">
                <p className="text-[10px] uppercase font-bold text-purple-400 tracking-wider flex items-center gap-1">
                  <Info className="w-3 h-3" /> Synthesis Rationale
                </p>
                <p className="text-slate-300 leading-relaxed">
                  {enrich.reason}
                </p>
                {enrich.warning && isPending && (
                  <p className="text-[11px] text-amber-400 font-medium pt-1 flex items-center gap-1">
                    ⚠ {enrich.warning}
                  </p>
                )}
              </div>

              {/* Action Buttons: Accept / Reject */}
              {isPending ? (
                <div className="flex items-center justify-end gap-2.5 pt-1">
                  <Button
                    variant="danger"
                    size="sm"
                    icon={X}
                    onClick={() => handleEnrichmentAction(product.id, enrich.id, "rejected")}
                  >
                    Reject
                  </Button>
                  <Button
                    variant="success"
                    size="sm"
                    icon={Check}
                    onClick={() => handleEnrichmentAction(product.id, enrich.id, "accepted")}
                    className="shadow-sm"
                  >
                    Accept & Verify
                  </Button>
                </div>
              ) : (
                <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-[#1E293B]/60">
                  <span className="font-mono text-[11px]">
                    Action recorded in audit trail
                  </span>
                  <button
                    onClick={() => handleEnrichmentAction(product.id, enrich.id, "pending")}
                    className="text-[11px] text-cyan-400 hover:underline"
                  >
                    Change decision
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
