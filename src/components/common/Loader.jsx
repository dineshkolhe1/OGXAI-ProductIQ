import React from "react";
import { Cpu } from "lucide-react";

export function Loader({
  size = "md", // sm | md | lg
  text = "Analyzing industrial dataset...",
  subtext = "Synthesizing product intelligence..."
}) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="relative mb-4">
        {/* Outer glowing ring */}
        <div className={`relative ${sizeClasses[size]} rounded-full border-2 border-cyan-500/20 border-t-cyan-400 border-r-purple-500 animate-spin`} />
        
        {/* Inner neural center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
        </div>
      </div>
      {text && <p className="text-sm font-medium text-slate-200">{text}</p>}
      {subtext && <p className="text-xs text-slate-400 mt-1">{subtext}</p>}
    </div>
  );
}
