/**
 * OGXAI ProductIQ - Utility & Helper Functions
 */

export function getStatusBadgeVariant(status) {
  const normalized = (status || "").toLowerCase();
  if (normalized === "validated" || normalized === "verified" || normalized === "passed") {
    return {
      bg: "bg-emerald-500/10",
      text: "text-emerald-400",
      border: "border-emerald-500/30",
      dot: "bg-emerald-400",
      label: "Validated",
    };
  }
  if (normalized === "needs review" || normalized === "review" || normalized === "suggested" || normalized === "passed_with_warnings" || normalized === "warning") {
    return {
      bg: "bg-amber-500/10",
      text: "text-amber-400",
      border: "border-amber-500/30",
      dot: "bg-amber-400",
      label: "Needs Review",
    };
  }
  if (normalized === "failed" || normalized === "rejected") {
    return {
      bg: "bg-rose-500/10",
      text: "text-rose-400",
      border: "border-rose-500/30",
      dot: "bg-rose-400",
      label: "Failed",
    };
  }
  if (normalized === "ai suggested" || normalized === "ai_enriched") {
    return {
      bg: "bg-purple-500/10",
      text: "text-purple-300",
      border: "border-purple-500/30",
      dot: "bg-purple-400",
      label: "✨ AI Suggested",
    };
  }
  return {
    bg: "bg-slate-800",
    text: "text-slate-300",
    border: "border-slate-700",
    dot: "bg-slate-400",
    label: status || "Unknown",
  };
}

export function getConfidenceColor(confidence) {
  if (confidence >= 90) return { bar: "bg-gradient-to-r from-emerald-500 to-teal-400", text: "text-emerald-400", label: "High" };
  if (confidence >= 75) return { bar: "bg-gradient-to-r from-cyan-500 to-blue-500", text: "text-cyan-400", label: "Moderate" };
  if (confidence >= 50) return { bar: "bg-gradient-to-r from-amber-500 to-orange-400", text: "text-amber-400", label: "Review" };
  return { bar: "bg-rose-500", text: "text-rose-400", label: "Low" };
}

export function getScoreGrade(score) {
  if (score >= 95) return { label: "Exceptional", color: "text-emerald-400", stroke: "#10B981" };
  if (score >= 90) return { label: "Commerce-Ready", color: "text-cyan-400", stroke: "#06B6D4" };
  if (score >= 80) return { label: "Good - Review Needed", color: "text-amber-400", stroke: "#F59E0B" };
  return { label: "Incomplete", color: "text-rose-400", stroke: "#EF4444" };
}

export function formatDate(dateString) {
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  } catch {
    return dateString;
  }
}

export function exportToJson(data, filename = "product.json") {
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportProductToCsv(product, filename = "product_specifications.csv") {
  const headers = ["Specification", "Value", "Confidence (%)", "Status", "AI Enriched", "Source Document", "Source Page"];
  
  const rows = (product.specifications || []).map(spec => [
    `"${spec.field.replace(/"/g, '""')}"`,
    `"${(spec.value || "").replace(/"/g, '""')}"`,
    spec.confidence,
    `"${spec.status}"`,
    spec.isAiEnriched ? "Yes" : "No",
    `"${spec.source?.document || "N/A"}"`,
    spec.source?.page || "N/A"
  ]);

  const csvContent = [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
