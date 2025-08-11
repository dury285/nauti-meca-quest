import { useQuery } from "@tanstack/react-query";
import { UserStats } from "@shared/schema";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { WelcomeSection } from "@/components/dashboard/WelcomeSection";
import { StudyModules } from "@/components/dashboard/StudyModules";
import { PhysicalTraining } from "@/components/dashboard/PhysicalTraining";
import { RecentAchievements } from "@/components/dashboard/RecentAchievements";
import { TodaySchedule } from "@/components/dashboard/TodaySchedule";
import { StatCard } from "@/components/ui/StatCard";
import { Clock, Flame, Trophy } from "lucide-react";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<UserStats>({
    queryKey: ["/api/users", "demo-user-1", "stats"],
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <Sidebar />
          
          <div className="lg:col-span-3">
            <WelcomeSection />

            {/* Quick Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {statsLoading ? (
                <>
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 animate-pulse">
                      <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <div className="w-24 h-4 bg-slate-300 rounded"></div>
                          <div className="w-16 h-8 bg-slate-300 rounded"></div>
                          <div className="w-20 h-3 bg-slate-300 rounded"></div>
                        </div>
                        <div className="w-12 h-12 bg-slate-300 rounded-lg"></div>
                      </div>
                    </div>
                  ))}
                </>
              ) : stats ? (
                <>
                  <StatCard
                    title="Sessions cette semaine"
                    value={stats.weekSessions || 0}
                    trend={{ value: "+3 vs semaine dernière", isPositive: true }}
                    icon={<Clock className="text-emerald-600" size={20} />}
                    iconBg="bg-emerald-100"
                  />
                  
                  <StatCard
                    title="Streak d'étude"
                    value={`${stats.studyStreak || 0} jours`}
                    trend={{ value: "Record personnel", isPositive: true }}
                    icon={<Flame className="text-amber-600" size={20} />}
                    iconBg="bg-amber-100"
                  />
                  
                  <StatCard
                    title="Badges obtenus"
                    value={stats.totalBadges || 0}
                    trend={{ value: "2 cette semaine", isPositive: true }}
                    icon={<Trophy className="text-purple-600" size={20} />}
                    iconBg="bg-purple-100"
                  />
                </>
              ) : (
                <div className="col-span-3 text-center py-8">
                  <p className="text-slate-500">Impossible de charger les statistiques</p>
                </div>
              )}
            </div>

            {/* Main Dashboard Widgets */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <StudyModules />
              <PhysicalTraining />
            </div>

            <RecentAchievements />
            <TodaySchedule />
          </div>
        </div>
      </div>
    </div>
  );
}
