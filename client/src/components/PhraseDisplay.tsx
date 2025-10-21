import { cn } from "@/lib/utils";

interface PhraseDisplayProps {
  hindiPhrase: string;
  englishTranslation: string;
  isActive?: boolean;
  className?: string;
}

export default function PhraseDisplay({
  hindiPhrase,
  englishTranslation,
  isActive = false,
  className,
}: PhraseDisplayProps) {
  return (
    <div
      className={cn(
        "bg-card/80 backdrop-blur-sm rounded-2xl px-8 py-6 border-4 transition-all",
        isActive ? "border-chart-3 shadow-lg shadow-chart-3/20" : "border-card-border",
        className
      )}
      data-testid="phrase-display"
    >
      <div className="text-center">
        <div className="text-chart-2 font-bold text-4xl mb-2">{hindiPhrase}</div>
        <div className="text-muted-foreground text-lg">({englishTranslation})</div>
      </div>
    </div>
  );
}
