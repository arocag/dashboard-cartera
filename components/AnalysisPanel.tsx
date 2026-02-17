"use client";

import { Asset, CATEGORY_COLORS } from "@/lib/portfolio-data";
import { AlertTriangle, TrendingDown, CheckCircle, XCircle, ArrowRight, Info, Zap, Scale } from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell,
} from "recharts";

interface Props {
  assets: Asset[];
  metrics: {
    rentabilidadEsperada: number;
    volatilidadCartera: number;
    sharpeCartera: number;
    rentabilidad1Y: number;
    rentabilidad3Y: number;
  };
  byCategory: Record<string, { peso: number; rentabilidad: number; volatilidad: number; assets: Asset[] }>;
}

function InsightCard({
  type,
  title,
  description,
  action,
}: {
  type: "warning" | "danger" | "success" | "info";
  title: string;
  description: string;
  action?: string;
}) {
  const config = {
    warning: { icon: AlertTriangle, bg: "bg-yellow-500/10 border-yellow-500/30", icon_c: "text-yellow-400", label_bg: "bg-yellow-500/20 text-yellow-300" },
    danger: { icon: XCircle, bg: "bg-red-500/10 border-red-500/30", icon_c: "text-red-400", label_bg: "bg-red-500/20 text-red-300" },
    success: { icon: CheckCircle, bg: "bg-emerald-500/10 border-emerald-500/30", icon_c: "text-emerald-400", label_bg: "bg-emerald-500/20 text-emerald-300" },
    info: { icon: Info, bg: "bg-blue-500/10 border-blue-500/30", icon_c: "text-blue-400", label_bg: "bg-blue-500/20 text-blue-300" },
  };
  const c = config[type];
  const Icon = c.icon;

  return (
    <div className={`border rounded-xl p-4 ${c.bg}`}>
      <div className="flex gap-3">
        <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${c.icon_c}`} />
        <div>
          <p className="text-sm font-semibold text-white mb-1">{title}</p>
          <p className="text-xs text-gray-400 leading-relaxed">{description}</p>
          {action && (
            <div className={`inline-flex items-center gap-1.5 mt-2.5 px-2.5 py-1 rounded-full text-[10px] font-semibold ${c.label_bg}`}>
              <Zap className="w-3 h-3" />
              {action}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function AnalysisPanel({ assets, metrics, byCategory }: Props) {
  // Find worst performers
  const worst1Y = [...assets].sort((a, b) => a.rentabilidad1Y - b.rentabilidad1Y).slice(0, 3);
  const best1Y = [...assets].sort((a, b) => b.rentabilidad1Y - a.rentabilidad1Y).slice(0, 3);
  const highestRisk = [...assets].sort((a, b) => b.volatilidad - a.volatilidad).slice(0, 3);

  // Concentration risk
  const rfPeso = Object.entries(byCategory)
    .filter(([k]) => k.includes("RF") || k === "Monetario")
    .reduce((s, [, v]) => s + v.peso, 0);
  const rvPeso = Object.entries(byCategory)
    .filter(([k]) => k.includes("RV"))
    .reduce((s, [, v]) => s + v.peso, 0);
  const altPeso = 100 - rfPeso - rvPeso;

  // Sharpe per asset for bar chart
  const sharpeData = [...assets]
    .sort((a, b) => b.sharpe - a.sharpe)
    .map((a) => ({ name: a.nombre.split(" ").slice(0, 3).join(" "), sharpe: a.sharpe, color: CATEGORY_COLORS[a.categoria] }));

  // Radar data for portfolio profile
  const radarData = [
    { subject: "Diversificación", score: 78 },
    { subject: "Rentabilidad", score: Math.min(100, metrics.rentabilidadEsperada * 10) },
    { subject: "Eficiencia", score: Math.min(100, metrics.sharpeCartera * 80) },
    { subject: "Estabilidad", score: Math.max(0, 100 - metrics.volatilidadCartera * 4) },
    { subject: "Cobertura", score: 65 },
    { subject: "Liquidez", score: 85 },
  ];

  const insights = [
    metrics.sharpeCartera < 0.5
      ? {
          type: "warning" as const,
          title: "Ratio Sharpe subóptimo",
          description: `La cartera presenta un Sharpe de ${metrics.sharpeCartera.toFixed(2)}, por debajo del umbral de 0.5 considerado eficiente. La rentabilidad no compensa suficientemente el riesgo asumido.`,
          action: "Revisar activos con Sharpe < 0.4",
        }
      : {
          type: "success" as const,
          title: "Ratio Sharpe satisfactorio",
          description: `La cartera tiene un Sharpe de ${metrics.sharpeCartera.toFixed(2)}, indicando una buena relación rentabilidad-riesgo.`,
        },
    {
      type: "info" as const,
      title: `Exposición RV: ${rvPeso.toFixed(1)}% | RF+Mon: ${rfPeso.toFixed(1)}%`,
      description: `La cartera tiene una asignación equilibrada entre renta variable (${rvPeso.toFixed(1)}%) y renta fija más monetario (${rfPeso.toFixed(1)}%). El perfil es moderado-dinámico.`,
    },
    worst1Y[0]?.rentabilidad1Y < -3
      ? {
          type: "danger" as const,
          title: `Detractor principal: ${worst1Y[0].nombre.split(" ").slice(0, 4).join(" ")}`,
          description: `${worst1Y[0].nombre} ha rentado ${worst1Y[0].rentabilidad1Y.toFixed(1)}% en el último año con alta volatilidad (${worst1Y[0].volatilidad.toFixed(1)}%). Valorar si su rol estratégico justifica mantenerlo.`,
          action: "Analizar posible reducción o sustitución",
        }
      : {
          type: "success" as const,
          title: "Sin activos con caídas severas en 2024",
          description: "Ningún activo registra pérdidas superiores al 3% en el último año.",
        },
    {
      type: "warning" as const,
      title: "Concentración geográfica en USA",
      description: `Varios fondos de RV tienen alta exposición a EE.UU. (Capital Group, Robeco US, iShares Developed World). Considerar mayor diversificación hacia mercados emergentes o small caps europeos.`,
      action: "Reducir sesgo USA al <40% de RV",
    },
    {
      type: "info" as const,
      title: "Cobertura de divisa parcial",
      description: `${assets.filter((a) => a.coberturaDivisa).length} de ${assets.length} activos tienen cobertura EUR. Con USD en niveles elevados, la ausencia de cobertura en el resto añade riesgo divisa pero también potencial upside.`,
      action: "Revisar cobertura ante posible debilitamiento USD",
    },
    {
      type: "success" as const,
      title: "Buena presencia de activos alternativos",
      description: `El oro y los ETFs temáticos (Smart Grid, Healthscience) aportan descorrelación con los activos tradicionales. El oro ha rendido un ${assets.find(a => a.categoria === "Oro / Mat. Primas")?.rentabilidad1Y.toFixed(1)}% en el último año.`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Score radar + insights grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Radar */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Perfil de la Cartera</h2>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1F2937" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#6B7280", fontSize: 10 }} />
              <Radar name="Cartera" dataKey="score" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.25} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
          <div className="mt-2 text-center text-xs text-gray-500">Puntuación sobre 100 por dimensión</div>
        </div>

        {/* Insights */}
        <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
            Hallazgos y Alertas ({insights.length})
          </h2>
          <div className="space-y-3 overflow-y-auto max-h-[320px] pr-1">
            {insights.map((ins, i) => (
              <InsightCard key={i} {...ins} />
            ))}
          </div>
        </div>
      </div>

      {/* Sharpe bar chart */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">
          Ratio Sharpe por Activo · Rentabilidad ajustada al riesgo
        </h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={sharpeData} margin={{ top: 5, right: 20, bottom: 70, left: 10 }} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" horizontal={false} />
            <XAxis type="number" tick={{ fill: "#6B7280", fontSize: 10 }} domain={[0, "auto"]} />
            <YAxis type="category" dataKey="name" tick={{ fill: "#9CA3AF", fontSize: 10 }} width={200} />
            <Tooltip
              formatter={(v: any) => [`${Number(v).toFixed(2)}`, "Sharpe"]}
              contentStyle={{ background: "#1F2937", border: "1px solid #374151", borderRadius: 8, fontSize: 11 }}
            />
            <ReferenceLine x={0.5} stroke="#F59E0B" strokeDasharray="4 4" label={{ value: "0.5 (óptimo)", fill: "#F59E0B", fontSize: 9, position: "top" }} />
            <Bar dataKey="sharpe" radius={[0, 4, 4, 0]} maxBarSize={14}>
              {sharpeData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.sharpe > 0.7 ? "#10B981" : entry.sharpe > 0.4 ? "#F59E0B" : "#EF4444"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Best/Worst + Risk table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <h3 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 rotate-180" /> Top Rendimiento 1Y
          </h3>
          <div className="space-y-3">
            {best1Y.map((a) => (
              <div key={a.id} className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-white font-medium truncate max-w-[160px]">{a.nombre.split(" ").slice(0, 4).join(" ")}</p>
                  <p className="text-[10px] text-gray-500">{a.categoria}</p>
                </div>
                <span className="text-emerald-400 font-bold text-sm">+{a.rentabilidad1Y.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <h3 className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <TrendingDown className="w-4 h-4" /> Peor Rendimiento 1Y
          </h3>
          <div className="space-y-3">
            {worst1Y.map((a) => (
              <div key={a.id} className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-white font-medium truncate max-w-[160px]">{a.nombre.split(" ").slice(0, 4).join(" ")}</p>
                  <p className="text-[10px] text-gray-500">{a.categoria}</p>
                </div>
                <span className={`font-bold text-sm ${a.rentabilidad1Y < 0 ? "text-red-400" : "text-yellow-400"}`}>{a.rentabilidad1Y.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <h3 className="text-xs font-semibold text-orange-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Scale className="w-4 h-4" /> Mayor Riesgo (Volatilidad)
          </h3>
          <div className="space-y-3">
            {highestRisk.map((a) => (
              <div key={a.id} className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-white font-medium truncate max-w-[160px]">{a.nombre.split(" ").slice(0, 4).join(" ")}</p>
                  <p className="text-[10px] text-gray-500">{a.categoria}</p>
                </div>
                <span className="text-orange-400 font-bold text-sm">{a.volatilidad.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Improvement suggestions */}
      <div className="bg-gradient-to-br from-blue-500/5 to-violet-500/5 border border-blue-500/20 rounded-2xl p-6">
        <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Zap className="w-4 h-4" /> Propuestas de Mejora
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {[
            {
              n: "01",
              title: "Consolidar RF Flexible",
              body: "Tienes 4 fondos de RF Flexible con perfiles similares (PIMCO, BlackRock, Buy&Hold, BrightGate). Reducir a 2-3 fondos complementarios libera capital y simplifica el seguimiento sin perder diversificación.",
            },
            {
              n: "02",
              title: "Aumentar exposición a Emergentes",
              body: "China y Japón representan solo ~8.5% del total. Añadir un ETF diversificado de emergentes ex-China (p.ej. Vanguard EM) podría mejorar la diversificación geográfica y el potencial de retorno a largo plazo.",
            },
            {
              n: "03",
              title: "Revisar posición China",
              body: "Pictet China acumula -8.1% en 3 años con alta volatilidad (22.4%). Valorar reducir peso o cambiar a un ETF más amplio de Asia Pacífico para mantener la exposición con menos riesgo específico.",
            },
            {
              n: "04",
              title: "Añadir factor Quality/Dividend",
              body: "La cartera carece de estrategias de calidad o dividendo que aporten estabilidad en ciclos bajistas. Un fondo value/dividend europeo podría mejorar el Sharpe global.",
            },
          ].map((s) => (
            <div key={s.n} className="flex gap-3 p-4 bg-gray-900/60 rounded-xl border border-gray-800">
              <span className="text-2xl font-black text-blue-500/30 leading-none">{s.n}</span>
              <div>
                <p className="font-semibold text-white mb-1">{s.title}</p>
                <p className="text-gray-400 leading-relaxed">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
