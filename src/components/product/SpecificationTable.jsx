import React, { useState } from "react";
import { Card, CardHeader } from "../common/Card";
import { Table, Search, Eye, Sparkles, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";
import { ConfidenceScore } from "./ConfidenceScore";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { EvidenceModal } from "./EvidenceModal";

export function SpecificationTable({ specifications = [], documentName }) {
  const [filterType, setFilterType] = useState("all"); // all | verified | ai_enriched
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecForEvidence, setSelectedSpecForEvidence] = useState(null);

  const filteredSpecs = specifications.filter((spec) => {
    const matchesFilter =
      filterType === "all"
        ? true
        : filterType === "ai_enriched"
        ? spec.isAiEnriched
        : !spec.isAiEnriched;

    const matchesSearch =
      searchQuery.trim() === "" ||
      spec.field.toLowerCase().includes(searchQuery.toLowerCase()) ||
      spec.value.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <>
      <Card className="h-full flex flex-col justify-between">
        <div>
          <CardHeader
            title="Technical Specifications"
            subtitle="Multi-parameter extracted specifications with statistical confidence"
            icon={Table}
            action={
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-mono">
                  {filteredSpecs.length} / {specifications.length} Fields
                </span>
              </div>
            }
          />

          {/* Filter Bar & Search */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#111827] border border-[#1E293B] w-fit">
              <button
                type="button"
                onClick={() => setFilterType("all")}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  filterType === "all"
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                All Specs ({specifications.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterType("verified")}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  filterType === "verified"
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Source-Backed ({specifications.filter((s) => !s.isAiEnriched).length})
              </button>
              <button
                type="button"
                onClick={() => setFilterType("ai_enriched")}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  filterType === "ai_enriched"
                    ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                AI Enriched ({specifications.filter((s) => s.isAiEnriched).length})
              </button>
            </div>

            {/* Quick Search */}
            <div className="relative w-full sm:w-56">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Filter specs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1 bg-[#111827] border border-[#1E293B] focus:border-cyan-500/40 rounded-lg text-xs text-slate-200 placeholder-slate-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto -mx-5 px-5">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#111827]/80 text-slate-400 font-semibold border-b border-[#1E293B] uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="px-4 py-3 rounded-l-lg">Specification</th>
                  <th className="px-4 py-3">Value</th>
                  <th className="px-4 py-3 min-w-[150px]">Confidence</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right rounded-r-lg">Source / Evidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E293B]/50">
                {filteredSpecs.map((spec) => (
                  <tr
                    key={spec.id}
                    className="hover:bg-slate-800/30 transition-colors group"
                  >
                    {/* Field */}
                    <td className="px-4 py-3.5 font-medium text-slate-200">
                      <div className="flex items-center gap-2">
                        {spec.isAiEnriched ? (
                          <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                        ) : (
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        )}
                        <span>{spec.field}</span>
                      </div>
                    </td>

                    {/* Value */}
                    <td className="px-4 py-3.5 font-mono font-semibold text-cyan-300">
                      {spec.value}
                    </td>

                    {/* Confidence */}
                    <td className="px-4 py-3.5">
                      <ConfidenceScore
                        confidence={spec.confidence}
                        isAiEnriched={spec.isAiEnriched}
                        status={spec.status}
                      />
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5">
                      <Badge
                        variant={spec.isAiEnriched && spec.status !== "verified" ? "ai suggested" : spec.status}
                        size="xs"
                      />
                    </td>

                    {/* Action */}
                    <td className="px-4 py-3.5 text-right">
                      {spec.source?.document ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={Eye}
                          onClick={() => setSelectedSpecForEvidence(spec)}
                          className="text-cyan-400 hover:text-cyan-300 text-xs py-1"
                        >
                          {spec.source.page ? `Page ${spec.source.page}` : "View Evidence"}
                        </Button>
                      ) : (
                        <span className="text-[11px] text-slate-400 font-mono italic">
                          AI Slip Formula
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      {/* Modal for Evidence inspection */}
      <EvidenceModal
        isOpen={Boolean(selectedSpecForEvidence)}
        onClose={() => setSelectedSpecForEvidence(null)}
        spec={selectedSpecForEvidence}
        documentName={documentName}
      />
    </>
  );
}
