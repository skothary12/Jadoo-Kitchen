import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

interface CookingPotProps {
  isSuccess?: boolean;
  isShaking?: boolean;
  isBubbling?: boolean;
  stinkColor?: string;
  className?: string;
}

export default function CookingPot({ 
  isSuccess = false, 
  isShaking = false, 
  isBubbling = false,
  stinkColor,
  className 
}: CookingPotProps) {
  return (
    <div className={cn("relative flex items-center justify-center", className)} data-testid="cooking-pot">
      <div className={cn("relative", isShaking && "animate-shake")}>
        <div className="relative w-96 h-80">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-48 bg-gradient-to-b from-[hsl(270,70%,50%)] to-[hsl(270,70%,40%)] rounded-b-[100px] border-8 border-[hsl(270,75%,35%)]">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-80 h-12 bg-gradient-to-b from-[hsl(270,70%,50%)] to-[hsl(270,70%,40%)] rounded-t-3xl border-8 border-t-[hsl(270,75%,35%)] border-x-[hsl(270,75%,35%)] border-b-0"></div>
            
            <div className="absolute -left-12 top-8 w-16 h-20 bg-gradient-to-b from-[hsl(270,70%,50%)] to-[hsl(270,70%,40%)] rounded-l-full border-8 border-r-0 border-[hsl(270,75%,35%)]"></div>
            <div className="absolute -right-12 top-8 w-16 h-20 bg-gradient-to-b from-[hsl(270,70%,50%)] to-[hsl(270,70%,40%)] rounded-r-full border-8 border-l-0 border-[hsl(270,75%,35%)]"></div>
            
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-56 h-32 overflow-hidden">
              {isBubbling ? (
                <>
                  <div className="animate-vigorous-bubble absolute bottom-0 left-4 w-16 h-16 rounded-full" style={{ backgroundColor: stinkColor || '#e91e63' }}></div>
                  <div className="animate-vigorous-bubble [animation-delay:0.1s] absolute bottom-0 left-16 w-14 h-14 rounded-full" style={{ backgroundColor: stinkColor || '#e91e63' }}></div>
                  <div className="animate-vigorous-bubble [animation-delay:0.2s] absolute bottom-0 right-16 w-18 h-18 rounded-full" style={{ backgroundColor: stinkColor || '#e91e63' }}></div>
                  <div className="animate-vigorous-bubble [animation-delay:0.3s] absolute bottom-0 right-4 w-12 h-12 rounded-full" style={{ backgroundColor: stinkColor || '#e91e63' }}></div>
                  <div className="animate-vigorous-bubble [animation-delay:0.15s] absolute bottom-0 left-1/2 w-20 h-20 rounded-full" style={{ backgroundColor: stinkColor || '#e91e63' }}></div>
                </>
              ) : (
                <>
                  <div className="animate-bubble absolute bottom-0 left-8 w-12 h-12 bg-[hsl(45,95%,70%)]/40 rounded-full"></div>
                  <div className="animate-bubble [animation-delay:0.3s] absolute bottom-0 right-12 w-10 h-10 bg-[hsl(45,95%,70%)]/40 rounded-full"></div>
                  <div className="animate-bubble [animation-delay:0.6s] absolute bottom-0 left-1/2 w-8 h-8 bg-[hsl(45,95%,70%)]/40 rounded-full"></div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {stinkColor && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 pointer-events-none" data-testid="stink-clouds">
          <svg className="animate-stink-cloud w-32 h-32" viewBox="0 0 100 100">
            <path 
              d="M30,60 Q20,50 25,40 Q30,30 40,35 Q45,25 55,30 Q65,25 70,35 Q80,30 85,40 Q90,50 80,60 Q85,70 75,75 Q70,85 60,80 Q50,90 40,80 Q30,85 25,75 Q15,70 20,60 Z" 
              fill={stinkColor}
              opacity="0.6"
            />
          </svg>
          <svg className="animate-stink-cloud [animation-delay:0.3s] absolute -top-6 -right-8 w-24 h-24" viewBox="0 0 100 100">
            <path 
              d="M35,55 Q25,45 30,35 Q35,25 45,30 Q50,20 60,25 Q70,20 75,30 Q85,25 90,35 Q95,45 85,55 Q90,65 80,70 Q75,80 65,75 Q55,85 45,75 Q35,80 30,70 Q20,65 25,55 Z" 
              fill={stinkColor}
              opacity="0.5"
            />
          </svg>
          <svg className="animate-stink-cloud [animation-delay:0.6s] absolute -top-4 -left-8 w-28 h-28" viewBox="0 0 100 100">
            <path 
              d="M32,58 Q22,48 27,38 Q32,28 42,33 Q47,23 57,28 Q67,23 72,33 Q82,28 87,38 Q92,48 82,58 Q87,68 77,73 Q72,83 62,78 Q52,88 42,78 Q32,83 27,73 Q17,68 22,58 Z" 
              fill={stinkColor}
              opacity="0.4"
            />
          </svg>
        </div>
      )}

      {isSuccess && (
        <div className="absolute inset-0 pointer-events-none" data-testid="sparkles-effect">
          <Sparkles className="absolute top-0 left-1/4 w-12 h-12 text-[hsl(25,95%,60%)] animate-sparkle" />
          <Sparkles className="absolute top-8 right-1/4 w-10 h-10 text-[hsl(340,80%,70%)] animate-sparkle [animation-delay:0.2s]" />
          <Sparkles className="absolute top-4 left-1/2 w-14 h-14 text-[hsl(120,80%,50%)] animate-sparkle [animation-delay:0.1s]" />
          <Sparkles className="absolute bottom-12 left-1/3 w-10 h-10 text-[hsl(25,95%,60%)] animate-sparkle [animation-delay:0.3s]" />
          <Sparkles className="absolute bottom-16 right-1/3 w-12 h-12 text-[hsl(340,80%,70%)] animate-sparkle [animation-delay:0.15s]" />
        </div>
      )}
    </div>
  );
}
