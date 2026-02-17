"use client";

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { CATEGORY_COLORS } from "@/lib/portfolio-data";

interface Props {
  byCategory: Record<string, { peso: number; rentabilidad: number; volatilidad: number }>;
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-3 text-xs shadow-xl">
        <p className="font-semibold text-white mb-1">{d.name}</p>
        <p className="text-gray-300">Peso: <span className="text-white font-bold">{d.value.toFixed(1)}%</span></p>
        <p className="text-gray-300">Rent. esp.: <span className="text-emerald-400 font-bold">{d.rentabilidad.toFixed(1)}%</span></p>
        <p className="text-gray-300">Volatilidad: <span className="text-orange-400 font-bold">{d.volatilidad.toFixed(1)}%</span></p>
      </div>
    );
  }
  return null;
};

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  if (percent < 0.05) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(1)}%`}
    </text>
  );
};

export function AllocationChart({ byCategory }: Props) {
  const data = Object.entries(byCategory).map(([name, val]) => ({
    name,
    value: val.peso,
    rentabilidad: val.rentabilidad,
    volatilidad: val.volatilidad,
    color: CATEGORY_COLORS[name as keyof typeof CATEGORY_COLORS] || "#6B7280",
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={70}
          outerRadius={120}
          paddingAngle={2}
          dataKey="value"
          labelLine={false}
          label={renderCustomLabel}
        >
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.color} stroke="transparent" />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          formatter={(value) => <span style={{ color: "#9CA3AF", fontSize: 11 }}>{value}</span>}
          iconSize={8}
          iconType="circle"
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
