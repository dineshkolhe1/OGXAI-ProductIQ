import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Boxes,
  BarChart3,
  UploadCloud,
  Settings,
  HelpCircle,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  X
} from "lucide-react";

export function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  const mainNav = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Products", path: "/products", icon: Boxes },
    { name: "Upload Document", path: "/upload", icon: UploadCloud },
    { name: "Analytics", path: "/analytics", icon: BarChart3 },
  ];

  const secondaryNav = [
    { name: "Settings", path: "#settings", icon: Settings, isPlaceholder: true },
    { name: "Help & Docs", path: "#help", icon: HelpCircle, isPlaceholder: true },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#070B14]/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64 bg-[#0D1321] border-r border-[#1E293B] flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-[#1E293B] flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-3 group" onClick={onClose}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 group-hover:border-cyan-400/60 transition-all shadow-glow-cyan">
              <img src="/logo.svg" alt="OGXAI Logo" className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-base tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                  OGXAI
                </span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  IQ
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-400 tracking-wider uppercase">
                ProductIQ
              </p>
            </div>
          </NavLink>
          
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Area */}
        <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-6">
          {/* Main Group */}
          <div>
            <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Platform
            </p>
            <nav className="space-y-1">
              {mainNav.map((item) => {
                const Icon = item.icon;
                const isActive = item.path === "/" 
                  ? location.pathname === "/" 
                  : location.pathname.startsWith(item.path);

                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={onClose}
                    className={`group flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-500/15 to-purple-500/10 text-cyan-300 border border-cyan-500/30 shadow-sm"
                        : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`w-4 h-4 transition-colors ${
                          isActive ? "text-cyan-400" : "text-slate-400 group-hover:text-slate-200"
                        }`}
                      />
                      <span>{item.name}</span>
                    </div>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-glow-cyan" />
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          {/* Secondary Group */}
          <div>
            <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
              System
            </p>
            <nav className="space-y-1">
              {secondaryNav.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      alert(`${item.name} will be configurable in the production release.`);
                      onClose?.();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-100 hover:bg-slate-800/40 transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-slate-400" />
                      <span>{item.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">v1.0</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* AI Pipeline Architecture Info Card */}
          <div className="p-3.5 rounded-xl bg-gradient-to-b from-[#111827] to-[#070B14] border border-[#1E293B]">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
              <span className="text-xs font-semibold text-slate-200">Industrial Engine</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed mb-2.5">
              Extracts specs, generates source evidence & confidence matrices.
            </p>
            <div className="flex items-center gap-1 text-[10px] text-cyan-400 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Human-in-the-loop verified</span>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-[#1E293B] bg-[#070B14]/40">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-200">OGXAI Platform</p>
              <p className="text-[10px] text-slate-400">AI Product Intelligence</p>
            </div>
            <div className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
