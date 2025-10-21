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
        <svg viewBox="0 0 300 280" className="w-full h-full" style={{ filter: 'drop-shadow(0px 8px 6px rgba(0,0,0,0.2))' }}>
          <defs>
            <ellipse id="potOpening" cx="150" cy="80" rx="100" ry="15"/>
          </defs>
          
          <path
            fill="#7c4a8d"
            d="M 50,80 Q 45,85 45,95 L 45,180 Q 45,200 60,210 L 240,210 Q 255,200 255,180 L 255,95 Q 255,85 250,80 Z"
          />
          
          <path
            fill="#9763a8"
            d="M 40,75 Q 38,78 38,82 L 38,95 Q 38,100 42,103 L 258,103 Q 262,100 262,95 L 262,82 Q 262,78 260,75 Q 255,70 245,68 L 55,68 Q 45,70 40,75 Z"
          />
          
          <path
            fill="#7c4a8d"
            stroke="#6b3d78"
            strokeWidth="3"
            d="M 260,100 Q 275,105 285,115 Q 290,125 285,140 Q 280,150 270,155 Q 265,157 262,150 L 260,120 Z"
          />
          
          <ellipse cx="150" cy="68" rx="105" ry="18" fill="#9763a8"/>
          
          <ellipse cx="150" cy="95" rx="95" ry="12" fill={isBubbling ? (stinkColor || '#e91e63') : '#ffa500'} opacity="0.9"/>
          
          {!isBubbling && (
            <>
              <circle cx="130" cy="95" r="6" fill="#2ecc71" opacity="0.8"/>
              <circle cx="165" cy="92" r="5" fill="#ff6347" opacity="0.8"/>
              <circle cx="145" cy="98" r="4" fill="#2ecc71" opacity="0.8"/>
              <circle cx="175" cy="96" r="5" fill="#2ecc71" opacity="0.8"/>
              <circle cx="155" cy="94" r="6" fill="#ff6347" opacity="0.8"/>
            </>
          )}
          
          {isBubbling ? (
            <>
              <circle className="animate-vigorous-bubble" cx="120" cy="95" r="8" fill={stinkColor} opacity="0.7"/>
              <circle className="animate-vigorous-bubble [animation-delay:0.1s]" cx="150" cy="95" r="10" fill={stinkColor} opacity="0.7"/>
              <circle className="animate-vigorous-bubble [animation-delay:0.2s]" cx="180" cy="95" r="7" fill={stinkColor} opacity="0.7"/>
              <circle className="animate-vigorous-bubble [animation-delay:0.15s]" cx="135" cy="95" r="9" fill={stinkColor} opacity="0.7"/>
              <circle className="animate-vigorous-bubble [animation-delay:0.25s]" cx="165" cy="95" r="8" fill={stinkColor} opacity="0.7"/>
            </>
          ) : (
            <>
              <circle className="animate-bubble" cx="125" cy="95" r="4" fill="#ffcc00" opacity="0.5"/>
              <circle className="animate-bubble [animation-delay:0.3s]" cx="170" cy="95" r="5" fill="#ffcc00" opacity="0.5"/>
              <circle className="animate-bubble [animation-delay:0.6s]" cx="150" cy="95" r="3" fill="#ffcc00" opacity="0.5"/>
            </>
          )}
          
          {!isBubbling && (
            <>
              <path 
                d="M 140,50 Q 135,35 140,20" 
                stroke="#ffffff" 
                strokeWidth="3" 
                fill="none" 
                opacity="0.8"
                strokeLinecap="round"
              />
              <path 
                d="M 150,55 Q 148,38 150,22" 
                stroke="#ffffff" 
                strokeWidth="3" 
                fill="none" 
                opacity="0.7"
                strokeLinecap="round"
              />
              <path 
                d="M 160,52 Q 162,36 160,18" 
                stroke="#ffffff" 
                strokeWidth="3" 
                fill="none" 
                opacity="0.8"
                strokeLinecap="round"
              />
            </>
          )}
        </svg>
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
