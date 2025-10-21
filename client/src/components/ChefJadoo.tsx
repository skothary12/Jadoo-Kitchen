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
      <svg id="chef-jadoo" className={cn(animationClass, "w-96 h-96")} viewBox="0 0 400 450">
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
          <ellipse cx="200" cy="180" rx="55" ry="65" fill="#008dc9"/>
          <path fill="#0072a1" opacity="0.6" d="M 150,180 Q 148,200 150,220 Q 152,210 155,200 Q 152,190 150,180 Z"/>
          
          <path
            fill="#008dc9"
            d="M 105,240 Q 100,220 105,200 Q 102,180 110,165 Q 115,150 130,140 Q 145,132 165,130 Q 185,128 205,130 Q 225,132 240,140 Q 255,150 260,165 Q 268,180 265,200 Q 270,220 265,240 Q 270,260 265,280 Q 268,300 260,315 Q 250,330 235,340 Q 220,348 200,350 Q 180,348 165,340 Q 150,330 140,315 Q 132,300 135,280 Q 130,260 135,240 Q 130,220 135,200 Q 132,180 140,165 Q 110,180 105,240 Z"
          />
          
          <path
            fill="#0072a1"
            opacity="0.6"
            d="M 110,240 Q 105,220 110,200 Q 107,180 115,165 L 115,175 Q 110,195 113,215 Q 110,235 115,255 Q 110,275 105,295 L 115,320 Q 110,300 110,280 Q 107,260 110,240 Z"
          />
          
          <path
            fill="#008dc9"
            stroke="#008dc9"
            strokeWidth="2"
            d="M 130,145 L 128,140 L 132,137 L 135,133 Q 138,130 135,133 M 270,145 L 272,140 L 268,137 L 265,133 Q 262,130 265,133"
          />
          
          <ellipse cx="130" cy="230" rx="30" ry="50" fill="#008dc9"/>
          <path fill="#0072a1" opacity="0.5" d="M 105,230 Q 102,250 105,270 Q 108,260 110,250 Q 108,240 105,230 Z"/>
          
          <ellipse cx="270" cy="230" rx="30" ry="50" fill="#008dc9"/>
          <path fill="#0072a1" opacity="0.5" d="M 295,230 Q 298,250 295,270 Q 292,260 290,250 Q 292,240 295,230 Z"/>
          
          <ellipse cx="145" cy="380" rx="40" ry="50" fill="#008dc9"/>
          <path fill="#0072a1" opacity="0.5" d="M 110,380 Q 108,400 110,420 Q 115,410 118,400 Q 115,390 110,380 Z"/>
          <ellipse cx="145" cy="410" rx="42" ry="25" fill="#0072a1" opacity="0.3"/>
          
          <ellipse cx="255" cy="380" rx="40" ry="50" fill="#008dc9"/>
          <path fill="#0072a1" opacity="0.5" d="M 290,380 Q 292,400 290,420 Q 285,410 282,400 Q 285,390 290,380 Z"/>
          <ellipse cx="255" cy="410" rx="42" ry="25" fill="#0072a1" opacity="0.3"/>
          
          <g id="chef-face">
            <ellipse fill="#FFFFFF" cx="170" cy="168" rx="24" ry="32" />
            <ellipse fill="#FFFFFF" cx="230" cy="168" rx="24" ry="32" />
            
            <circle fill="#000000" cx="173" cy="165" r="11"/>
            <circle fill="#000000" cx="227" cy="165" r="11"/>
            
            <path 
              d="M150,145 Q155,138 163,142" 
              stroke="#231f20" 
              strokeWidth="6" 
              strokeLinecap="round" 
              fill="none"
              opacity={eyebrowTilt}
              className="transition-all duration-300"
            />
            <path 
              d="M237,142 Q245,138 250,145" 
              stroke="#231f20" 
              strokeWidth="6" 
              strokeLinecap="round" 
              fill="none"
              opacity={eyebrowTilt}
              className="transition-all duration-300"
            />
            
            <circle fill="#f36e21" cx="200" cy="195" r="14" />
            
            <path 
              d={state === "happy" || state === "celebrating" ? "M180,225 Q200,245 220,225" : "M180,225 Q200,220 220,225"}
              stroke="#231f20" 
              strokeWidth="6" 
              strokeLinecap="round" 
              fill="none"
              className="transition-all duration-300"
            />
          </g>
          
          <path 
            id="jadoo-hat" 
            fill="#FFFFFF" 
            stroke="#e0e0e0"
            strokeWidth="2"
            d="M 155,140 Q 150,120 155,100 Q 160,85 175,78 Q 190,75 205,78 Q 220,82 230,92 Q 240,105 243,120 Q 245,135 240,150 Q 235,160 225,163 Q 215,165 205,163 Q 195,160 185,163 Q 175,165 165,163 Q 155,160 155,140 Z"
          />
          <ellipse cx="200" cy="148" rx="52" ry="14" fill="#FFFFFF" stroke="#e0e0e0" strokeWidth="2"/>
        </g>
      </svg>
    </div>
  );
}
