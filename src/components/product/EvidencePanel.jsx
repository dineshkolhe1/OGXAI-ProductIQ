import React, { useState } from "react";
import { Card, CardHeader } from "../common/Card";
import { FileText, ExternalLink, Bookmark, ShieldCheck, Eye } from "lucide-react";
import { Button } from "../common/Button";
import { EvidenceModal } from "./EvidenceModal";

export function EvidencePanel({ specifications = [], documentName }) {
  const [selectedSpec, setSelectedSpec] = useState(null);

  // Filter specs with direct source references
  const sourceSpecs = specifications.filter((s) => s.source && s.source.page);

  return (
    <>
      <Card className="h-full">
        <CardHeader
          title="Source Evidence"
          subtitle="Document citations, page anchors & OCR bounding data"
          icon={Bookmark}
          badge={
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono font-medium">
              {sourceSpecs.length} Citations
            </span>
          }
        />

        <div className="space-y-3">
          {sourceSpecs.slice(0, 4).map((spec) => (
            <div
              key={spec.id}
              className="p-3.5 rounded-xl bg-[#111827]/80 border border-[#1E293B] hover:border-cyan-500/40 transition-all flex flex-col justify-between gap-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-white">
                      {spec.field}
                    </span>
                    <span className="text-[10px] text-cyan-400 font-mono bg-cyan-500/10 px-1.5 py-0.5 rounded border border-cyan-500/20">
                      {spec.value}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono mt-1">
                    {spec.source?.document || documentName} • Page {spec.source?.page}
                  </p>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  icon={Eye}
                  onClick={() => setSelectedSpec(spec)}
                  className="text-cyan-400 hover:text-cyan-300 shrink-0 text-xs"
                >
                  View Evidence
                </Button>
              </div>

              <div className="p-2.5 rounded-lg bg-[#070B14] border border-[#1E293B] text-[11px] text-slate-300 font-mono italic">
                "{spec.source?.snippet}"
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Audit Modal */}
      <EvidenceModal
        isOpen={Boolean(selectedSpec)}
        onClose={() => setSelectedSpec(null)}
        spec={selectedSpec}
        documentName={documentName}
      />
    </>
  );
}
