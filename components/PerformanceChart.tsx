"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Asset, CATEGORY_COLORS } from "@/lib/portfolio-data";

interface Props {
  assets: Asset[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-3 text-xs shadow-xl max-w-[200px]">
        <p className="font-semibold text-white mb-2 leading-tight text-xs">{label}</p>
        {payload.map((p: any) => (
          <p key={p.dataKey} style={{ color: p.color }}>
            {p.name}: <span className="font-bold">{p.value.toFixed(2)}%</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function PerformanceChart({ assets }: Props) {
  // Group by category and show 1Y vs 3Y
  const categories: Record<string, { r1y: number; r3y: number; count: number }> = {};
  for (const a of assets) {
    if (!categories[a.categoria]) categories[a.categoria] = { r1y: 0, r3y: 0, count: 0 };
    categories[a.categoria].r1y += a.rentabilidad1Y;
    categories[a.categoria].r3y += a.rentabilidad3Y;
    categories[a.categoria].count += 1;
  }
  const data = Object.entries(categories).map(([cat, v]) => ({
    name: cat.replace(" / ", "/").replace(" y ", "/"),
    "1 Año": parseFloat((v.r1y / v.count).toFixed(2)),
    "3 Años": parseFloat((v.r3y / v.count).toFixed(2)),
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data} margin={{ top: 10, right: 20, bottom: 60, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fill: "#6B7280", fontSize: 9 }}
          angle={-40}
          textAnchor="end"
          interval={0}
        />
        <YAxis
          unit="%"
          tick={{ fill: "#6B7280", fontSize: 11 }}
          domain={["auto", "auto"]}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: 11, color: "#9CA3AF", paddingTop: 8 }}
          iconType="circle"
          iconSize={8}
        />
        <ReferenceLine y={0} stroke="#374151" />
        <Bar dataKey="1 Año" fill="#3B82F6" radius={[4, 4, 0, 0]} maxBarSize={28} />
        <Bar dataKey="3 Años" fill="#8B5CF6" radius={[4, 4, 0, 0]} maxBarSize={28} />
      </BarChart>
    </ResponsiveContainer>
  );
}
