import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { UserStats } from "@shared/schema";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { 
  LayoutDashboard, 
  Book, 
  Dumbbell, 
  Calendar, 
  Trophy, 
  Settings 
} from "lucide-react";

const navigationItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/study", label: "Révisions", icon: Book },
  { href: "/training", label: "Entraînement", icon: Dumbbell },
  { href: "/calendar", label: "Planning", icon: Calendar },
  { href: "/achievements", label: "Achievements", icon: Trophy },
  { href: "/settings", label: "Paramètres", icon: Settings },
];

export function Sidebar() {
  const [location] = useLocation();
  
  const { data: stats, isLoading } = useQuery<UserStats>({
    queryKey: ["/api/users", "demo-user-1", "stats"],
  });

  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <nav className="space-y-2">
          {navigationItems.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}>
              <div className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer",
                location === href
                  ? "bg-navy-50 text-navy-700"
                  : "text-slate-700 hover:bg-slate-50"
              )}>
                <Icon size={18} />
                <span>{label}</span>
              </div>
            </Link>
          ))}
        </nav>

        {/* Progress Overview */}
        <div className="mt-8 p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg">
          <h3 className="font-semibold text-slate-800 mb-3">Progression Générale</h3>
          
          {isLoading ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="w-20 h-4 bg-slate-300 rounded animate-pulse"></div>
                <div className="w-full h-2 bg-slate-300 rounded animate-pulse"></div>
              </div>
              <div className="space-y-2">
                <div className="w-16 h-4 bg-slate-300 rounded animate-pulse"></div>
                <div className="w-full h-2 bg-slate-300 rounded animate-pulse"></div>
              </div>
            </div>
          ) : stats ? (
            <>
              {/* Academic Progress */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">Académique</span>
                  <span className="text-slate-800 font-medium">{stats.academicProgress || 0}%</span>
                </div>
                <ProgressBar 
                  progress={stats.academicProgress || 0} 
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600" 
                />
              </div>

              {/* Physical Progress */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">Physique</span>
                  <span className="text-slate-800 font-medium">{stats.physicalProgress || 0}%</span>
                </div>
                <ProgressBar 
                  progress={stats.physicalProgress || 0} 
                  className="bg-gradient-to-r from-orange-500 to-orange-600" 
                />
              </div>
            </>
          ) : (
            <div className="text-sm text-slate-500">Impossible de charger les statistiques</div>
          )}
        </div>
      </div>
    </div>
  );
}
