import { cn } from "@/lib/utils";
import SvgIcon from "./SvgIcon";

interface RecipeStep {
  id: string;
  svgId: string;
  englishName: string;
  hindiName: string;
}

interface RecipeCardProps {
  steps: RecipeStep[];
  currentIndex: number;
  className?: string;
}

export default function RecipeCard({ steps, currentIndex, className }: RecipeCardProps) {
  return (
    <div
      className={cn(
        "bg-card/90 backdrop-blur-sm rounded-2xl p-6 border-4 border-card-border shadow-lg h-full",
        className
      )}
      data-testid="recipe-card"
    >
      <h2 className="text-3xl font-bold text-primary text-center mb-4 pb-3 border-b-4 border-dashed border-primary">
        Pav Bhaji Recipe
      </h2>
      <ul className="space-y-3">
        {steps.map((step, index) => (
          <li
            key={step.id}
            className={cn(
              "p-4 rounded-lg transition-all text-lg font-medium",
              index < currentIndex &&
                "bg-chart-3/20 text-muted-foreground line-through opacity-70",
              index === currentIndex &&
                "bg-chart-2 text-white font-bold scale-105 shadow-md",
              index > currentIndex && "bg-muted/50 text-muted-foreground"
            )}
            data-testid={`recipe-step-${index}`}
          >
            <div className="flex items-center gap-3">
              <SvgIcon id={step.svgId} className="w-8 h-8" />
              <span>
                {index + 1}. {step.englishName}{" "}
                <span className="text-sm">({step.hindiName})</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
