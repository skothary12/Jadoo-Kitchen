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
    <div className={cn("h-full", className)} data-testid="recipe-card">
      <h2 className="text-2xl font-bold text-[hsl(270,60%,25%)] text-center mb-4 pb-3 border-b-4 border-dashed border-[hsl(270,60%,25%)]">
        Pav Bhaji Recipe
      </h2>
      <ul className="space-y-3">
        {steps.map((step, index) => (
          <li
            key={step.id}
            className={cn(
              "p-3 rounded-lg transition-all text-base font-medium",
              index < currentIndex &&
                "bg-[hsl(120,40%,85%)] text-[hsl(0,0%,40%)] line-through opacity-70",
              index === currentIndex &&
                "bg-[hsl(270,60%,50%)] text-white font-bold scale-105 shadow-md",
              index > currentIndex && "bg-white text-[hsl(0,0%,60%)]"
            )}
            data-testid={`recipe-step-${index}`}
          >
            <div className="flex items-center gap-2">
              <SvgIcon id={step.svgId} className="w-7 h-7" />
              <span className="text-sm">
                {index + 1}. {step.englishName}{" "}
                <span className="text-xs">({step.hindiName})</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
