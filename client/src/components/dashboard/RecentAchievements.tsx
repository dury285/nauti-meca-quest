import { useQuery } from "@tanstack/react-query";
import { Achievement } from "@shared/schema";
import { Star, Flame, Dumbbell, Ship } from "lucide-react";

const achievementIcons = {
  star: Star,
  fire: Flame,
  dumbbell: Dumbbell,
  ship: Ship,
};

const achievementColors = {
  academic: "from-yellow-50 to-yellow-100 border-yellow-200 bg-yellow-500",
  streak: "from-emerald-50 to-emerald-100 border-emerald-200 bg-emerald-500",
  physical: "from-red-50 to-red-100 border-red-200 bg-red-500",
  naval: "from-blue-50 to-blue-100 border-blue-200 bg-blue-500",
};

const achievementTextColors = {
  academic: "text-yellow-700",
  streak: "text-emerald-700", 
  physical: "text-red-700",
  naval: "text-blue-700",
};

export function RecentAchievements() {
  const { data: achievements, isLoading } = useQuery<Achievement[]>({
    queryKey: ["/api/users", "demo-user-1", "achievements"],
  });

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mt-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-800">Achievements Récents</h3>
          <div className="w-16 h-4 bg-slate-300 rounded animate-pulse"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="border border-slate-200 rounded-lg p-4 text-center animate-pulse">
              <div className="w-12 h-12 bg-slate-300 rounded-full mx-auto mb-3"></div>
              <div className="w-20 h-4 bg-slate-300 rounded mx-auto mb-2"></div>
              <div className="w-16 h-3 bg-slate-300 rounded mx-auto mb-2"></div>
              <div className="w-12 h-3 bg-slate-300 rounded mx-auto"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!achievements || achievements.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mt-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-800">Achievements Récents</h3>
        </div>
        <div className="text-center py-8">
          <p className="text-slate-500">Aucun achievement débloqué</p>
        </div>
      </div>
    );
  }

  // Show only the 4 most recent achievements
  const recentAchievements = achievements
    .sort((a, b) => new Date(b.earnedAt || 0).getTime() - new Date(a.earnedAt || 0).getTime())
    .slice(0, 4);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mt-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-800">Achievements Récents</h3>
        <a href="/achievements" className="text-sm text-navy-600 hover:text-navy-700">
          Voir tous
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {recentAchievements.map((achievement) => {
          const Icon = achievementIcons[achievement.icon as keyof typeof achievementIcons] || Star;
          const colors = achievementColors[achievement.category as keyof typeof achievementColors] || achievementColors.academic;
          const textColor = achievementTextColors[achievement.category as keyof typeof achievementTextColors] || achievementTextColors.academic;
          
          const [gradientColors, borderColor, bgColor] = colors.split(' ');

          return (
            <div key={achievement.id} className={`bg-gradient-to-br ${gradientColors} border ${borderColor} rounded-lg p-4 text-center`}>
              <div className={`w-12 h-12 ${bgColor} rounded-full flex items-center justify-center mx-auto mb-3`}>
                <Icon className="text-white" size={20} />
              </div>
              <h4 className="font-semibold text-slate-800 text-sm">{achievement.title}</h4>
              <p className="text-xs text-slate-600 mt-1">{achievement.description}</p>
              <p className={`text-xs ${textColor} mt-2 font-medium`}>+{achievement.xpReward} XP</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
