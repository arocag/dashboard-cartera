"use client";

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from "recharts";
import { Asset, CATEGORY_COLORS } from "@/lib/portfolio-data";

interface Props {
  assets: Asset[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-3 text-xs shadow-xl max-w-[220px]">
        <p className="font-semibold text-white mb-2 leading-tight">{d.nombre}</p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1">
          <span className="text-gray-400">Volatilidad</span>
          <span className="text-orange-400 font-bold">{d.volatilidad.toFixed(1)}%</span>
          <span className="text-gray-400">Rent. esp.</span>
          <span className="text-emerald-400 font-bold">{d.rentabilidadEsperada.toFixed(1)}%</span>
          <span className="text-gray-400">Sharpe</span>
          <span className="text-blue-400 font-bold">{d.sharpe.toFixed(2)}</span>
          <span className="text-gray-400">Peso</span>
          <span className="text-white font-bold">{d.peso.toFixed(1)}%</span>
        </div>
      </div>
    );
  }
  return null;
};

export function RiskReturnScatter({ assets }: Props) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <ScatterChart margin={{ top: 10, right: 20, bottom: 20, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" />
        <XAxis
          dataKey="volatilidad"
          name="Volatilidad"
          type="number"
          unit="%"
          domain={[0, 25]}
          tick={{ fill: "#6B7280", fontSize: 11 }}
          label={{ value: "Volatilidad (riesgo) %", position: "insideBottom", offset: -12, fill: "#6B7280", fontSize: 11 }}
        />
        <YAxis
          dataKey="rentabilidadEsperada"
          name="Rentabilidad"
          type="number"
          unit="%"
          domain={[2, 12]}
          tick={{ fill: "#6B7280", fontSize: 11 }}
          label={{ value: "Rent. Esperada %", angle: -90, position: "insideLeft", offset: 10, fill: "#6B7280", fontSize: 11 }}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#374151" }} />
        {/* Efficient frontier reference */}
        <ReferenceLine
          x={8}
          stroke="#374151"
          strokeDasharray="4 4"
          label={{ value: "↑ Zona óptima", fill: "#4B5563", fontSize: 10 }}
        />
        <Scatter data={assets} shape={(props: any) => {
          const { cx, cy, payload } = props;
          const r = 4 + payload.peso * 0.8;
          const color = CATEGORY_COLORS[payload.categoria as keyof typeof CATEGORY_COLORS] || "#6B7280";
          return (
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill={color}
              fillOpacity={0.85}
              stroke={color}
              strokeWidth={1.5}
              strokeOpacity={0.4}
            />
          );
        }}>
          {assets.map((a) => (
            <Cell key={a.id} fill={CATEGORY_COLORS[a.categoria] || "#6B7280"} />
          ))}
        </Scatter>
      </ScatterChart>
    </ResponsiveContainer>
  );
}
