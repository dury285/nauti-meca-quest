import { useUser } from "@/contexts/UserContext";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function WelcomeSection() {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-navy-500 via-navy-600 to-military-700 rounded-xl shadow-lg text-white p-8 mb-8">
        <div className="animate-pulse">
          <div className="w-48 h-8 bg-navy-400 rounded mb-2"></div>
          <div className="w-64 h-6 bg-navy-400 rounded"></div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-gradient-to-br from-navy-500 via-navy-600 to-military-700 rounded-xl shadow-lg text-white p-8 mb-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Bienvenue sur NavyStudy Pro</h2>
          <p className="text-navy-100">Impossible de charger les données utilisateur</p>
        </div>
      </div>
    );
  }

  const nextLevelXP = (user.level || 1) * 250;
  const progressPercent = ((user.xp || 0) / nextLevelXP) * 100;
  const xpToNext = nextLevelXP - (user.xp || 0);

  return (
    <div className="bg-gradient-to-br from-navy-500 via-navy-600 to-military-700 rounded-xl shadow-lg text-white p-8 mb-8">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold mb-2">Bon retour, {user.name.split(' ')[0]} !</h2>
          <p className="text-navy-100">Continuons ta progression vers le BTS Maintenance Nautique</p>
        </div>
        <div className="text-right">
          <p className="text-navy-100 text-sm">Niveau actuel</p>
          <p className="text-3xl font-bold">{user.level || 1}</p>
        </div>
      </div>
      
      {/* XP Progress Bar */}
      <div className="mt-6">
        <div className="flex justify-between text-sm mb-2">
          <span>Progression niveau</span>
          <span>{user.xp || 0}/{nextLevelXP} XP</span>
        </div>
        <div className="w-full bg-navy-700 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-3 rounded-full transition-all duration-500" 
            style={{ width: `${Math.min(progressPercent, 100)}%` }}
          />
        </div>
        <p className="text-xs text-navy-100 mt-1">{xpToNext} XP jusqu'au niveau suivant</p>
      </div>
    </div>
  );
}
