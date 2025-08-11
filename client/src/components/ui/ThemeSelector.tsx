import { useTheme } from "@/contexts/ThemeContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface ThemeSelectorProps {
  isOpen: boolean;
  onClose: () => void;
}

const themes = [
  {
    id: "civil",
    name: "Civil",
    description: "Thème classique et professionnel",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    id: "military",
    name: "Militaire", 
    description: "Design tactique et structuré",
    gradient: "from-slate-700 to-slate-800",
  },
  {
    id: "nautical",
    name: "Nautique",
    description: "Inspiration maritime et océanique",
    gradient: "from-navy-500 to-blue-600",
  },
];

export function ThemeSelector({ isOpen, onClose }: ThemeSelectorProps) {
  const { theme, setTheme } = useTheme();

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme as any);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Choisir un Thème</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-3">
          {themes.map((themeOption) => (
            <div
              key={themeOption.id}
              className={`flex items-center space-x-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer ${
                theme === themeOption.id ? 'bg-slate-50' : ''
              }`}
              onClick={() => handleThemeChange(themeOption.id)}
            >
              <div className={`w-8 h-8 bg-gradient-to-br ${themeOption.gradient} rounded-lg`}></div>
              <div className="flex-1">
                <h4 className="font-medium text-slate-800">{themeOption.name}</h4>
                <p className="text-sm text-slate-500">{themeOption.description}</p>
              </div>
              <div className="w-4 h-4 border-2 border-slate-300 rounded-full flex items-center justify-center">
                {theme === themeOption.id && (
                  <Check className="w-3 h-3 text-navy-500" />
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end space-x-3">
          <Button variant="ghost" onClick={onClose}>
            Annuler
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
