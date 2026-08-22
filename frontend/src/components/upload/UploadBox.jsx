import React, { useState, useRef } from "react";
import { UploadCloud, FileText, Sparkles, CheckCircle2, AlertCircle, FileCode } from "lucide-react";
import { sampleUploadFiles } from "../../data/mockProducts";
import { Button } from "../common/Button";

export function UploadBox({ onFileSelected, onError }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const validateAndSelect = (file) => {
    if (!file) return;

    // Check size (<10MB)
    const maxSizeBytes = 10 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      onError?.("File size exceeds the 10 MB maximum limit.");
      return;
    }

    // Check extensions
    const allowed = [".pdf", ".csv", ".txt"];
    const fileExt = file.name.substring(file.name.lastIndexOf(".")).toLowerCase();
    if (!allowed.includes(fileExt) && file.type !== "application/pdf" && file.type !== "text/csv") {
      onError?.("Unsupported file format. Please upload a PDF, CSV, or TXT file.");
      return;
    }

    onFileSelected({
      file,
      name: file.name,
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      type: file.type || "application/pdf",
      targetId: "abb-m3bp",
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSelect(e.target.files[0]);
    }
  };

  const handleSelectSample = (sample) => {
    onFileSelected({
      file: null,
      name: sample.name,
      size: sample.size,
      type: sample.type,
      targetId: sample.targetId,
      isSample: true,
      brand: sample.brand,
      model: sample.model
    });
  };

  return (
    <div className="space-y-6">
      {/* Drag & Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative flex flex-col items-center justify-center p-8 sm:p-12 rounded-2xl border-2 border-dashed transition-all duration-200 cursor-pointer text-center ${
          isDragging
            ? "border-cyan-400 bg-cyan-500/10 shadow-glow-cyan"
            : "border-[#1E293B] hover:border-cyan-500/50 bg-[#0D1321]/70 hover:bg-[#0D1321]"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.csv,.txt"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400 mb-4 shadow-glow-cyan animate-pulse-subtle">
          <UploadCloud className="w-10 h-10" />
        </div>

        <h3 className="text-lg font-bold text-white mb-1">
          Drop your product document here
        </h3>
        <p className="text-xs text-slate-400 mb-4">
          or <span className="text-cyan-400 font-semibold hover:underline">browse files</span> from your computer
        </p>

        <div className="flex items-center gap-2 text-[11px] text-slate-400 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700 font-mono">
          <span>PDF • CSV • TXT</span>
          <span>•</span>
          <span>Maximum 10 MB</span>
        </div>
      </div>

      {/* Quick Demo Sample Selector */}
      <div className="p-4 rounded-xl bg-[#0D1321] border border-[#1E293B]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-semibold text-slate-200">
              Instant Hackathon Demo: Quick-Pick Sample Catalog
            </span>
          </div>
          <span className="text-[10px] text-cyan-400 uppercase tracking-wider font-mono">1-Click Load</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {sampleUploadFiles.map((sample) => (
            <button
              key={sample.name}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleSelectSample(sample);
              }}
              className="flex items-start gap-3 p-3 rounded-lg bg-[#111827] hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-500/40 transition-all text-left group"
            >
              <div className="p-2 rounded bg-slate-800 text-cyan-400 group-hover:text-white group-hover:bg-cyan-600 transition-colors">
                <FileText className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 truncate">
                  {sample.name}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {sample.brand} • {sample.size}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
