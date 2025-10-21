import { cn } from "@/lib/utils";

type ChefJadooState = "happy" | "confused" | "celebrating";

interface ChefJadooProps {
  state?: ChefJadooState;
  className?: string;
}

export default function ChefJadoo({ state = "happy", className }: ChefJadooProps) {
  const animationClass = state === "celebrating" ? "animate-celebrate" : "animate-bounce-gentle";
  
  const mouthPath = state === "happy" || state === "celebrating"
    ? "M165,210 Q178,225 191,210"
    : "M165,210 Q178,205 191,210";

  const eyebrowTilt = state === "confused" ? 1 : 0.3;
  const pupilY = state === "confused" ? 158 : 161;

  return (
    <div className={cn("relative flex flex-col items-center", className)} data-testid="chef-jadoo">
      <svg id="chef-jadoo" className={cn(animationClass, "w-80 h-80")} viewBox="0 0 350 380">
        <defs>
          <filter id="shaggyShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
            <feOffset dx="0" dy="4" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.3" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        <g filter="url(#shaggyShadow)">
          <path
            fill="#008dc9"
            d="M 90,280 Q 85,260 90,240 Q 88,220 95,200 Q 92,180 100,160 Q 98,140 110,120 Q 115,100 130,85 Q 145,72 165,68 Q 185,65 205,68 Q 225,72 240,85 Q 255,100 260,120 Q 272,140 270,160 Q 278,180 275,200 Q 282,220 280,240 Q 285,260 280,280 Q 285,300 280,320 L 270,340 Q 260,355 240,360 Q 220,365 200,365 Q 180,365 160,360 Q 140,355 120,340 L 110,320 Q 105,300 90,280 Z"
          />
          
          <path
            fill="#0072a1"
            opacity="0.6"
            d="M 95,240 Q 90,220 95,200 Q 92,180 100,160 Q 98,140 110,120 L 110,130 Q 105,150 108,170 Q 105,190 110,210 Q 108,230 110,250 Q 105,270 100,290 L 110,320 Q 105,300 95,280 Q 92,260 95,240 Z"
          />
          
          <path
            fill="#0072a1"
            opacity="0.6"
            d="M 270,160 Q 278,180 275,200 Q 282,220 280,240 Q 285,260 280,280 Q 285,300 280,320 L 270,340 Q 275,320 272,300 Q 275,280 270,260 Q 273,240 268,220 Q 270,200 265,180 Q 268,160 270,160 Z"
          />
          
          <path
            fill="#008dc9"
            stroke="#008dc9"
            strokeWidth="2"
            d="M 110,120 L 108,115 L 112,112 L 115,108 Q 118,105 115,108 M 260,120 L 262,115 L 258,112 L 255,108 Q 252,105 255,108"
          />
          
          <ellipse cx="115" cy="200" rx="25" ry="40" fill="#008dc9"/>
          <path fill="#0072a1" opacity="0.5" d="M 95,200 Q 92,220 95,240 Q 98,230 100,220 Q 98,210 95,200 Z"/>
          
          <ellipse cx="255" cy="200" rx="25" ry="40" fill="#008dc9"/>
          <path fill="#0072a1" opacity="0.5" d="M 275,200 Q 278,220 275,240 Q 272,230 270,220 Q 272,210 275,200 Z"/>
          
          <path
            fill="#008dc9"
            d="M 100,330 Q 95,340 100,350 L 110,360 Q 115,365 120,362 Q 125,358 120,355 L 115,345 Q 112,335 110,330 Z"
          />
          <path
            fill="#008dc9"
            d="M 270,330 Q 275,340 270,350 L 260,360 Q 255,365 250,362 Q 245,358 250,355 L 255,345 Q 258,335 260,330 Z"
          />
          
          <g id="chef-face">
            <ellipse fill="#FFFFFF" cx="150" cy="158" rx="20" ry="28" />
            <ellipse fill="#FFFFFF" cx="220" cy="158" rx="20" ry="28" />
            
            <circle fill="#000000" cx="150" cy={pupilY} r="9">
              <animate attributeName="r" values="9;1;9" dur="4s" repeatCount="indefinite" begin="0s"/>
            </circle>
            <circle fill="#000000" cx="220" cy={pupilY} r="9">
              <animate attributeName="r" values="9;1;9" dur="4s" repeatCount="indefinite" begin="0s"/>
            </circle>
            
            <path 
              d="M135,138 Q140,132 148,135" 
              stroke="#231f20" 
              strokeWidth="5" 
              strokeLinecap="round" 
              fill="none"
              opacity={eyebrowTilt}
              className="transition-all duration-300"
            />
            <path 
              d="M222,135 Q230,132 235,138" 
              stroke="#231f20" 
              strokeWidth="5" 
              strokeLinecap="round" 
              fill="none"
              opacity={eyebrowTilt}
              className="transition-all duration-300"
            />
            
            <circle fill="#f36e21" cx="185" cy="180" r="12" />
            
            <path 
              d={mouthPath}
              stroke="#231f20" 
              strokeWidth="5" 
              strokeLinecap="round" 
              fill="none"
              className="transition-all duration-300"
            />
          </g>
          
          <path 
            id="jadoo-hat" 
            fill="#FFFFFF" 
            stroke="#e0e0e0"
            strokeWidth="1"
            d="M 140,130 Q 135,110 140,90 Q 145,75 160,70 Q 175,68 190,70 Q 205,72 215,80 Q 225,90 228,105 Q 230,120 225,135 Q 220,145 210,148 Q 200,150 190,148 Q 180,145 170,148 Q 160,150 150,148 Q 140,145 140,130 Z"
          />
          <ellipse cx="182" cy="135" rx="48" ry="12" fill="#FFFFFF" stroke="#e0e0e0" strokeWidth="1"/>
        </g>
      </svg>
    </div>
  );
}
