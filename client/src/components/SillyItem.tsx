import { cn } from "@/lib/utils";
import SvgIcon from "./SvgIcon";

interface SillyItemProps {
  svgId: string;
  name: string;
  isEntering?: boolean;
  isExiting?: boolean;
  className?: string;
}

export default function SillyItem({
  svgId,
  name,
  isEntering = false,
  isExiting = false,
  className,
}: SillyItemProps) {
  return (
    <div
      className={cn(
        "absolute pointer-events-none",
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
      <SvgIcon id={svgId} className="w-36 h-36 drop-shadow-lg" />
    </div>
  );
}
