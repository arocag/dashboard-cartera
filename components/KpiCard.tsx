import { TrendingUp, TrendingDown } from "lucide-react";
import { ReactNode } from "react";

interface KpiCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: ReactNode;
  color: "blue" | "green" | "orange" | "red" | "violet";
  trend?: number;
}

const colorMap = {
  blue: {
    bg: "from-blue-500/10 to-blue-600/5",
    icon: "bg-blue-500/20 text-blue-400",
    border: "border-blue-500/20",
    text: "text-blue-400",
  },
  green: {
    bg: "from-emerald-500/10 to-emerald-600/5",
    icon: "bg-emerald-500/20 text-emerald-400",
    border: "border-emerald-500/20",
    text: "text-emerald-400",
  },
  orange: {
    bg: "from-orange-500/10 to-orange-600/5",
    icon: "bg-orange-500/20 text-orange-400",
    border: "border-orange-500/20",
    text: "text-orange-400",
  },
  red: {
    bg: "from-red-500/10 to-red-600/5",
    icon: "bg-red-500/20 text-red-400",
    border: "border-red-500/20",
    text: "text-red-400",
  },
  violet: {
    bg: "from-violet-500/10 to-violet-600/5",
    icon: "bg-violet-500/20 text-violet-400",
    border: "border-violet-500/20",
    text: "text-violet-400",
  },
};

export function KpiCard({ title, value, subtitle, icon, color, trend }: KpiCardProps) {
  const c = colorMap[color];
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${c.bg} border ${c.border} rounded-2xl p-5`}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{title}</p>
        <div className={`w-9 h-9 rounded-xl ${c.icon} flex items-center justify-center flex-shrink-0`}>
          {icon}
        </div>
      </div>
      <p className="text-3xl font-bold text-white mb-1">{value}</p>
      <div className="flex items-center gap-1.5">
        {trend !== undefined && (
          trend >= 0
            ? <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            : <TrendingDown className="w-3.5 h-3.5 text-red-400" />
        )}
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
    </div>
  );
}
