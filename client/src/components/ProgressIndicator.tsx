import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

interface ProgressIndicatorProps {
  total: number;
  completed: number;
  className?: string;
}

export default function ProgressIndicator({ total, completed, className }: ProgressIndicatorProps) {
  return (
    <div className={cn("flex gap-3", className)} data-testid="progress-indicator">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center transition-all",
            i < completed
              ? "bg-chart-2 shadow-lg shadow-chart-2/30"
              : i === completed
              ? "bg-primary animate-pulse-ring shadow-lg shadow-primary/30"
              : "bg-muted"
          )}
          data-testid={`progress-star-${i}`}
        >
          <Star
            className={cn(
              "w-7 h-7",
              i < completed ? "text-white fill-white" : i === completed ? "text-primary-foreground" : "text-muted-foreground"
            )}
          />
        </div>
      ))}
    </div>
  );
}
