import { cn } from "@/lib/utils";

interface SillyItemProps {
  emoji: string;
  name: string;
  isEntering?: boolean;
  isExiting?: boolean;
  className?: string;
}

export default function SillyItem({
  emoji,
  name,
  isEntering = false,
  isExiting = false,
  className,
}: SillyItemProps) {
  return (
    <div
      className={cn(
        "absolute text-8xl pointer-events-none",
        isEntering && "animate-silly-entrance",
        isExiting && "animate-silly-exit",
        className
      )}
      style={{
        "--tx": "0px",
        "--ty": "0px",
      } as React.CSSProperties}
      data-testid={`silly-item-${name.toLowerCase()}`}
    >
      {emoji}
    </div>
  );
}
