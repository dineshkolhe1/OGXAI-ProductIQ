import React, { useState } from "react";
import { Download, FileJson, FileSpreadsheet, Share2, Sparkles, ChevronDown, CheckCircle2 } from "lucide-react";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { exportToJson, exportProductToCsv } from "../../utils/helpers";
import { api } from "../../services/api";
import { useProductContext } from "../../context/ProductContext";

export function ProductHeader({ product }) {
  const { showToast } = useProductContext();
  const [exportOpen, setExportOpen] = useState(false);

  if (!product) return null;

  const handleExportJson = () => {
    try {
      const url = api.getExportJsonUrl(product.id);
      window.open(url, "_blank");
      showToast("Triggered backend commerce-ready JSON export", "success");
    } catch (e) {
      exportToJson(product, `${product.id}_productiq.json`);
      showToast("Downloaded commerce-ready product.json", "success");
    }
    setExportOpen(false);
  };

  const handleExportCsv = () => {
    try {
      const url = api.getExportCsvUrl(product.id);
      window.open(url, "_blank");
      showToast("Triggered backend technical specifications CSV export", "success");
    } catch (e) {
      exportProductToCsv(product, `${product.id}_specifications.csv`);
      showToast("Downloaded technical specifications CSV", "success");
    }
    setExportOpen(false);
  };

  return (
    <div className="p-6 rounded-2xl bg-[#0D1321] border border-[#1E293B] shadow-xl relative overflow-hidden mb-6">
      {/* Background glow accent */}
      <div className="absolute top-0 right-0 w-96 h-48 bg-gradient-to-l from-cyan-500/10 via-purple-500/5 to-transparent pointer-events-none" />

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 relative z-10">
        {/* Left info */}
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              {product.brand}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              {product.category}
            </span>
            <span className="text-slate-600">•</span>
            <Badge variant={product.status} size="sm" pulse={product.status === "Needs Review"} />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {product.name}
          </h1>

          <p className="text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            {product.description || product.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-400 font-mono">
            <span>Model: <span className="text-slate-200">{product.model}</span></span>
            <span>•</span>
            <span>Source: <span className="text-cyan-400 underline">{product.sourceDocument}</span></span>
            {product.sourcePageCount && (
              <>
                <span>•</span>
                <span>{product.sourcePageCount} Pages Analyzed</span>
              </>
            )}
          </div>
        </div>

        {/* Right Actions & Score Pill */}
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          {/* Intelligence Score Tag */}
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#111827] border border-cyan-500/30 shadow-glow-cyan/30">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-mono font-bold text-lg shadow-sm">
              {product.score}
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                Intelligence Score
              </p>
              <p className="text-xs font-semibold text-cyan-300">
                {product.score >= 90 ? "Commerce-Ready ✓" : "Requires Review"}
              </p>
            </div>
          </div>

          {/* Export Dropdown Menu */}
          <div className="relative">
            <Button
              variant="primary"
              size="md"
              icon={Download}
              onClick={() => setExportOpen((prev) => !prev)}
              className="gap-1.5"
            >
              <span>Export Record</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </Button>

            {exportOpen && (
              <div
                className="absolute right-0 mt-2 w-52 bg-[#0D1321] border border-slate-700 rounded-xl shadow-2xl p-1.5 z-50 animate-scaleUp"
                onMouseLeave={() => setExportOpen(false)}
              >
                <button
                  onClick={handleExportJson}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-200 hover:text-white hover:bg-slate-800 rounded-lg transition-colors text-left"
                >
                  <FileJson className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div>
                    <p className="font-semibold">Export JSON</p>
                    <p className="text-[10px] text-slate-400">Commerce-Ready Schema</p>
                  </div>
                </button>

                <button
                  onClick={handleExportCsv}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-200 hover:text-white hover:bg-slate-800 rounded-lg transition-colors text-left"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-semibold">Export CSV</p>
                    <p className="text-[10px] text-slate-400">Verified Specifications</p>
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
