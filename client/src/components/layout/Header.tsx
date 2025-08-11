import { useUser } from "@/contexts/UserContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import { XPDisplay } from "@/components/ui/XPDisplay";
import { ThemeSelector } from "@/components/ui/ThemeSelector";
import { useState } from "react";
import { Palette, Anchor } from "lucide-react";

export function Header() {
  const { user, isLoading } = useUser();
  const [showThemeSelector, setShowThemeSelector] = useState(false);

  if (isLoading) {
    return (
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-slate-300 rounded-lg animate-pulse"></div>
              <div className="space-y-1">
                <div className="w-32 h-5 bg-slate-300 rounded animate-pulse"></div>
                <div className="w-24 h-3 bg-slate-300 rounded animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  if (!user) {
    return (
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-navy-500 to-military-700 rounded-lg flex items-center justify-center">
                  <Anchor className="text-white" size={20} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-military-900">NavyStudy Pro</h1>
                  <p className="text-xs text-slate-500">BTS Maintenance Nautique</p>
                </div>
              </div>
            </div>
            <div className="text-sm text-slate-500">Chargement...</div>
          </div>
        </div>
      </header>
    );
  }

  const nextLevelXP = (user.level || 1) * 250; // Simple XP calculation

  return (
    <>
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-navy-500 to-military-700 rounded-lg flex items-center justify-center">
                  <Anchor className="text-white" size={20} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-military-900">NavyStudy Pro</h1>
                  <p className="text-xs text-slate-500">BTS Maintenance Nautique</p>
                </div>
              </div>
            </div>

            {/* User Info and XP */}
            <div className="flex items-center space-x-6">
              {/* XP Display */}
              <XPDisplay 
                currentXP={user.xp || 0} 
                level={user.level || 1} 
                nextLevelXP={nextLevelXP} 
              />

              {/* Theme Selector */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowThemeSelector(true)}
                  className="p-2 text-slate-500 hover:text-slate-700"
                >
                  <Palette size={18} />
                </Button>
              </div>

              {/* Profile */}
              <div className="flex items-center space-x-3">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40" 
                  alt="Photo de profil" 
                  className="w-8 h-8 rounded-full"
                />
                <div className="hidden md:block text-sm">
                  <p className="font-medium text-military-900">{user.name}</p>
                  <p className="text-slate-500">{user.rank}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <ThemeSelector 
        isOpen={showThemeSelector} 
        onClose={() => setShowThemeSelector(false)} 
      />
    </>
  );
}
