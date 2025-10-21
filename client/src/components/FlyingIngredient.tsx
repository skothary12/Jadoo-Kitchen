import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import SvgIcon from "./SvgIcon";

interface FlyingIngredientProps {
  svgId: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  onComplete: () => void;
  className?: string;
}

export default function FlyingIngredient({
  svgId,
  startX,
  startY,
  endX,
  endY,
  onComplete,
  className
}: FlyingIngredientProps) {
  const [isAnimating, setIsAnimating] = useState(true);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
      onComplete();
    }, 800);
    
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isAnimating) return null;

  const midX = (startX + endX) / 2;
  const midY = Math.min(startY, endY) - 100; // Arc upward

  return (
    <div
      className={cn("absolute pointer-events-none z-50 transition-all duration-700 ease-in-out", className)}
      style={{
        left: `${startX}px`,
        top: `${startY}px`,
        transform: `translate(-50%, -50%) scale(0.8) rotate(0deg)`,
        animation: `flyToPot 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards`,
        "--start-x": `${startX}px`,
        "--start-y": `${startY}px`,
        "--mid-x": `${midX}px`,
        "--mid-y": `${midY}px`,
        "--end-x": `${endX}px`,
        "--end-y": `${endY}px`,
      } as React.CSSProperties}
    >
      <SvgIcon id={svgId} className="w-20 h-20" />
    </div>
  );
}
