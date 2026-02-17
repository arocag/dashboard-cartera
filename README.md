# 📊 Cartera 2026 · Dashboard de Inversión

Dashboard profesional para el seguimiento y análisis de cartera de inversión, construido con **Next.js 14**, **Tailwind CSS** y **Recharts**.

## 🚀 Stack Tecnológico

| Tecnología | Uso |
|---|---|
| **Next.js 14** (App Router) | Framework React con SSR/SSG |
| **TypeScript** | Tipado estático |
| **Tailwind CSS** | Estilos utilitarios |
| **Recharts** | Gráficos interactivos |
| **Lucide React** | Iconografía |
| **Vercel** | Despliegue y hosting |

## ✨ Funcionalidades

### 📈 Resumen General
- KPIs principales: capital invertido, rentabilidad esperada, volatilidad y Sharpe
- Donut chart de distribución por categoría de activo
- Mapa riesgo/rentabilidad (scatter plot) con tamaño proporcional al peso
- Gráfico de rendimiento 1Y vs 3Y por categoría
- Desglose detallado por categoría con Sharpe individual

### 📋 Tabla de Activos
- Tabla completa con todos los fondos y ETFs
- Ordenación por cualquier columna
- Filtrado por nombre/ISIN y categoría
- Indicadores visuales de rentabilidad (verde/rojo)

### 🔍 Análisis Profundo
- Radar chart del perfil de cartera (diversificación, rentabilidad, eficiencia...)
- Alertas inteligentes automáticas (Sharpe, concentración, divisas...)
- Ranking Sharpe por activo con código de color
- Top rendidores y peores activos del período
- **4 propuestas de mejora concretas y accionables**

## 📁 Estructura del Proyecto

```
cartera-dashboard/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx          # Dashboard principal
├── components/
│   ├── KpiCard.tsx
│   ├── AllocationChart.tsx
│   ├── RiskReturnScatter.tsx
│   ├── PerformanceChart.tsx
│   ├── CategoryBreakdown.tsx
│   ├── AssetsTable.tsx
│   └── AnalysisPanel.tsx
├── lib/
│   └── portfolio-data.ts  # ← EDITA AQUÍ TUS ACTIVOS
└── ...config files
```

## 🛠️ Configuración Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/TU_USUARIO/cartera-dashboard.git
cd cartera-dashboard

# 2. Instalar dependencias
npm install

# 3. Arrancar en desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🌐 Despliegue en Vercel

### Opción A: Desde la CLI de Vercel (recomendado)
```bash
npm i -g vercel
vercel
```

### Opción B: Desde GitHub (más fácil)
1. Sube el proyecto a GitHub: `git push origin main`
2. Ve a [vercel.com](https://vercel.com) → **"Add New Project"**
3. Importa tu repositorio de GitHub
4. Vercel detecta Next.js automáticamente → **"Deploy"**
5. ¡Listo! Tendrás una URL pública en segundos.

## ✏️ Actualizar los Datos de la Cartera

Edita el archivo `lib/portfolio-data.ts`:

```typescript
// Añadir un nuevo activo:
{
  id: "20",
  nombre: "Nombre del Fondo",
  isin: "XX0000000000",
  categoria: "RV Global",       // Ver tipos disponibles
  subcategoria: "Descripción",
  peso: 5.0,                    // % de la cartera
  importeInicial: 7500,         // Euros
  rentabilidadEsperada: 9.0,    // % anual estimado
  volatilidad: 14.0,            // % anual (riesgo)
  sharpe: 0.55,
  beta: 0.90,
  maxDrawdown: -25.0,           // % máxima caída histórica
  rentabilidad1Y: 12.0,         // % último año
  rentabilidad3Y: 7.0,          // % últimos 3 años
  divisa: "EUR",
  coberturaDivisa: false,
}
```

## 🔮 Próximas Mejoras (Roadmap)

- [ ] Integración con API de precios en tiempo real (Financial Modeling Prep / Yahoo Finance)
- [ ] Autenticación con NextAuth.js para múltiples carteras
- [ ] Base de datos con Supabase / Prisma para histórico de operaciones
- [ ] Exportar informes en PDF
- [ ] Simulador Monte Carlo de escenarios
- [ ] Alertas por email cuando un activo supera umbrales

## 📄 Licencia

MIT

---

> ⚠️ Este dashboard es una herramienta de seguimiento personal. Los datos mostrados no constituyen asesoramiento financiero.
