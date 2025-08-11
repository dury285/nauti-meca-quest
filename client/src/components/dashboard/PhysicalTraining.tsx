import { useQuery } from "@tanstack/react-query";
import { PhysicalActivity } from "@shared/schema";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Settings, Medal, TrainTrack, Dumbbell, Waves } from "lucide-react";

const activityIcons = {
  running: TrainTrack,
  pushups: Dumbbell,
  swimming: Waves,
};

const activityColors = {
  running: "bg-red-100 text-red-600",
  pushups: "bg-orange-100 text-orange-600",
  swimming: "bg-blue-100 text-blue-600",
};

const progressColors = {
  running: "bg-red-500",
  pushups: "bg-orange-500", 
  swimming: "bg-emerald-500",
};

const activityLabels = {
  running: "Course à pied",
  pushups: "Pompes",
  swimming: "Natation",
};

const activityTargets = {
  running: "Objectif: 3km en -12min",
  pushups: "Objectif: 40 en série",
  swimming: "50m nage libre",
};

export function PhysicalTraining() {
  const { data: activities, isLoading } = useQuery<PhysicalActivity[]>({
    queryKey: ["/api/users", "demo-user-1", "physical-activities"],
  });

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-800">Préparation Physique</h3>
          <Settings className="text-slate-500" size={18} />
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4 mb-6 animate-pulse">
          <div className="w-32 h-4 bg-red-300 rounded mb-2"></div>
          <div className="w-48 h-3 bg-red-300 rounded"></div>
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
              </div>
              <div className="w-full h-2 bg-slate-300 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!activities || activities.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-800">Préparation Physique</h3>
          <Settings className="text-slate-500" size={18} />
        </div>
        <div className="text-center py-8">
          <p className="text-slate-500">Aucune activité physique configurée</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-800">Préparation Physique</h3>
        <Settings className="text-slate-500 cursor-pointer hover:text-slate-700" size={18} />
      </div>

      {/* Military Standards Overview */}
      <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-semibold text-red-800">Standards Militaires</h4>
          <Medal className="text-red-600" size={18} />
        </div>
        <p className="text-sm text-red-700">Progression vers les objectifs Marine Nationale</p>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = activityIcons[activity.type as keyof typeof activityIcons] || TrainTrack;
          const iconColor = activityColors[activity.type as keyof typeof activityColors] || "bg-red-100 text-red-600";
          const progressColor = progressColors[activity.type as keyof typeof progressColors] || "bg-red-500";
          const label = activityLabels[activity.type as keyof typeof activityLabels] || activity.type;
          const target = activityTargets[activity.type as keyof typeof activityTargets] || activity.target;
          
          const getTrendText = () => {
            if ((activity.progress || 0) >= 100) return "Objectif atteint!";
            if (activity.type === "running") return "-15s cette semaine";
            if (activity.type === "pushups") return "+3 cette semaine";
            return "En progression";
          };

          const getTrendColor = () => {
            if ((activity.progress || 0) >= 100) return "text-emerald-600";
            return "text-orange-600";
          };

          return (
            <div key={activity.id} className="border border-slate-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${iconColor} rounded-lg flex items-center justify-center`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800">{label}</h4>
                    <p className="text-sm text-slate-500">{target}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-800">{activity.current}</p>
                  <p className={`text-xs ${getTrendColor()}`}>{getTrendText()}</p>
                </div>
              </div>
              <ProgressBar 
                progress={activity.progress || 0} 
                className={progressColor}
              />
            </div>
          );
        })}
      </div>

      {/* Next Training Session */}
      <div className="mt-4 p-3 bg-slate-50 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-800">Prochaine séance</p>
            <p className="text-xs text-slate-500">Demain 07:30 - Circuit training</p>
          </div>
          <button className="px-3 py-1 bg-military-700 text-white text-xs rounded-lg hover:bg-military-800 transition-colors">
            Planifier
          </button>
        </div>
      </div>
    </div>
  );
}
