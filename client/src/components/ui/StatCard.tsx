import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  icon: ReactNode;
  iconBg: string;
}

export function StatCard({ title, value, trend, icon, iconBg }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-600 text-sm">{title}</p>
          <p className="text-2xl font-bold text-slate-800">{value}</p>
          {trend && (
            <p className={`text-xs flex items-center mt-1 ${
              trend.isPositive ? 'text-emerald-600' : 'text-red-600'
            }`}>
              <i className={`fas ${trend.isPositive ? 'fa-arrow-up' : 'fa-arrow-down'} mr-1`}></i>
              {trend.value}
            </p>
          )}
        </div>
        <div className={`w-12 h-12 ${iconBg} rounded-lg flex items-center justify-center`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
