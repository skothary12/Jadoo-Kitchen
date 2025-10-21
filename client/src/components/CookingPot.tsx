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
        <svg viewBox="0 0 400 350" className="w-full h-full" style={{ filter: 'drop-shadow(0px 12px 10px rgba(0,0,0,0.3))' }}>
          <defs>
            <ellipse id="potOpening" cx="200" cy="100" rx="140" ry="20"/>
          </defs>
          
          <path
            fill="#7c4a8d"
            d="M 60,100 Q 55,105 55,120 L 55,240 Q 55,265 75,280 L 325,280 Q 345,265 345,240 L 345,120 Q 345,105 340,100 Z"
          />
          
          <path
            fill="#9763a8"
            d="M 50,92 Q 48,96 48,102 L 48,120 Q 48,128 52,133 L 348,133 Q 352,128 352,120 L 352,102 Q 352,96 350,92 Q 345,85 330,82 L 70,82 Q 55,85 50,92 Z"
          />
          
          <path
            fill="#7c4a8d"
            stroke="#6b3d78"
            strokeWidth="4"
            d="M 350,125 Q 370,132 385,145 Q 392,158 385,175 Q 378,188 365,195 Q 358,198 352,188 L 350,145 Z"
          />
          
          <ellipse cx="200" cy="82" rx="145" ry="24" fill="#9763a8"/>
          
          <ellipse cx="200" cy="118" rx="130" ry="18" fill={isBubbling ? (stinkColor || '#e91e63') : '#ffa500'} opacity="0.9"/>
          
          {!isBubbling && (
            <>
              <circle cx="165" cy="118" r="8" fill="#2ecc71" opacity="0.8"/>
              <circle cx="210" cy="115" r="7" fill="#ff6347" opacity="0.8"/>
              <circle cx="185" cy="121" r="6" fill="#2ecc71" opacity="0.8"/>
              <circle cx="230" cy="119" r="7" fill="#2ecc71" opacity="0.8"/>
              <circle cx="195" cy="117" r="8" fill="#ff6347" opacity="0.8"/>
              <circle cx="150" cy="120" r="6" fill="#ff6347" opacity="0.8"/>
              <circle cx="240" cy="118" r="6" fill="#2ecc71" opacity="0.8"/>
            </>
          )}
          
          {isBubbling ? (
            <>
              <circle className="animate-vigorous-bubble" cx="140" cy="118" r="12" fill={stinkColor} opacity="0.8"/>
              <circle className="animate-vigorous-bubble [animation-delay:0.08s]" cx="170" cy="118" r="14" fill={stinkColor} opacity="0.8"/>
              <circle className="animate-vigorous-bubble [animation-delay:0.15s]" cx="200" cy="118" r="16" fill={stinkColor} opacity="0.8"/>
              <circle className="animate-vigorous-bubble [animation-delay:0.05s]" cx="230" cy="118" r="13" fill={stinkColor} opacity="0.8"/>
              <circle className="animate-vigorous-bubble [animation-delay:0.2s]" cx="260" cy="118" r="11" fill={stinkColor} opacity="0.8"/>
              <circle className="animate-vigorous-bubble [animation-delay:0.12s]" cx="155" cy="118" r="15" fill={stinkColor} opacity="0.8"/>
              <circle className="animate-vigorous-bubble [animation-delay:0.18s]" cx="185" cy="118" r="12" fill={stinkColor} opacity="0.8"/>
              <circle className="animate-vigorous-bubble [animation-delay:0.1s]" cx="215" cy="118" r="14" fill={stinkColor} opacity="0.8"/>
              <circle className="animate-vigorous-bubble [animation-delay:0.22s]" cx="245" cy="118" r="13" fill={stinkColor} opacity="0.8"/>
            </>
          ) : (
            <>
              <circle className="animate-bubble" cx="160" cy="118" r="6" fill="#ffcc00" opacity="0.6"/>
              <circle className="animate-bubble [animation-delay:0.2s]" cx="190" cy="118" r="7" fill="#ffcc00" opacity="0.6"/>
              <circle className="animate-bubble [animation-delay:0.4s]" cx="220" cy="118" r="5" fill="#ffcc00" opacity="0.6"/>
              <circle className="animate-bubble [animation-delay:0.6s]" cx="175" cy="118" r="6" fill="#ffcc00" opacity="0.6"/>
              <circle className="animate-bubble [animation-delay:0.35s]" cx="205" cy="118" r="7" fill="#ffcc00" opacity="0.6"/>
            </>
          )}
          
          {!isBubbling && (
            <>
              <path 
                d="M 175,70 Q 170,50 175,30" 
                stroke="#ffffff" 
                strokeWidth="4" 
                fill="none" 
                opacity="0.8"
                strokeLinecap="round"
              />
              <path 
                d="M 190,75 Q 188,52 190,28" 
                stroke="#ffffff" 
                strokeWidth="4" 
                fill="none" 
                opacity="0.7"
                strokeLinecap="round"
              />
              <path 
                d="M 205,72 Q 208,50 205,25" 
                stroke="#ffffff" 
                strokeWidth="4" 
                fill="none" 
                opacity="0.8"
                strokeLinecap="round"
              />
              <path 
                d="M 220,70 Q 222,48 220,22" 
                stroke="#ffffff" 
                strokeWidth="4" 
                fill="none" 
                opacity="0.75"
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
