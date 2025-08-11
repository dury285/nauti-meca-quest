import { cn } from "@/lib/utils";

interface ProgressBarProps {
  progress: number;
  className?: string;
}

export function ProgressBar({ progress, className }: ProgressBarProps) {
  return (
    <div className="w-full bg-slate-200 rounded-full h-2">
      <div 
        className={cn("h-2 rounded-full transition-all duration-500", className)}
        style={{ width: `${Math.min(progress, 100)}%` }}
      />
    </div>
  );
}
