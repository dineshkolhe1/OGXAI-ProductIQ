import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, FileText, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { formatDate } from "../../utils/helpers";

export function RecentProduct({ products = [] }) {
  const navigate = useNavigate();

  return (
    <div className="overflow-x-auto -mx-5 -my-5 p-5">
      <table className="w-full text-left text-xs text-slate-300">
        <thead className="bg-[#111827]/80 text-slate-400 font-semibold border-b border-[#1E293B] uppercase tracking-wider text-[11px]">
          <tr>
            <th className="px-4 py-3.5 rounded-l-lg">Product</th>
            <th className="px-4 py-3.5">Brand</th>
            <th className="px-4 py-3.5">Category</th>
            <th className="px-4 py-3.5 text-center">Score</th>
            <th className="px-4 py-3.5">Status</th>
            <th className="px-4 py-3.5">Updated</th>
            <th className="px-4 py-3.5 text-right rounded-r-lg">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#1E293B]/60">
          {products.slice(0, 5).map((product) => {
            const isHighScore = product.score >= 90;
            return (
              <tr
                key={product.id}
                onClick={() => navigate(`/products/${product.id}`)}
                className="hover:bg-slate-800/40 cursor-pointer transition-colors group"
              >
                {/* Product Name & Subtitle */}
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-800/90 border border-slate-700/60 text-cyan-400 group-hover:border-cyan-500/40 transition-colors">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate max-w-[200px]">
                        {product.model || product.subtitle}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Brand */}
                <td className="px-4 py-3.5 font-medium text-slate-200">
                  {product.brand}
                </td>

                {/* Category */}
                <td className="px-4 py-3.5 text-slate-400">
                  {product.category}
                </td>

                {/* Score */}
                <td className="px-4 py-3.5 text-center">
                  <span
                    className={`inline-flex items-center justify-center font-mono font-bold px-2 py-0.5 rounded-md border ${
                      isHighScore
                        ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/30"
                        : "bg-amber-500/10 text-amber-300 border-amber-500/30"
                    }`}
                  >
                    {product.score}
                  </span>
                </td>

                {/* Status */}
                <td className="px-4 py-3.5">
                  <Badge variant={product.status} size="xs" />
                </td>

                {/* Updated */}
                <td className="px-4 py-3.5 text-slate-400 font-mono text-[11px]">
                  {formatDate(product.updatedAt)}
                </td>

                {/* Action */}
                <td className="px-4 py-3.5 text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-cyan-400 hover:text-cyan-300 group-hover:translate-x-1 transition-transform"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/products/${product.id}`);
                    }}
                  >
                    <span>Inspect</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
