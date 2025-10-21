import { cn } from "@/lib/utils";
import SvgIcon from "./SvgIcon";

interface IngredientCardProps {
  svgId: string;
  englishName: string;
  hindiName: string;
  isCompleted?: boolean;
  className?: string;
}

export default function IngredientCard({
  svgId,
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
      <div className="flex flex-col items-center gap-2">
        <SvgIcon id={svgId} className="w-20 h-20" />
        <div className="text-center">
          <div className="font-semibold text-base text-card-foreground">{englishName}</div>
          <div className="text-xs text-muted-foreground font-medium">({hindiName})</div>
        </div>
      </div>
      {isCompleted && (
        <div className="absolute top-2 right-2 w-6 h-6 bg-chart-3 rounded-full flex items-center justify-center text-white font-bold text-xs">
          ✓
        </div>
      )}
    </div>
  );
}
