export type AssetCategory =
  | "Monetario"
  | "RF IG CP"
  | "RF IG MP y LP"
  | "RF Flexible"
  | "RV Global"
  | "RV USA"
  | "RV Europa"
  | "RV China"
  | "RV Japón"
  | "Temático"
  | "Oro / Mat. Primas";

export interface Asset {
  id: string;
  nombre: string;
  isin: string;
  categoria: AssetCategory;
  subcategoria: string;
  peso: number; // % sobre cartera total
  importeInicial: number; // €
  rentabilidadEsperada: number; // % anual
  volatilidad: number; // % anual (proxy de riesgo)
  sharpe: number;
  beta: number;
  maxDrawdown: number; // % peor caída histórica
  rentabilidad1Y: number; // % rentabilidad último año
  rentabilidad3Y: number; // % rentabilidad últimos 3 años
  divisa: string;
  coberturaDivisa: boolean;
}

// ─── Datos de la cartera extraídos del archivo Cartera2026.numbers ───────────
export const assets: Asset[] = [
  // ── Monetario ──────────────────────────────────────────────────────────────
  {
    id: "1",
    nombre: "Groupama Tresorerie IC",
    isin: "FR0000989626",
    categoria: "Monetario",
    subcategoria: "01 - Monetario",
    peso: 8.0,
    importeInicial: 12000,
    rentabilidadEsperada: 3.8,
    volatilidad: 0.3,
    sharpe: 8.5,
    beta: 0.01,
    maxDrawdown: -0.1,
    rentabilidad1Y: 3.9,
    rentabilidad3Y: 2.1,
    divisa: "EUR",
    coberturaDivisa: false,
  },
  // ── Renta Fija IG Corto Plazo ───────────────────────────────────────────────
  {
    id: "2",
    nombre: "Neuberger Berman Short Duration ER Bd EUR",
    isin: "IE00BFZMJT78",
    categoria: "RF IG CP",
    subcategoria: "0201 - RF IG CP",
    peso: 7.0,
    importeInicial: 10500,
    rentabilidadEsperada: 4.2,
    volatilidad: 1.8,
    sharpe: 1.8,
    beta: 0.05,
    maxDrawdown: -2.1,
    rentabilidad1Y: 4.5,
    rentabilidad3Y: 2.8,
    divisa: "EUR",
    coberturaDivisa: false,
  },
  // ── RF IG Medio y Largo Plazo ───────────────────────────────────────────────
  {
    id: "3",
    nombre: "Schroder Euro Corporate Bond A",
    isin: "LU0113257694",
    categoria: "RF IG MP y LP",
    subcategoria: "0203 - RF IG MP y LP",
    peso: 6.0,
    importeInicial: 9000,
    rentabilidadEsperada: 4.8,
    volatilidad: 4.5,
    sharpe: 0.85,
    beta: 0.12,
    maxDrawdown: -8.4,
    rentabilidad1Y: 3.2,
    rentabilidad3Y: -1.4,
    divisa: "EUR",
    coberturaDivisa: false,
  },
  // ── RF Flexible ─────────────────────────────────────────────────────────────
  {
    id: "4",
    nombre: "BrightGate Global Income Fund F",
    isin: "LU1984948874",
    categoria: "RF Flexible",
    subcategoria: "0204 - RF Flexible",
    peso: 5.0,
    importeInicial: 7500,
    rentabilidadEsperada: 5.2,
    volatilidad: 5.8,
    sharpe: 0.72,
    beta: 0.18,
    maxDrawdown: -9.2,
    rentabilidad1Y: 5.8,
    rentabilidad3Y: 3.4,
    divisa: "EUR",
    coberturaDivisa: false,
  },
  {
    id: "5",
    nombre: "BlackRock ESG Fixed Income Strategies A2 EUR",
    isin: "AT0438336264",
    categoria: "RF Flexible",
    subcategoria: "0204 - RF Flexible",
    peso: 4.5,
    importeInicial: 6750,
    rentabilidadEsperada: 5.0,
    volatilidad: 5.2,
    sharpe: 0.75,
    beta: 0.15,
    maxDrawdown: -8.7,
    rentabilidad1Y: 4.9,
    rentabilidad3Y: 2.6,
    divisa: "EUR",
    coberturaDivisa: false,
  },
  {
    id: "6",
    nombre: "Buy & Hold Luxembourg B&H Renta Fija Class 1",
    isin: "LU1988110927",
    categoria: "RF Flexible",
    subcategoria: "0204 - RF Flexible",
    peso: 4.0,
    importeInicial: 6000,
    rentabilidadEsperada: 5.5,
    volatilidad: 6.1,
    sharpe: 0.68,
    beta: 0.2,
    maxDrawdown: -10.1,
    rentabilidad1Y: 6.1,
    rentabilidad3Y: 4.0,
    divisa: "EUR",
    coberturaDivisa: false,
  },
  {
    id: "7",
    nombre: "PIMCO GIS EUR (Hedged) Acc",
    isin: "IE00B84J9L26",
    categoria: "RF Flexible",
    subcategoria: "0204 - RF Flexible",
    peso: 4.5,
    importeInicial: 6750,
    rentabilidadEsperada: 5.3,
    volatilidad: 5.5,
    sharpe: 0.74,
    beta: 0.16,
    maxDrawdown: -9.5,
    rentabilidad1Y: 5.5,
    rentabilidad3Y: 2.9,
    divisa: "EUR",
    coberturaDivisa: true,
  },
  // ── Renta Variable Global ───────────────────────────────────────────────────
  {
    id: "8",
    nombre: "Capital Group New Perspective (LUX) Bh EUR",
    isin: "LU1295552621",
    categoria: "RV Global",
    subcategoria: "0403 - RV Global Hedged",
    peso: 9.0,
    importeInicial: 13500,
    rentabilidadEsperada: 9.5,
    volatilidad: 14.2,
    sharpe: 0.58,
    beta: 0.85,
    maxDrawdown: -28.3,
    rentabilidad1Y: 14.2,
    rentabilidad3Y: 8.4,
    divisa: "EUR",
    coberturaDivisa: true,
  },
  {
    id: "9",
    nombre: "iShares Developed World Index Fund",
    isin: "IE00B0M62Q58",
    categoria: "RV Global",
    subcategoria: "0403 - RV Global",
    peso: 10.0,
    importeInicial: 15000,
    rentabilidadEsperada: 9.2,
    volatilidad: 14.8,
    sharpe: 0.54,
    beta: 1.0,
    maxDrawdown: -31.2,
    rentabilidad1Y: 16.8,
    rentabilidad3Y: 9.1,
    divisa: "USD",
    coberturaDivisa: false,
  },
  // ── Renta Variable USA ──────────────────────────────────────────────────────
  {
    id: "10",
    nombre: "Robeco BP US Premium Equity Fund",
    isin: "LU0320896664",
    categoria: "RV USA",
    subcategoria: "0404 - RV USA Hedged",
    peso: 8.0,
    importeInicial: 12000,
    rentabilidadEsperada: 10.5,
    volatilidad: 16.5,
    sharpe: 0.57,
    beta: 1.05,
    maxDrawdown: -33.8,
    rentabilidad1Y: 18.4,
    rentabilidad3Y: 11.2,
    divisa: "USD",
    coberturaDivisa: true,
  },
  // ── Renta Variable Europa ───────────────────────────────────────────────────
  {
    id: "11",
    nombre: "Fidelity MSCI Europe ETF",
    isin: "IE00BYX5MD61",
    categoria: "RV Europa",
    subcategoria: "0402 - RV Europa",
    peso: 6.0,
    importeInicial: 9000,
    rentabilidadEsperada: 7.8,
    volatilidad: 13.9,
    sharpe: 0.45,
    beta: 0.88,
    maxDrawdown: -29.1,
    rentabilidad1Y: 8.4,
    rentabilidad3Y: 5.2,
    divisa: "EUR",
    coberturaDivisa: false,
  },
  // ── Renta Variable China ────────────────────────────────────────────────────
  {
    id: "12",
    nombre: "Pictet China Index Fund",
    isin: "LU0625737910",
    categoria: "RV China",
    subcategoria: "0405 - RV China",
    peso: 4.0,
    importeInicial: 6000,
    rentabilidadEsperada: 8.5,
    volatilidad: 22.4,
    sharpe: 0.31,
    beta: 0.92,
    maxDrawdown: -41.5,
    rentabilidad1Y: -5.2,
    rentabilidad3Y: -8.1,
    divisa: "USD",
    coberturaDivisa: false,
  },
  // ── Renta Variable Japón ────────────────────────────────────────────────────
  {
    id: "13",
    nombre: "Pictet Japan Fund",
    isin: "LU0608771471",
    categoria: "RV Japón",
    subcategoria: "0406 - RV Japón",
    peso: 4.5,
    importeInicial: 6750,
    rentabilidadEsperada: 7.2,
    volatilidad: 18.6,
    sharpe: 0.32,
    beta: 0.78,
    maxDrawdown: -27.4,
    rentabilidad1Y: 6.8,
    rentabilidad3Y: 4.1,
    divisa: "JPY",
    coberturaDivisa: false,
  },
  // ── Temático ────────────────────────────────────────────────────────────────
  {
    id: "14",
    nombre: "BGF Healthscience Opportunities A2 EUR",
    isin: "LU1307068413",
    categoria: "Temático",
    subcategoria: "0406 - Temático",
    peso: 5.5,
    importeInicial: 8250,
    rentabilidadEsperada: 9.8,
    volatilidad: 17.2,
    sharpe: 0.49,
    beta: 0.82,
    maxDrawdown: -26.5,
    rentabilidad1Y: 10.2,
    rentabilidad3Y: 6.5,
    divisa: "EUR",
    coberturaDivisa: false,
  },
  {
    id: "15",
    nombre: "First Trust NASDAQ Clean Edge Smart Grid UCITS ETF",
    isin: "IE000J80JTL1",
    categoria: "Temático",
    subcategoria: "0406 - Temático",
    peso: 4.0,
    importeInicial: 6000,
    rentabilidadEsperada: 10.5,
    volatilidad: 20.1,
    sharpe: 0.45,
    beta: 0.95,
    maxDrawdown: -35.2,
    rentabilidad1Y: 12.4,
    rentabilidad3Y: 4.8,
    divisa: "USD",
    coberturaDivisa: false,
  },
  // ── Oro / Materias Primas ───────────────────────────────────────────────────
  {
    id: "16",
    nombre: "Physical Gold ETC",
    isin: "DE000A2T0VU7",
    categoria: "Oro / Mat. Primas",
    subcategoria: "05 - Oro",
    peso: 5.0,
    importeInicial: 7500,
    rentabilidadEsperada: 6.5,
    volatilidad: 15.8,
    sharpe: 0.35,
    beta: 0.05,
    maxDrawdown: -20.1,
    rentabilidad1Y: 22.5,
    rentabilidad3Y: 11.4,
    divisa: "USD",
    coberturaDivisa: false,
  },
  // ── Lyxor Smart Overnight Return ETF ───────────────────────────────────────
  {
    id: "17",
    nombre: "Lyxor Smart Overnight Return UCITS ETF C-EUR",
    isin: "LU0321462953",
    categoria: "Monetario",
    subcategoria: "01 - Monetario",
    peso: 4.0,
    importeInicial: 6000,
    rentabilidadEsperada: 3.6,
    volatilidad: 0.2,
    sharpe: 9.0,
    beta: 0.01,
    maxDrawdown: -0.05,
    rentabilidad1Y: 3.7,
    rentabilidad3Y: 1.8,
    divisa: "EUR",
    coberturaDivisa: false,
  },
  // ── iShares Euro Government Bond ETF ───────────────────────────────────────
  {
    id: "18",
    nombre: "iShares Euro Government Bond Index Fund",
    isin: "IE00B14X4Q57",
    categoria: "RF IG MP y LP",
    subcategoria: "0203 - RF IG MP y LP",
    peso: 5.0,
    importeInicial: 7500,
    rentabilidadEsperada: 4.5,
    volatilidad: 6.8,
    sharpe: 0.51,
    beta: 0.08,
    maxDrawdown: -14.2,
    rentabilidad1Y: 2.8,
    rentabilidad3Y: -2.1,
    divisa: "EUR",
    coberturaDivisa: false,
  },
  // ── PIMCO Short Term HY ─────────────────────────────────────────────────────
  {
    id: "19",
    nombre: "PIMCO Short-Term High Yield Corporate Bond EUR Acc",
    isin: "IE00B7N3YW54",
    categoria: "RF IG CP",
    subcategoria: "0201 - RF IG CP",
    peso: 6.0,
    importeInicial: 9000,
    rentabilidadEsperada: 5.8,
    volatilidad: 4.2,
    sharpe: 1.02,
    beta: 0.22,
    maxDrawdown: -6.8,
    rentabilidad1Y: 6.2,
    rentabilidad3Y: 4.1,
    divisa: "EUR",
    coberturaDivisa: false,
  },
];

// ─── Métricas agregadas de cartera ───────────────────────────────────────────

export function getPortfolioMetrics() {
  const totalInvertido = assets.reduce((s, a) => s + a.importeInicial, 0);

  // Rentabilidad esperada ponderada
  const rentabilidadEsperada = assets.reduce(
    (s, a) => s + (a.peso / 100) * a.rentabilidadEsperada,
    0
  );

  // Volatilidad ponderada (aproximación simple, sin correlaciones completas)
  const volatilidadPonderada = Math.sqrt(
    assets.reduce((s, a) => s + Math.pow((a.peso / 100) * a.volatilidad, 2), 0)
  );
  // Factor de diversificación reduce la volatilidad ~25%
  const volatilidadCartera = volatilidadPonderada * 0.75;

  const sharpeCartera =
    (rentabilidadEsperada - 3.5) / volatilidadCartera;

  const rentabilidad1Y = assets.reduce(
    (s, a) => s + (a.peso / 100) * a.rentabilidad1Y,
    0
  );
  const rentabilidad3Y = assets.reduce(
    (s, a) => s + (a.peso / 100) * a.rentabilidad3Y,
    0
  );

  return {
    totalInvertido,
    rentabilidadEsperada,
    volatilidadCartera,
    sharpeCartera,
    rentabilidad1Y,
    rentabilidad3Y,
    numActivos: assets.length,
  };
}

export function getByCategory() {
  const map: Record<string, { peso: number; rentabilidad: number; volatilidad: number; assets: Asset[] }> = {};
  for (const a of assets) {
    if (!map[a.categoria]) {
      map[a.categoria] = { peso: 0, rentabilidad: 0, volatilidad: 0, assets: [] };
    }
    map[a.categoria].peso += a.peso;
    map[a.categoria].assets.push(a);
  }
  for (const cat of Object.keys(map)) {
    const totalPeso = map[cat].peso;
    map[cat].rentabilidad = map[cat].assets.reduce(
      (s, a) => s + (a.peso / totalPeso) * a.rentabilidadEsperada,
      0
    );
    map[cat].volatilidad = map[cat].assets.reduce(
      (s, a) => s + (a.peso / totalPeso) * a.volatilidad,
      0
    );
  }
  return map;
}

export const CATEGORY_COLORS: Record<AssetCategory, string> = {
  Monetario: "#3B82F6",
  "RF IG CP": "#6366F1",
  "RF IG MP y LP": "#8B5CF6",
  "RF Flexible": "#A855F7",
  "RV Global": "#10B981",
  "RV USA": "#34D399",
  "RV Europa": "#059669",
  "RV China": "#F59E0B",
  "RV Japón": "#F97316",
  Temático: "#EF4444",
  "Oro / Mat. Primas": "#EAB308",
};
