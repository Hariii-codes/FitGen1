import { Video as LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  subtext?: string;
  trend?: 'up' | 'down';
  darkMode: boolean;
  color?: 'emerald' | 'blue' | 'orange' | 'pink';
}

export default function StatCard({
  icon: Icon,
  label,
  value,
  subtext,
  trend,
  darkMode,
  color = 'emerald'
}: StatCardProps) {
  const colorClasses = {
    emerald: darkMode ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-500/10 text-emerald-600',
    blue: darkMode ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-500/10 text-blue-600',
    orange: darkMode ? 'bg-orange-500/20 text-orange-400' : 'bg-orange-500/10 text-orange-600',
    pink: darkMode ? 'bg-pink-500/20 text-pink-400' : 'bg-pink-500/10 text-pink-600'
  };

  return (
    <div className={`rounded-xl p-6 transition-all hover:scale-105 ${
      darkMode
        ? 'bg-slate-800/50 border border-slate-700'
        : 'bg-white border border-slate-200'
    }`}>
      <div className="flex items-start justify-between">
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <span className={`text-xs font-medium ${
            trend === 'up' ? 'text-emerald-500' : 'text-red-500'
          }`}>
            {trend === 'up' ? '↑' : '↓'}
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          {label}
        </p>
        <p className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {value}
        </p>
        {subtext && (
          <p className={`text-xs mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
}
