import { cn } from "@/lib/utils";

interface IngredientCardProps {
  emoji: string;
  englishName: string;
  hindiName: string;
  isCompleted?: boolean;
  className?: string;
}

export default function IngredientCard({
  emoji,
  englishName,
  hindiName,
  isCompleted = false,
  className,
}: IngredientCardProps) {
  return (
    <div
      className={cn(
        "relative bg-card rounded-md p-6 border-4 border-card-border shadow-md transition-all",
        isCompleted && "opacity-40 grayscale",
        className
      )}
      data-testid={`ingredient-${englishName.toLowerCase()}`}
    >
      <div className="flex flex-col items-center gap-3">
        <div className="text-7xl">{emoji}</div>
        <div className="text-center">
          <div className="font-semibold text-lg text-card-foreground">{englishName}</div>
          <div className="text-sm text-muted-foreground font-medium">({hindiName})</div>
        </div>
      </div>
      {isCompleted && (
        <div className="absolute top-2 right-2 w-8 h-8 bg-chart-3 rounded-full flex items-center justify-center text-white font-bold">
          ✓
        </div>
      )}
    </div>
  );
}
