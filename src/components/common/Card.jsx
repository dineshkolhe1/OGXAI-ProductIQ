import React from "react";

export function Card({
  children,
  className = "",
  glow = false, // 'cyan' | 'purple' | false
  hover = true,
  onClick,
  ...props
}) {
  const glowStyles = {
    cyan: "hover:border-cyan-500/40 hover:shadow-glow-cyan",
    purple: "hover:border-purple-500/40 hover:shadow-glow-purple",
    none: "",
  };

  const selectedGlow = glow ? (glowStyles[glow] || glowStyles.cyan) : "";

  return (
    <div
      onClick={onClick}
      className={`bg-[#0D1321]/90 backdrop-blur-md border border-[#1E293B] rounded-xl p-5 transition-all duration-200 ${
        hover ? "hover:border-slate-700" : ""
      } ${selectedGlow} ${onClick ? "cursor-pointer" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, icon: Icon, badge }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-4 pb-3 border-b border-[#1E293B]/70">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="p-2 rounded-lg bg-slate-800/80 border border-slate-700/60 text-cyan-400">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-slate-100 text-base">{title}</h3>
            {badge}
          </div>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
