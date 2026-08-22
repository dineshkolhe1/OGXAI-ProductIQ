import React from "react";
import { FolderSearch, Plus } from "lucide-react";
import { Button } from "./Button";

export function EmptyState({
  title = "No data found",
  description = "Try adjusting your search criteria or filters.",
  actionText = null,
  onAction = null,
  icon: Icon = FolderSearch,
  className = "",
}) {
  return (
    <div className={`flex flex-col items-center justify-center p-12 text-center rounded-xl border border-dashed border-[#1E293B] bg-[#0D1321]/40 ${className}`}>
      <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/50 text-slate-400 mb-4 shadow-inner">
        <Icon className="w-8 h-8 text-cyan-400/80" />
      </div>
      <h4 className="text-base font-semibold text-slate-200 mb-1">{title}</h4>
      <p className="text-xs text-slate-400 max-w-sm mb-6">{description}</p>
      {actionText && onAction && (
        <Button variant="primary" size="sm" icon={Plus} onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  );
}
