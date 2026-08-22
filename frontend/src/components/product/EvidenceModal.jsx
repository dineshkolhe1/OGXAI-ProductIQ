import React from "react";
import { Modal } from "../common/Modal";
import { FileText, ExternalLink, CheckCircle2, Bookmark, Eye } from "lucide-react";
import { Button } from "../common/Button";

export function EvidenceModal({ isOpen, onClose, spec, documentName = "ABB_Motor_Catalog_Rev4.pdf" }) {
  if (!spec) return null;

  const source = spec.source || {};
  const isSynthetic = spec.isAiEnriched && !source.page;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Source Evidence & Explainability"
      subtitle={`Auditing attribution for "${spec.field}"`}
      maxWidth="max-w-3xl"
      footer={
        <div className="flex items-center justify-between w-full">
          <span className="text-xs text-slate-400 font-mono">
            {isSynthetic ? "AI Synthesis Log #SYN-8492" : `OCR Citation: Page ${source.page || 1}`}
          </span>
          <Button variant="secondary" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Top Summary Card */}
        <div className="p-4 rounded-xl bg-[#111827] border border-[#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
              Extracted Attribute
            </p>
            <h4 className="text-base font-bold text-white mt-0.5">
              {spec.field}: <span className="text-cyan-400 font-mono">{spec.value}</span>
            </h4>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-mono font-semibold">
              {spec.confidence}% Confidence
            </span>
          </div>
        </div>

        {/* Source Citation Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-lg bg-[#070B14] border border-[#1E293B]">
            <p className="text-[10px] uppercase font-bold text-slate-400">Source Document</p>
            <p className="text-xs font-semibold text-slate-200 mt-1 flex items-center gap-1.5 truncate">
              <FileText className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              {source.document || documentName}
            </p>
          </div>

          <div className="p-3.5 rounded-lg bg-[#070B14] border border-[#1E293B]">
            <p className="text-[10px] uppercase font-bold text-slate-400">Attribution Method</p>
            <p className="text-xs font-semibold text-slate-200 mt-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              {isSynthetic ? "AI Mathematical Slip Estimation" : `Direct OCR Parsing (Page ${source.page || 1})`}
            </p>
          </div>
        </div>

        {/* Simulated Document Viewer with Bounding Highlight */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-cyan-400" />
              Document Evidence Preview
            </p>
            <span className="text-[11px] text-slate-400 font-mono">
              {isSynthetic ? "Inference Rule Graph" : `Page ${source.page || 1} • High Resolution`}
            </span>
          </div>

          <div className="relative p-6 rounded-xl bg-slate-900/90 border border-slate-700/80 font-mono text-xs overflow-hidden">
            {/* Background simulated PDF grid texture */}
            <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none" />

            {/* Document Header simulation */}
            <div className="border-b border-slate-700/60 pb-3 mb-4 flex items-center justify-between text-slate-400 text-[11px]">
              <span className="font-bold text-slate-300">ABB INDUSTRIAL PRODUCT SPECIFICATION - TECHNICAL DATA</span>
              <span>SECTION 4.2</span>
            </div>

            {/* Simulated text lines */}
            <p className="text-slate-400 text-xs leading-relaxed mb-3">
              Standard Cast Iron Induction Motors for Process Performance. All values rated under nominal ambient temperature -20°C to +40°C.
            </p>

            {/* Bounding Box Highlighted Evidence Section */}
            <div className="relative my-4 p-4 rounded-lg bg-cyan-950/40 border-2 border-cyan-400/80 shadow-glow-cyan">
              <div className="absolute -top-2.5 left-3 px-2 py-0.5 rounded bg-cyan-500 text-[9px] font-sans font-bold text-slate-950 uppercase tracking-wider">
                Extracted Snippet
              </div>
              <p className="text-cyan-200 text-xs sm:text-sm font-semibold leading-relaxed">
                "{source.snippet || `Verified parameter value: ${spec.value}`}"
              </p>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed mt-3">
              Complies with international efficiency standards IEC 60034-30-1 and insulation requirements under Class F thermal criteria.
            </p>
          </div>
        </div>

        {/* Explainability note */}
        {spec.enrichmentReason && (
          <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30">
            <p className="text-xs font-semibold text-purple-300 mb-1">
              AI Synthesis & Explainability Rational:
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              {spec.enrichmentReason}
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
}
