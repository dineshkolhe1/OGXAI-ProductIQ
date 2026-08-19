import React, { useState, useMemo, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Search,
  Filter,
  Plus,
  LayoutGrid,
  List,
  FileText,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  X,
  Boxes,
  ShieldCheck,
  Eye
} from "lucide-react";
import { PageHeader } from "../components/layout/PageHeader";
import { Card } from "../components/common/Card";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { useProductContext } from "../context/ProductContext";
import { formatDate } from "../utils/helpers";

export function Products() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, loading } = useProductContext();

  const [viewMode, setViewMode] = useState("table"); // 'table' | 'grid'
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");

  // Sync URL search params
  useEffect(() => {
    const q = searchParams.get("search");
    if (q !== null && q !== searchQuery) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  // Unique categories and brands
  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean));
    return ["all", ...Array.from(set)];
  }, [products]);

  const brands = useMemo(() => {
    const set = new Set(products.map((p) => p.brand).filter(Boolean));
    return ["all", ...Array.from(set)];
  }, [products]);

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search filter
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        q === "" ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.model.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.specifications || []).some(
          (s) =>
            s.field.toLowerCase().includes(q) ||
            s.value.toLowerCase().includes(q)
        );

      // Category filter
      const matchesCategory =
        selectedCategory === "all" ||
        p.category.toLowerCase() === selectedCategory.toLowerCase();

      // Status filter
      const matchesStatus =
        selectedStatus === "all" ||
        p.status.toLowerCase() === selectedStatus.toLowerCase();

      // Brand filter
      const matchesBrand =
        selectedBrand === "all" ||
        p.brand.toLowerCase() === selectedBrand.toLowerCase();

      return matchesSearch && matchesCategory && matchesStatus && matchesBrand;
    });
  }, [products, searchQuery, selectedCategory, selectedStatus, selectedBrand]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedStatus("all");
    setSelectedBrand("all");
    setSearchParams({});
  };

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedStatus !== "all" ||
    selectedBrand !== "all";

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <PageHeader
        title="Product Intelligence Catalog"
        subtitle={`Browse, filter, and inspect verified industrial specifications across ${products.length} structured product records.`}
        actions={
          <Button
            variant="primary"
            size="md"
            icon={Plus}
            onClick={() => navigate("/upload")}
          >
            Upload Product Document
          </Button>
        }
      />

      {/* Search & Filter Controls Bar */}
      <div className="p-4 rounded-xl bg-[#0D1321] border border-[#1E293B] space-y-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by product name, model (e.g. M3BP), brand, or specification (e.g. 7.5 kW)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 bg-[#111827] border border-[#1E293B] hover:border-slate-700 focus:border-cyan-500/50 rounded-lg text-xs sm:text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-cyan-500/30"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2 shrink-0 self-end lg:self-center">
            <div className="flex items-center p-1 rounded-lg bg-[#111827] border border-[#1E293B]">
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === "table"
                    ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                    : "text-slate-400 hover:text-slate-200"
                }`}
                title="Table View"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === "grid"
                    ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                    : "text-slate-400 hover:text-slate-200"
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Dropdowns & Status Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#1E293B]/70">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {/* Status Pills */}
            <span className="text-slate-400 mr-1 font-medium">Status:</span>
            {["all", "Validated", "Needs Review", "Failed"].map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-2.5 py-1 rounded-full border transition-all ${
                  selectedStatus.toLowerCase() === st.toLowerCase()
                    ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-semibold shadow-sm"
                    : "bg-[#111827] text-slate-400 border-[#1E293B] hover:text-slate-200"
                }`}
              >
                {st === "all" ? "All Statuses" : st}
              </button>
            ))}

            <span className="text-slate-600 mx-1">|</span>

            {/* Category Select */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#111827] border border-[#1E293B] text-slate-300 text-xs rounded-lg px-2.5 py-1 focus:outline-none focus:border-cyan-500/40"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === "all" ? "All Categories" : c}
                </option>
              ))}
            </select>

            {/* Brand Select */}
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="bg-[#111827] border border-[#1E293B] text-slate-300 text-xs rounded-lg px-2.5 py-1 focus:outline-none focus:border-cyan-500/40"
            >
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b === "all" ? "All Brands" : b}
                </option>
              ))}
            </select>
          </div>

          {/* Active Filter Clear */}
          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-medium hover:underline ml-auto"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Product List or Empty State */}
      {filteredProducts.length === 0 ? (
        <EmptyState
          title="No industrial products found"
          description="No products match your active search and filter combinations."
          actionText="Clear Filters"
          onAction={handleClearFilters}
          icon={Boxes}
        />
      ) : viewMode === "table" ? (
        /* Table View */
        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-[#111827] text-slate-400 font-semibold border-b border-[#1E293B] uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="px-5 py-4">Product Name & Model</th>
                  <th className="px-5 py-4">Brand</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4 text-center">Score</th>
                  <th className="px-5 py-4">Validation Status</th>
                  <th className="px-5 py-4">Source Document</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E293B]/60">
                {filteredProducts.map((product) => {
                  const isHighScore = product.score >= 90;
                  return (
                    <tr
                      key={product.id}
                      onClick={() => navigate(`/products/${product.id}`)}
                      className="hover:bg-slate-800/40 cursor-pointer transition-colors group"
                    >
                      {/* Name */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-xl bg-slate-800/90 border border-slate-700/60 text-cyan-400 group-hover:border-cyan-500/40 transition-colors shrink-0">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-100 group-hover:text-cyan-300 transition-colors text-sm">
                              {product.name}
                            </p>
                            <p className="text-[11px] text-slate-400 truncate max-w-xs">
                              {product.model} • {product.productType}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Brand */}
                      <td className="px-5 py-4 font-semibold text-slate-200">
                        {product.brand}
                      </td>

                      {/* Category */}
                      <td className="px-5 py-4 text-slate-300">
                        {product.category}
                      </td>

                      {/* Score */}
                      <td className="px-5 py-4 text-center">
                        <span
                          className={`inline-flex items-center justify-center font-mono font-bold px-2.5 py-1 rounded-md border ${
                            isHighScore
                              ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/30"
                              : "bg-amber-500/10 text-amber-300 border-amber-500/30"
                          }`}
                        >
                          {product.score}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        <Badge variant={product.status} size="xs" />
                      </td>

                      {/* Source Doc */}
                      <td className="px-5 py-4 text-slate-400 font-mono text-[11px]">
                        <span className="truncate max-w-[150px] inline-block">
                          {product.sourceDocument}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="px-5 py-4 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={ArrowRight}
                          iconPosition="right"
                          className="text-cyan-400 hover:text-cyan-300"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/products/${product.id}`);
                          }}
                        >
                          Inspect
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              onClick={() => navigate(`/products/${product.id}`)}
              className="flex flex-col justify-between hover:border-cyan-500/40 hover:shadow-glow-cyan/20 group"
            >
              <div>
                {/* Card Top */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                    {product.brand}
                  </span>
                  <Badge variant={product.status} size="xs" />
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5 truncate">
                  Model: {product.model}
                </p>

                <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                  {product.description || product.subtitle}
                </p>

                {/* Key Specs Pills */}
                <div className="mt-4 pt-3 border-t border-[#1E293B] space-y-1.5">
                  <p className="text-[10px] font-semibold uppercase text-slate-400">
                    Key Extracted Parameters:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(product.specifications || []).slice(0, 3).map((s) => (
                      <span
                        key={s.id}
                        className="text-[10px] bg-[#111827] px-2 py-0.5 rounded border border-[#1E293B] text-slate-300 font-mono"
                      >
                        {s.field}: {s.value}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-5 pt-3 border-t border-[#1E293B] flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-mono">
                  <span className="text-xs text-slate-400">Score:</span>
                  <span className="text-sm font-bold text-cyan-400">{product.score}/100</span>
                </div>

                <span className="text-xs text-cyan-400 group-hover:translate-x-1 transition-transform flex items-center gap-1 font-medium">
                  <span>Inspect</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
