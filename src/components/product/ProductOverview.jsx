import React from "react";
import { Card, CardHeader } from "../common/Card";
import { Layers, Info, CheckCircle2 } from "lucide-react";

export function ProductOverview({ overview, brand, model, category }) {
  const data = overview || {
    brand: brand || "ABB",
    model: model || "M3BP 160 MLA 4",
    category: category || "Electric Motor",
    productType: "3-Phase Induction Motor",
    application: "Industrial Machinery & Processing",
    frameSize: "160 MLA",
    coolingMethod: "IC411 (TEFC)",
    mountingType: "IM B3 (Foot-mounted)",
    insulationClass: "Class F (Temp rise Class B)"
  };

  const fields = [
    { label: "Brand", value: data.brand },
    { label: "Model", value: data.model },
    { label: "Category", value: data.category },
    { label: "Product Type", value: data.productType },
    { label: "Application", value: data.application },
    { label: "Frame Size", value: data.frameSize || "Standard" },
    { label: "Cooling Method", value: data.coolingMethod || "Standard IC411" },
    { label: "Mounting Type", value: data.mountingType || "Foot / Flange" },
    { label: "Insulation Class", value: data.insulationClass || "Class F" },
  ];

  return (
    <Card className="h-full">
      <CardHeader
        title="Product Overview"
        subtitle="Structured identity and mechanical topology"
        icon={Layers}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-1">
        {fields.map((field) => (
          <div
            key={field.label}
            className="p-3 rounded-lg bg-[#111827]/70 border border-[#1E293B] flex flex-col justify-between"
          >
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {field.label}
            </span>
            <span className="text-xs font-semibold text-slate-100 mt-1 truncate">
              {field.value || "—"}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
