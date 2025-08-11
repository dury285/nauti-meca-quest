interface XPDisplayProps {
  currentXP: number;
  level: number;
  nextLevelXP: number;
}

export function XPDisplay({ currentXP, level, nextLevelXP }: XPDisplayProps) {
  return (
    <div className="hidden md:flex items-center space-x-3 bg-gradient-to-r from-xp-500 to-xp-600 text-white px-4 py-2 rounded-full">
      <i className="fas fa-star text-yellow-300"></i>
      <div className="text-sm">
        <span className="font-semibold">Niveau {level}</span>
        <span className="opacity-75 ml-2">{currentXP}/{nextLevelXP} XP</span>
      </div>
    </div>
  );
}
