"use client";

import { useState } from "react";
import { assets, getPortfolioMetrics, getByCategory, CATEGORY_COLORS } from "@/lib/portfolio-data";
import { KpiCard } from "@/components/KpiCard";
import { AllocationChart } from "@/components/AllocationChart";
import { RiskReturnScatter } from "@/components/RiskReturnScatter";
import { AssetsTable } from "@/components/AssetsTable";
import { CategoryBreakdown } from "@/components/CategoryBreakdown";
import { AnalysisPanel } from "@/components/AnalysisPanel";
import { PerformanceChart } from "@/components/PerformanceChart";
import {
  TrendingUp,
  Shield,
  BarChart2,
  PieChart,
  Table2,
  Lightbulb,
  Wallet,
  Activity,
} from "lucide-react";

const TAB_ICONS = {
  resumen: BarChart2,
  activos: Table2,
  analisis: Lightbulb,
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"resumen" | "activos" | "analisis">("resumen");
  const metrics = getPortfolioMetrics();
  const byCategory = getByCategory();

  const tabs = [
    { id: "resumen", label: "Resumen General", icon: BarChart2 },
    { id: "activos", label: "Activos", icon: Table2 },
    { id: "analisis", label: "Análisis Profundo", icon: Lightbulb },
  ] as const;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-none">Cartera 2026</h1>
              <p className="text-xs text-gray-400 mt-0.5">Portfolio Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Activity className="w-3.5 h-3.5 text-green-400 animate-pulse" />
            <span>Actualizado: {new Date().toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" })}</span>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-6 py-8">
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <KpiCard
            title="Capital Invertido"
            value={`€${metrics.totalInvertido.toLocaleString("es-ES")}`}
            subtitle={`${metrics.numActivos} activos en cartera`}
            icon={<Wallet className="w-5 h-5" />}
            color="blue"
          />
          <KpiCard
            title="Rentabilidad Esperada"
            value={`${metrics.rentabilidadEsperada.toFixed(2)}%`}
            subtitle={`Último año: ${metrics.rentabilidad1Y.toFixed(2)}%`}
            icon={<TrendingUp className="w-5 h-5" />}
            color="green"
            trend={metrics.rentabilidad1Y}
          />
          <KpiCard
            title="Volatilidad Cartera"
            value={`${metrics.volatilidadCartera.toFixed(2)}%`}
            subtitle="Riesgo anualizado estimado"
            icon={<Activity className="w-5 h-5" />}
            color="orange"
          />
          <KpiCard
            title="Ratio Sharpe"
            value={metrics.sharpeCartera.toFixed(2)}
            subtitle="Rentabilidad ajustada al riesgo"
            icon={<Shield className="w-5 h-5" />}
            color={metrics.sharpeCartera > 0.5 ? "green" : "red"}
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-gray-900 p-1 rounded-xl w-fit">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/20"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        {activeTab === "resumen" && (
          <div className="space-y-6">
            {/* Row 1: Allocation + Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">
                  Distribución por Categoría
                </h2>
                <AllocationChart byCategory={byCategory} />
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">
                  Rentabilidad vs Riesgo (1Y vs 3Y)
                </h2>
                <PerformanceChart assets={assets} />
              </div>
            </div>

            {/* Row 2: Risk/Return scatter + Category breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">
                  Mapa Riesgo / Rentabilidad por Activo
                </h2>
                <RiskReturnScatter assets={assets} />
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">
                  Desglose por Categoría
                </h2>
                <CategoryBreakdown byCategory={byCategory} />
              </div>
            </div>
          </div>
        )}

        {activeTab === "activos" && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">
              Todos los Activos · {assets.length} fondos
            </h2>
            <AssetsTable assets={assets} />
          </div>
        )}

        {activeTab === "analisis" && (
          <AnalysisPanel assets={assets} metrics={metrics} byCategory={byCategory} />
        )}
      </main>

      <footer className="border-t border-gray-800 mt-16 py-6 text-center text-xs text-gray-600">
        Cartera 2026 Dashboard · Datos con fines informativos, no constituyen asesoramiento financiero.
      </footer>
    </div>
  );
}
