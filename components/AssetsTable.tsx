"use client";

import { useState, useMemo } from "react";
import { Asset, CATEGORY_COLORS } from "@/lib/portfolio-data";
import { ArrowUpDown, ArrowUp, ArrowDown, Search } from "lucide-react";

interface Props {
  assets: Asset[];
}

type SortKey = keyof Asset;

function SortIcon({ field, sort }: { field: string; sort: { key: string; dir: "asc" | "desc" } }) {
  if (sort.key !== field) return <ArrowUpDown className="w-3 h-3 text-gray-600" />;
  return sort.dir === "asc"
    ? <ArrowUp className="w-3 h-3 text-blue-400" />
    : <ArrowDown className="w-3 h-3 text-blue-400" />;
}

const COLS = [
  { key: "nombre", label: "Fondo", align: "left" },
  { key: "categoria", label: "Categoría", align: "left" },
  { key: "peso", label: "Peso", align: "right" },
  { key: "importeInicial", label: "Importe €", align: "right" },
  { key: "rentabilidadEsperada", label: "R. Esp. %", align: "right" },
  { key: "rentabilidad1Y", label: "1 Año %", align: "right" },
  { key: "rentabilidad3Y", label: "3 Años %", align: "right" },
  { key: "volatilidad", label: "Volatil. %", align: "right" },
  { key: "sharpe", label: "Sharpe", align: "right" },
  { key: "maxDrawdown", label: "Max DD %", align: "right" },
];

export function AssetsTable({ assets }: Props) {
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" }>({ key: "peso", dir: "desc" });
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("Todas");

  const cats = useMemo(() => ["Todas", ...Array.from(new Set(assets.map((a) => a.categoria)))], [assets]);

  const handleSort = (key: string) => {
    setSort((s) => s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "desc" });
  };

  const filtered = useMemo(() => {
    let list = [...assets];
    if (search) list = list.filter((a) => a.nombre.toLowerCase().includes(search.toLowerCase()) || a.isin.includes(search));
    if (filterCat !== "Todas") list = list.filter((a) => a.categoria === filterCat);
    list.sort((a, b) => {
      const av = a[sort.key as keyof Asset] as number;
      const bv = b[sort.key as keyof Asset] as number;
      return sort.dir === "asc" ? av - bv : bv - av;
    });
    return list;
  }, [assets, sort, search, filterCat]);

  const fmt = (v: number, isEur?: boolean, isSigned?: boolean) => {
    const prefix = isSigned && v > 0 ? "+" : "";
    if (isEur) return `€${v.toLocaleString("es-ES")}`;
    return `${prefix}${v.toFixed(2)}`;
  };

  const colorVal = (v: number) =>
    v > 0 ? "text-emerald-400" : v < 0 ? "text-red-400" : "text-gray-400";

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar fondo o ISIN..."
            className="bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-4 py-2 text-xs text-white placeholder-gray-500 outline-none focus:border-blue-500 w-56"
          />
        </div>
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-blue-500"
        >
          {cats.map((c) => <option key={c}>{c}</option>)}
        </select>
        <span className="text-xs text-gray-500 self-center">{filtered.length} activos</span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-800">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-800/60 border-b border-gray-700">
              {COLS.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className={`px-3 py-3 font-semibold text-gray-400 uppercase tracking-wider cursor-pointer hover:text-white select-none whitespace-nowrap ${col.align === "right" ? "text-right" : "text-left"}`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {col.label}
                    <SortIcon field={col.key} sort={sort} />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((a, i) => {
              const color = CATEGORY_COLORS[a.categoria] || "#6B7280";
              return (
                <tr
                  key={a.id}
                  className={`border-b border-gray-800/60 hover:bg-gray-800/40 transition-colors ${i % 2 === 0 ? "" : "bg-gray-900/30"}`}
                >
                  <td className="px-3 py-3 max-w-[220px]">
                    <p className="text-white font-medium truncate">{a.nombre}</p>
                    <p className="text-gray-500 mt-0.5">{a.isin}</p>
                  </td>
                  <td className="px-3 py-3">
                    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-medium" style={{ background: `${color}20`, color }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                      {a.categoria}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-12 bg-gray-800 rounded-full h-1">
                        <div className="h-1 rounded-full bg-blue-500" style={{ width: `${(a.peso / 12) * 100}%` }} />
                      </div>
                      <span className="text-white font-bold">{a.peso.toFixed(1)}%</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right text-gray-300">{fmt(a.importeInicial, true)}</td>
                  <td className={`px-3 py-3 text-right font-bold ${colorVal(a.rentabilidadEsperada)}`}>{fmt(a.rentabilidadEsperada, false, true)}%</td>
                  <td className={`px-3 py-3 text-right font-bold ${colorVal(a.rentabilidad1Y)}`}>{fmt(a.rentabilidad1Y, false, true)}%</td>
                  <td className={`px-3 py-3 text-right font-bold ${colorVal(a.rentabilidad3Y)}`}>{fmt(a.rentabilidad3Y, false, true)}%</td>
                  <td className="px-3 py-3 text-right text-orange-400 font-semibold">{a.volatilidad.toFixed(1)}%</td>
                  <td className={`px-3 py-3 text-right font-bold ${a.sharpe > 0.5 ? "text-emerald-400" : a.sharpe > 0 ? "text-yellow-400" : "text-red-400"}`}>{a.sharpe.toFixed(2)}</td>
                  <td className="px-3 py-3 text-right text-red-400 font-semibold">{a.maxDrawdown.toFixed(1)}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
