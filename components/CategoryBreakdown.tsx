"use client";

import { CATEGORY_COLORS } from "@/lib/portfolio-data";

interface CategoryData {
  peso: number;
  rentabilidad: number;
  volatilidad: number;
}

interface Props {
  byCategory: Record<string, CategoryData>;
}

export function CategoryBreakdown({ byCategory }: Props) {
  const sorted = Object.entries(byCategory).sort((a, b) => b[1].peso - a[1].peso);

  return (
    <div className="space-y-3 overflow-y-auto max-h-[340px] pr-1">
      {sorted.map(([cat, data]) => {
        const color = CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS] || "#6B7280";
        const sharpe = ((data.rentabilidad - 3.5) / data.volatilidad);
        return (
          <div key={cat} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
                <span className="text-gray-300 font-medium truncate max-w-[140px]">{cat}</span>
              </div>
              <span className="text-white font-bold">{data.peso.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-1.5">
              <div
                className="h-1.5 rounded-full transition-all duration-700"
                style={{ width: `${data.peso}%`, background: color }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-gray-500">
              <span>Rent: <span style={{ color }} className="font-semibold">{data.rentabilidad.toFixed(1)}%</span></span>
              <span>Vol: <span className="text-orange-400 font-semibold">{data.volatilidad.toFixed(1)}%</span></span>
              <span>Sharpe: <span className={`font-semibold ${sharpe > 0.5 ? "text-emerald-400" : sharpe > 0 ? "text-yellow-400" : "text-red-400"}`}>{sharpe.toFixed(2)}</span></span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
