import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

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
  const [steamPuffs, setSteamPuffs] = useState<number[]>([]);
  
  useEffect(() => {
    if (!isBubbling) {
      const interval = setInterval(() => {
        setSteamPuffs(prev => [...prev, Date.now()]);
        setTimeout(() => {
          setSteamPuffs(prev => prev.slice(1));
        }, 2000);
      }, 600);
      
      return () => clearInterval(interval);
    }
  }, [isBubbling]);

  return (
    <div className={cn("relative flex items-center justify-center", className)} data-testid="cooking-pot">
      <div className={cn("relative transition-all duration-300", isShaking && "animate-shake")}>
        <svg viewBox="0 0 400 350" className="w-full h-full" style={{ filter: 'drop-shadow(0px 12px 10px rgba(0,0,0,0.3))' }}>
          <defs>
            <ellipse id="potOpening" cx="200" cy="100" rx="140" ry="20"/>
            
            <radialGradient id="potBodyGradient" cx="50%" cy="40%">
              <stop offset="0%" stopColor="#9763a8" />
              <stop offset="50%" stopColor="#7c4a8d" />
              <stop offset="100%" stopColor="#5d3568" />
            </radialGradient>
            
            <radialGradient id="rimGradient" cx="50%" cy="30%">
              <stop offset="0%" stopColor="#b896c1" />
              <stop offset="50%" stopColor="#9763a8" />
              <stop offset="100%" stopColor="#7c4a8d" />
            </radialGradient>
            
            <radialGradient id="soupGradient" cx="40%" cy="40%">
              <stop offset="0%" stopColor="#ffb84d" />
              <stop offset="50%" stopColor="#ffa500" />
              <stop offset="100%" stopColor="#ff8c00" />
            </radialGradient>
            
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Pot body with shading */}
          <path
            fill="url(#potBodyGradient)"
            stroke="#5d3568"
            strokeWidth="2"
            d="M 60,100 Q 55,105 55,120 L 55,240 Q 55,265 75,280 L 325,280 Q 345,265 345,240 L 345,120 Q 345,105 340,100 Z"
          />
          
          {/* Inner shadow */}
          <ellipse cx="200" cy="118" rx="130" ry="18" fill="#5d3568" opacity="0.3"/>
          
          {/* Rim */}
          <path
            fill="url(#rimGradient)"
            stroke="#7c4a8d"
            strokeWidth="2"
            d="M 50,92 Q 48,96 48,102 L 48,120 Q 48,128 52,133 L 348,133 Q 352,128 352,120 L 352,102 Q 352,96 350,92 Q 345,85 330,82 L 70,82 Q 55,85 50,92 Z"
          />
          
          {/* Top rim highlight */}
          <ellipse cx="200" cy="82" rx="145" ry="24" fill="url(#rimGradient)" stroke="#9763a8" strokeWidth="1"/>
          <ellipse cx="200" cy="78" rx="140" ry="18" fill="#b896c1" opacity="0.4"/>
          
          {/* Handle with depth */}
          <path
            fill="url(#potBodyGradient)"
            stroke="#5d3568"
            strokeWidth="4"
            d="M 350,125 Q 370,132 385,145 Q 392,158 385,175 Q 378,188 365,195 Q 358,198 352,188 L 350,145 Z"
          />
          <path
            fill="#9763a8"
            opacity="0.6"
            d="M 355,130 Q 370,135 380,145 Q 385,155 380,170 Q 375,180 365,185 Z"
          />
          
          {/* Soup surface with animation */}
          <ellipse 
            cx="200" 
            cy="118" 
            rx="130" 
            ry="18" 
            fill={isBubbling ? (stinkColor || '#e91e63') : 'url(#soupGradient)'} 
            opacity="0.95"
            className={isBubbling ? "animate-pulse" : ""}
          >
            {!isBubbling && (
              <animate attributeName="ry" values="18;20;18" dur="2s" repeatCount="indefinite"/>
            )}
          </ellipse>
          
          {/* Vegetables floating in soup */}
          {!isBubbling && (
            <>
              <g opacity="0.9">
                <circle cx="165" cy="118" r="9" fill="#2ecc71">
                  <animateTransform attributeName="transform" type="translate" values="0,0; 2,-2; 0,0" dur="2s" repeatCount="indefinite"/>
                </circle>
                <circle cx="210" cy="115" r="8" fill="#ff6347">
                  <animateTransform attributeName="transform" type="translate" values="0,0; -2,-1; 0,0" dur="2.5s" repeatCount="indefinite"/>
                </circle>
                <circle cx="185" cy="121" r="7" fill="#2ecc71">
                  <animateTransform attributeName="transform" type="translate" values="0,0; 1,-2; 0,0" dur="1.8s" repeatCount="indefinite"/>
                </circle>
                <circle cx="230" cy="119" r="8" fill="#2ecc71">
                  <animateTransform attributeName="transform" type="translate" values="0,0; -1,-1; 0,0" dur="2.2s" repeatCount="indefinite"/>
                </circle>
                <circle cx="195" cy="117" r="9" fill="#ff6347">
                  <animateTransform attributeName="transform" type="translate" values="0,0; 2,-1; 0,0" dur="2.3s" repeatCount="indefinite"/>
                </circle>
                <circle cx="150" cy="120" r="7" fill="#ff6347">
                  <animateTransform attributeName="transform" type="translate" values="0,0; -2,-2; 0,0" dur="2.7s" repeatCount="indefinite"/>
                </circle>
                <circle cx="240" cy="118" r="7" fill="#2ecc71">
                  <animateTransform attributeName="transform" type="translate" values="0,0; 1,-1; 0,0" dur="2.4s" repeatCount="indefinite"/>
                </circle>
              </g>
            </>
          )}
          
          {/* Vigorous bubbling when silly ingredient added */}
          {isBubbling ? (
            <>
              {Array.from({ length: 12 }).map((_, i) => (
                <circle 
                  key={i}
                  className="animate-vigorous-bubble" 
                  cx={140 + (i * 15)} 
                  cy="118" 
                  r={10 + (i % 3) * 3} 
                  fill={stinkColor} 
                  opacity="0.85"
                  style={{ animationDelay: `${i * 0.08}s` }}
                />
              ))}
            </>
          ) : (
            <>
              {/* Gentle bubbles during normal cooking */}
              <circle className="animate-bubble" cx="160" cy="118" r="6" fill="#ffcc00" opacity="0.7">
                <animate attributeName="r" values="6;8;6" dur="1.5s" repeatCount="indefinite"/>
              </circle>
              <circle className="animate-bubble" cx="190" cy="118" r="7" fill="#ffcc00" opacity="0.7" style={{ animationDelay: "0.2s" }}>
                <animate attributeName="r" values="7;9;7" dur="1.5s" repeatCount="indefinite"/>
              </circle>
              <circle className="animate-bubble" cx="220" cy="118" r="5" fill="#ffcc00" opacity="0.7" style={{ animationDelay: "0.4s" }}>
                <animate attributeName="r" values="5;7;5" dur="1.5s" repeatCount="indefinite"/>
              </circle>
              <circle className="animate-bubble" cx="175" cy="118" r="6" fill="#ffcc00" opacity="0.7" style={{ animationDelay: "0.6s" }}>
                <animate attributeName="r" values="6;8;6" dur="1.5s" repeatCount="indefinite"/>
              </circle>
              <circle className="animate-bubble" cx="205" cy="118" r="7" fill="#ffcc00" opacity="0.7" style={{ animationDelay: "0.35s" }}>
                <animate attributeName="r" values="7;9;7" dur="1.5s" repeatCount="indefinite"/>
              </circle>
            </>
          )}
          
          {/* Steam wisps */}
          {!isBubbling && steamPuffs.map((puff, index) => (
            <g key={puff} opacity={0.8 - (index * 0.1)}>
              <path 
                d={`M ${175 + (index % 3) * 25},${70 - (index * 10)} Q ${185 + (index % 3) * 25},${50 - (index * 10)} ${180 + (index % 3) * 25},${30 - (index * 10)}`}
                stroke="#ffffff" 
                strokeWidth={5 - index} 
                fill="none" 
                opacity={0.7 - (index * 0.15)}
                strokeLinecap="round"
                filter="url(#glow)"
                className="animate-float"
              />
              <path 
                d={`M ${190 + (index % 2) * 20},${75 - (index * 10)} Q ${200 + (index % 2) * 20},${55 - (index * 10)} ${195 + (index % 2) * 20},${35 - (index * 10)}`}
                stroke="#ffffff" 
                strokeWidth={4 - (index * 0.5)} 
                fill="none" 
                opacity={0.6 - (index * 0.15)}
                strokeLinecap="round"
                filter="url(#glow)"
                className="animate-float"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Success sparkles */}
      {isSuccess && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 bg-yellow-300 rounded-full animate-ping"
              style={{
                top: `${30 + Math.random() * 40}%`,
                left: `${30 + Math.random() * 40}%`,
                animationDelay: `${i * 0.1}s`,
                animationDuration: "1s",
              }}
            />
          ))}
        </div>
      )}
      
      {/* Stink clouds for wrong ingredients */}
      {stinkColor && (
        <>
          <div
            className="absolute animate-stink-cloud"
            style={{
              top: "10%",
              left: "40%",
              width: "60px",
              height: "60px",
              backgroundColor: stinkColor,
              borderRadius: "50%",
              filter: "blur(12px)",
              opacity: 0.6,
            }}
          />
          <div
            className="absolute animate-stink-cloud"
            style={{
              top: "5%",
              left: "50%",
              width: "70px",
              height: "70px",
              backgroundColor: stinkColor,
              borderRadius: "50%",
              filter: "blur(15px)",
              opacity: 0.5,
              animationDelay: "0.3s",
            }}
          />
          <div
            className="absolute animate-stink-cloud"
            style={{
              top: "12%",
              left: "35%",
              width: "50px",
              height: "50px",
              backgroundColor: stinkColor,
              borderRadius: "50%",
              filter: "blur(10px)",
              opacity: 0.55,
              animationDelay: "0.6s",
            }}
          />
        </>
      )}
    </div>
  );
}
