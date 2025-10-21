import { cn } from "@/lib/utils";

type ChefJadooState = "happy" | "confused" | "celebrating";

interface ChefJadooProps {
  state?: ChefJadooState;
  className?: string;
}

export default function ChefJadoo({ state = "happy", className }: ChefJadooProps) {
  const animationClass = state === "celebrating" ? "animate-celebrate" : "animate-bounce-gentle";
  
  const mouthPath = state === "happy" || state === "celebrating"
    ? "M155,210 Q178,230 201,210"
    : state === "confused"
    ? "M155,220 Q178,215 201,220"
    : "M155,210 Q178,230 201,210";

  const eyebrowOpacity = state === "confused" ? 1 : 0;

  return (
    <div className={cn("relative flex flex-col items-center", className)} data-testid="chef-jadoo">
      <svg id="chef-jadoo" className={cn(animationClass, "w-80 h-80")} viewBox="0 0 350 350">
        <defs>
          <filter id="furTexture" x="-50%" y="-50%" width="200%" height="200%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" result="noise"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
          <radialGradient id="furGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#5dade2" />
            <stop offset="50%" stopColor="#3498db" />
            <stop offset="100%" stopColor="#2874a6" />
          </radialGradient>
          <radialGradient id="bellyGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#ebf5fb" />
            <stop offset="100%" stopColor="#d6eaf8" />
          </radialGradient>
        </defs>
        
        <g className="furry-blue-monster">
          <ellipse cx="178" cy="160" rx="85" ry="100" fill="url(#furGradient)" filter="url(#furTexture)" opacity="0.95"/>
          
          <ellipse cx="178" cy="200" rx="60" ry="70" fill="url(#bellyGradient)"/>
          
          <ellipse cx="120" cy="170" rx="35" ry="45" fill="url(#furGradient)" filter="url(#furTexture)" opacity="0.95"/>
          <ellipse cx="236" cy="170" rx="35" ry="45" fill="url(#furGradient)" filter="url(#furTexture)" opacity="0.95"/>
          
          <ellipse cx="100" cy="260" rx="30" ry="38" fill="url(#furGradient)" filter="url(#furTexture)" opacity="0.95"/>
          <ellipse cx="256" cy="260" rx="30" ry="38" fill="url(#furGradient)" filter="url(#furTexture)" opacity="0.95"/>
          
          <g id="chef-face">
            <ellipse fill="#FFFFFF" cx="155" cy="145" rx="22" ry="26" />
            <ellipse fill="#FFFFFF" cx="201" cy="145" rx="22" ry="26" />
            
            <circle fill="#1a1a1a" cx="155" cy="148" r="10">
              <animate attributeName="r" values="10;2;10" dur="3s" repeatCount="indefinite" begin="0s"/>
            </circle>
            <circle fill="#1a1a1a" cx="201" cy="148" r="10">
              <animate attributeName="r" values="10;2;10" dur="3s" repeatCount="indefinite" begin="0s"/>
            </circle>
            
            <circle fill="#FFFFFF" cx="158" cy="144" r="4" />
            <circle fill="#FFFFFF" cx="204" cy="144" r="4" />
            
            <ellipse fill="#ff9eb5" cx="135" cy="165" rx="12" ry="10" opacity="0.6"/>
            <ellipse fill="#ff9eb5" cx="221" cy="165" rx="12" ry="10" opacity="0.6"/>
            
            <ellipse fill="#ff6b9d" cx="178" cy="180" rx="8" ry="6"/>
            
            <path 
              d={mouthPath}
              stroke="#2c3e50" 
              strokeWidth="4" 
              strokeLinecap="round" 
              fill="none"
              className="transition-all duration-300"
            />
            
            <path 
              d="M140,130 Q145,122 152,125 M204,125 Q211,122 216,130" 
              stroke="#2c3e50" 
              strokeWidth="4" 
              strokeLinecap="round" 
              fill="none"
              opacity={eyebrowOpacity}
              className="transition-opacity duration-300"
            />
          </g>
          
          <path 
            id="jadoo-hat" 
            fill="#FFFFFF" 
            d="M 120,120 C 105,121 95,110 92,95 C 87,75 107,55 128,56 C 150,57 168,73 173,94 C 178,114 169,135 150,138 C 138,140 127,117 120,120 Z M 223,108 C 225,95 217,83 205,80 C 185,75 163,88 158,107 C 155,122 164,136 177,141 C 192,146 209,138 217,126 C 220,120 222,114 223,108 Z"
            stroke="#e8e8e8"
            strokeWidth="2"
          />
          <rect x="105" y="113" width="120" height="18" fill="#FFFFFF" rx="3" />
          
          <circle cx="165" cy="122" r="2" fill="#3498db" opacity="0.3"/>
          <circle cx="175" cy="119" r="2" fill="#3498db" opacity="0.3"/>
          <circle cx="185" cy="122" r="2" fill="#3498db" opacity="0.3"/>
        </g>
      </svg>
    </div>
  );
}
