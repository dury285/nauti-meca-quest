import { useQuery } from "@tanstack/react-query";
import { StudyModule } from "@shared/schema";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Settings, Cog, Microchip, Ship } from "lucide-react";

const moduleIcons = {
  mecatronics: Cog,
  electronics: Microchip,
  naval: Ship,
};

const moduleColors = {
  mecatronics: "bg-blue-100 text-blue-600",
  electronics: "bg-yellow-100 text-yellow-600", 
  naval: "bg-navy-100 text-navy-600",
};

const progressColors = {
  mecatronics: "bg-blue-500",
  electronics: "bg-yellow-500",
  naval: "bg-navy-500",
};

export function StudyModules() {
  const { data: modules, isLoading } = useQuery<StudyModule[]>({
    queryKey: ["/api/users", "demo-user-1", "study-modules"],
  });

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-800">Modules d'Étude</h3>
          <Settings className="text-slate-500" size={18} />
        </div>
        
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="border border-slate-200 rounded-lg p-4 animate-pulse">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-slate-300 rounded-lg"></div>
                  <div className="space-y-1">
                    <div className="w-24 h-4 bg-slate-300 rounded"></div>
                    <div className="w-32 h-3 bg-slate-300 rounded"></div>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <div className="w-8 h-4 bg-slate-300 rounded"></div>
                  <div className="w-12 h-3 bg-slate-300 rounded"></div>
                </div>
              </div>
              <div className="w-full h-2 bg-slate-300 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!modules || modules.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-800">Modules d'Étude</h3>
          <Settings className="text-slate-500" size={18} />
        </div>
        <div className="text-center py-8">
          <p className="text-slate-500">Aucun module d'étude disponible</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-800">Modules d'Étude</h3>
        <Settings className="text-slate-500 cursor-pointer hover:text-slate-700" size={18} />
      </div>
      
      <div className="space-y-4">
        {modules.map((module) => {
          const Icon = moduleIcons[module.category as keyof typeof moduleIcons] || Cog;
          const iconColor = moduleColors[module.category as keyof typeof moduleColors] || "bg-blue-100 text-blue-600";
          const progressColor = progressColors[module.category as keyof typeof progressColors] || "bg-blue-500";
          const progressPercent = ((module.completedChapters || 0) / (module.totalChapters || 1)) * 100;
          
          return (
            <div key={module.id} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${iconColor} rounded-lg flex items-center justify-center`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800">{module.name}</h4>
                    <p className="text-sm text-slate-500">{module.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-800">{Math.round(progressPercent)}%</p>
                  <p className="text-xs text-emerald-600">+{module.xpReward} XP</p>
                </div>
              </div>
              <ProgressBar 
                progress={progressPercent} 
                className={progressColor}
              />
              <div className="flex items-center justify-between mt-2 text-xs text-slate-500">
                <span>{module.completedChapters || 0}/{module.totalChapters || 0} chapitres</span>
                <span>
                  {module.lastStudied 
                    ? `Dernière session: ${new Date(module.lastStudied).toLocaleDateString()}`
                    : "Pas encore commencé"
                  }
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
