import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Search, Plus, Bell, Menu, Cpu, ChevronRight, UserCheck } from "lucide-react";
import { Button } from "../common/Button";
import { useProductContext } from "../../context/ProductContext";

export function Navbar({ onMenuToggle }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedProduct } = useProductContext();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Build Breadcrumbs
  const getBreadcrumbs = () => {
    const path = location.pathname;
    if (path === "/") {
      return [{ label: "Dashboard", href: "/" }];
    }
    if (path === "/upload") {
      return [
        { label: "Dashboard", href: "/" },
        { label: "Upload Document", href: "/upload" }
      ];
    }
    if (path === "/processing") {
      return [
        { label: "Dashboard", href: "/" },
        { label: "Upload", href: "/upload" },
        { label: "AI Processing", href: "/processing" }
      ];
    }
    if (path === "/products") {
      return [
        { label: "Dashboard", href: "/" },
        { label: "Product Catalog", href: "/products" }
      ];
    }
    if (path.startsWith("/products/")) {
      return [
        { label: "Dashboard", href: "/" },
        { label: "Products", href: "/products" },
        { label: selectedProduct?.name || "Product Intelligence", href: path }
      ];
    }
    if (path === "/analytics") {
      return [
        { label: "Dashboard", href: "/" },
        { label: "Analytics", href: "/analytics" }
      ];
    }
    return [{ label: "Dashboard", href: "/" }];
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#070B14]/80 backdrop-blur-md border-b border-[#1E293B] px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile Toggle & Breadcrumbs */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuToggle}
          className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/60 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Dynamic Breadcrumbs */}
        <nav className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 overflow-hidden text-ellipsis whitespace-nowrap">
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={crumb.label + idx}>
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />}
                {isLast ? (
                  <span className="font-semibold text-slate-100 truncate max-w-[200px]">
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    to={crumb.href}
                    className="hover:text-cyan-400 transition-colors shrink-0"
                  >
                    {crumb.label}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {/* Right: Search, Notification, Upload CTA & Profile */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative hidden md:block w-64 lg:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search products, motors, specs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-1.5 bg-[#0D1321] border border-[#1E293B] hover:border-slate-700 focus:border-cyan-500/50 rounded-lg text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 transition-all"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] bg-slate-800/80 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700 font-mono pointer-events-none">
            ↵
          </kbd>
        </form>

        {/* Notification Bell */}
        <button
          onClick={() => alert("All 6 industrial catalog processing jobs completed successfully.")}
          className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
          aria-label="View notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyan-400 rounded-full ring-2 ring-[#070B14]" />
        </button>

        {/* Primary CTA */}
        <Button
          variant="primary"
          size="sm"
          icon={Plus}
          onClick={() => navigate("/upload")}
          className="shadow-glow-cyan"
        >
          <span className="hidden sm:inline">Upload Product</span>
          <span className="sm:hidden">Upload</span>
        </Button>

        {/* Profile */}
        <div className="flex items-center gap-2 pl-2 border-l border-[#1E293B]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 p-[1.5px] cursor-pointer">
            <div className="w-full h-full rounded-full bg-[#0D1321] flex items-center justify-center text-cyan-300 font-semibold text-xs">
              AI
            </div>
          </div>
          <div className="hidden xl:block text-left">
            <p className="text-xs font-semibold text-slate-200 leading-tight">OGX Engineer</p>
            <p className="text-[10px] text-cyan-400 font-mono">Verified Lead</p>
          </div>
        </div>
      </div>
    </header>
  );
}
