import React from "react";
import { BookOpen, FileCheck, Layers, Cpu, ArrowRight } from "lucide-react";
import { Card } from "../common/Card";

export function UploadInstructions() {
  const supportedTypes = [
    {
      title: "Product Catalogs",
      desc: "Multi-page OEM catalogs with dimensional & electrical tables.",
      icon: BookOpen,
    },
    {
      title: "Technical Specifications",
      desc: "Engineering spec sheets and ISO standard ratings.",
      icon: FileCheck,
    },
    {
      title: "Datasheets",
      desc: "Single-page product performance curves and tolerances.",
      icon: Layers,
    },
    {
      title: "Product Manuals",
      desc: "Installation, operational limits, and wiring diagrams.",
      icon: Cpu,
    },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
        Supported Documents
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {supportedTypes.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="p-4 rounded-xl bg-[#0D1321]/80 border border-[#1E293B] flex items-start gap-3.5"
            >
              <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-100 flex items-center gap-1.5">
                  <span className="text-emerald-400">✓</span> {item.title}
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
