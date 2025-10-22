import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

type ChefJadooMood = "happy" | "confused" | "celebrating";
type ChefJadooAnimation = "idle" | "reaching" | "tossing";

interface ChefJadooProps {
  state?: ChefJadooMood;
  animationState?: ChefJadooAnimation;
  className?: string;
}

export default function ChefJadoo({ state = "happy", animationState = "idle", className }: ChefJadooProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3000 + Math.random() * 2000);
    
    return () => clearInterval(blinkInterval);
  }, []);

  const animationClass = animationState === "reaching"
    ? "animate-pulse"
    : animationState === "tossing"
    ? "animate-bounce"
    : state === "celebrating" 
    ? "animate-celebrate" 
    : state === "confused"
    ? "animate-wiggle"
    : "animate-idle-breathe";

  const mouthPath = state === "happy" || state === "celebrating"
    ? "M160,240 Q200,270 240,240"
    : state === "confused"
    ? "M160,245 Q200,240 240,245"
    : "M160,240 Q200,260 240,240";

  const eyebrowRotateLeft = state === "confused" ? -10 : 0;
  const eyebrowRotateRight = state === "confused" ? 10 : 0;
  
  const rightArmRotate = animationState === "reaching" ? -30 : animationState === "tossing" ? -60 : 0;
  const leftArmRotate = animationState === "tossing" ? 15 : 0;

  return (
    <div className={cn("relative flex flex-col items-center transition-all duration-300", className)} data-testid="chef-jadoo">
      <svg id="chef-jadoo" className={cn(animationClass, "w-[30rem] h-[30rem] drop-shadow-2xl")} viewBox="0 0 400 500">
        <defs>
          {/* Furry texture filter */}
          <filter id="furTexture" x="-50%" y="-50%" width="200%" height="200%">
            <feTurbulence type="fractalNoise" baseFrequency="2.0" numOctaves="4" seed="8" result="noise"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
          
          {/* Soft shadow */}
          <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="8" />
            <feOffset dx="0" dy="6" result="offsetblur" />
            <feFlood floodColor="#000" floodOpacity="0.35"/>
            <feComposite in2="offsetblur" operator="in"/>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          {/* Teal fur gradient - lighter and fluffier */}
          <radialGradient id="tealFur" cx="35%" cy="25%">
            <stop offset="0%" stopColor="#88eeff" />
            <stop offset="40%" stopColor="#33ccff" />
            <stop offset="70%" stopColor="#00bbdd" />
            <stop offset="100%" stopColor="#0099cc" />
          </radialGradient>
          
          {/* Darker teal for shading */}
          <radialGradient id="darkTeal" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#00aacc" stopOpacity="0"/>
            <stop offset="60%" stopColor="#0088aa" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#006688" stopOpacity="0.6"/>
          </radialGradient>
          
          {/* Bright highlight for fluffiness */}
          <radialGradient id="furHighlight" cx="30%" cy="20%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9"/>
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0"/>
          </radialGradient>
        </defs>
        
        <g filter="url(#softShadow)">
          
          {/* LEGS - short and stubby with fluffy fur */}
          
          {/* Left Leg */}
          <g id="left-leg">
            <ellipse cx="160" cy="400" rx="35" ry="60" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="160" cy="400" rx="35" ry="60" fill="url(#furHighlight)" opacity="0.6"/>
            
            {/* Foot */}
            <ellipse cx="155" cy="455" rx="40" ry="30" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="155" cy="455" rx="40" ry="30" fill="url(#furHighlight)" opacity="0.4"/>
            
            {/* Leg fur tufts */}
            <circle cx="135" cy="385" r="12" fill="#33ccff" opacity="0.8" filter="url(#furTexture)"/>
            <circle cx="145" cy="420" r="10" fill="#33ccff" opacity="0.7" filter="url(#furTexture)"/>
            <circle cx="180" cy="410" r="11" fill="#33ccff" opacity="0.75" filter="url(#furTexture)"/>
          </g>
          
          {/* Right Leg */}
          <g id="right-leg">
            <ellipse cx="240" cy="400" rx="35" ry="60" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="240" cy="400" rx="35" ry="60" fill="url(#furHighlight)" opacity="0.6"/>
            
            {/* Foot */}
            <ellipse cx="245" cy="455" rx="40" ry="30" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="245" cy="455" rx="40" ry="30" fill="url(#furHighlight)" opacity="0.4"/>
            
            {/* Leg fur tufts */}
            <circle cx="220" cy="410" r="11" fill="#33ccff" opacity="0.75" filter="url(#furTexture)"/>
            <circle cx="255" cy="420" r="10" fill="#33ccff" opacity="0.7" filter="url(#furTexture)"/>
            <circle cx="265" cy="385" r="12" fill="#33ccff" opacity="0.8" filter="url(#furTexture)"/>
          </g>
          
          {/* LARGE FLUFFY BODY - wide and round */}
          <g id="torso">
            {/* Main body - very large and round */}
            <ellipse cx="200" cy="300" rx="110" ry="120" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="200" cy="300" rx="110" ry="120" fill="url(#furHighlight)" opacity="0.7"/>
            
            {/* Body shading for depth */}
            <ellipse cx="200" cy="330" rx="80" ry="85" fill="url(#darkTeal)"/>
            
            {/* Lots of visible fur tufts all over the body */}
            <circle cx="110" cy="250" r="18" fill="#55ddff" opacity="0.9" filter="url(#furTexture)"/>
            <circle cx="290" cy="250" r="18" fill="#55ddff" opacity="0.9" filter="url(#furTexture)"/>
            <circle cx="130" cy="290" r="20" fill="#44ccee" opacity="0.85" filter="url(#furTexture)"/>
            <circle cx="270" cy="290" r="20" fill="#44ccee" opacity="0.85" filter="url(#furTexture)"/>
            <circle cx="105" cy="330" r="16" fill="#33ccff" opacity="0.8" filter="url(#furTexture)"/>
            <circle cx="295" cy="330" r="16" fill="#33ccff" opacity="0.8" filter="url(#furTexture)"/>
            <circle cx="120" cy="370" r="14" fill="#55ddff" opacity="0.75" filter="url(#furTexture)"/>
            <circle cx="280" cy="370" r="14" fill="#55ddff" opacity="0.75" filter="url(#furTexture)"/>
            <circle cx="160" cy="350" r="15" fill="#44ccee" opacity="0.7" filter="url(#furTexture)"/>
            <circle cx="240" cy="350" r="15" fill="#44ccee" opacity="0.7" filter="url(#furTexture)"/>
          </g>
          
          {/* LEFT ARM - fluffy and rounded */}
          <g id="left-arm" transform={`rotate(${leftArmRotate} 105 270)`} style={{ transformOrigin: "105px 270px", transition: "transform 0.3s ease-out" }}>
            <ellipse cx="105" cy="285" rx="32" ry="55" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="105" cy="285" rx="32" ry="55" fill="url(#furHighlight)" opacity="0.6"/>
            
            {/* Hand/paw */}
            <ellipse cx="100" cy="345" rx="28" ry="25" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="100" cy="345" rx="28" ry="25" fill="url(#furHighlight)" opacity="0.5"/>
            
            {/* Arm fur tufts */}
            <circle cx="85" cy="270" r="12" fill="#55ddff" opacity="0.85" filter="url(#furTexture)"/>
            <circle cx="125" cy="305" r="10" fill="#44ccee" opacity="0.8" filter="url(#furTexture)"/>
            <circle cx="80" cy="320" r="11" fill="#33ccff" opacity="0.75" filter="url(#furTexture)"/>
          </g>
          
          {/* RIGHT ARM - fluffy and rounded */}
          <g id="right-arm" transform={`rotate(${rightArmRotate} 295 270)`} style={{ transformOrigin: "295px 270px", transition: "transform 0.3s ease-out" }}>
            <ellipse cx="295" cy="285" rx="32" ry="55" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="295" cy="285" rx="32" ry="55" fill="url(#furHighlight)" opacity="0.6"/>
            
            {/* Hand/paw */}
            <ellipse cx="300" cy="345" rx="28" ry="25" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="300" cy="345" rx="28" ry="25" fill="url(#furHighlight)" opacity="0.5"/>
            
            {/* Arm fur tufts */}
            <circle cx="315" cy="270" r="12" fill="#55ddff" opacity="0.85" filter="url(#furTexture)"/>
            <circle cx="275" cy="305" r="10" fill="#44ccee" opacity="0.8" filter="url(#furTexture)"/>
            <circle cx="320" cy="320" r="11" fill="#33ccff" opacity="0.75" filter="url(#furTexture)"/>
          </g>
          
          {/* LARGE FLUFFY HEAD */}
          <g id="head">
            <circle cx="200" cy="185" r="90" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <circle cx="200" cy="185" r="90" fill="url(#furHighlight)" opacity="0.7"/>
            
            {/* Head fur tufts */}
            <circle cx="125" cy="150" r="15" fill="#55ddff" opacity="0.9" filter="url(#furTexture)"/>
            <circle cx="275" cy="150" r="15" fill="#55ddff" opacity="0.9" filter="url(#furTexture)"/>
            <circle cx="140" cy="210" r="12" fill="#44ccee" opacity="0.8" filter="url(#furTexture)"/>
            <circle cx="260" cy="210" r="12" fill="#44ccee" opacity="0.8" filter="url(#furTexture)"/>
            <circle cx="115" cy="185" r="13" fill="#33ccff" opacity="0.85" filter="url(#furTexture)"/>
            <circle cx="285" cy="185" r="13" fill="#33ccff" opacity="0.85" filter="url(#furTexture)"/>
          </g>
          
          {/* PROMINENT HORNS - larger and more visible */}
          <g id="horns">
            {/* Left horn */}
            <path 
              d="M 125,115 Q 118,95 112,75 Q 108,60 105,45 L 112,48 Q 118,58 122,73 Q 126,88 128,103 Z" 
              fill="#ff9944" 
              stroke="#dd6622" 
              strokeWidth="3"
            />
            <ellipse cx="106" cy="43" rx="7" ry="9" fill="#ffcc88" opacity="0.9"/>
            <circle cx="120" cy="85" r="6" fill="#ffaa55" opacity="0.7"/>
            
            {/* Right horn */}
            <path 
              d="M 275,115 Q 282,95 288,75 Q 292,60 295,45 L 288,48 Q 282,58 278,73 Q 274,88 272,103 Z" 
              fill="#ff9944" 
              stroke="#dd6622" 
              strokeWidth="3"
            />
            <ellipse cx="294" cy="43" rx="7" ry="9" fill="#ffcc88" opacity="0.9"/>
            <circle cx="280" cy="85" r="6" fill="#ffaa55" opacity="0.7"/>
          </g>
          
          {/* FACIAL FEATURES */}
          <g id="face">
            {/* Large friendly eyes */}
            <ellipse fill="#FFFFFF" cx="165" cy="175" rx="28" ry="32" />
            <ellipse fill="#FFFFFF" cx="235" cy="175" rx="28" ry="32" />
            
            {/* Pupils */}
            {!isBlinking && (
              <>
                <circle fill="#000000" cx="165" cy="178" r="16">
                  <animate attributeName="cy" values="178;180;178" dur="3s" repeatCount="indefinite"/>
                </circle>
                <circle fill="#000000" cx="235" cy="178" r="16">
                  <animate attributeName="cy" values="178;180;178" dur="3s" repeatCount="indefinite"/>
                </circle>
                {/* Eye shine - multiple highlights for expressiveness */}
                <circle fill="#ffffff" cx="160" cy="172" r="6" opacity="1"/>
                <circle fill="#ffffff" cx="230" cy="172" r="6" opacity="1"/>
                <circle fill="#ffffff" cx="170" cy="182" r="3" opacity="0.8"/>
                <circle fill="#ffffff" cx="240" cy="182" r="3" opacity="0.8"/>
              </>
            )}
            {isBlinking && (
              <>
                <line x1="137" y1="175" x2="193" y2="175" stroke="#000" strokeWidth="6" strokeLinecap="round"/>
                <line x1="207" y1="175" x2="263" y2="175" stroke="#000" strokeWidth="6" strokeLinecap="round"/>
              </>
            )}
            
            {/* Expressive eyebrows */}
            <g transform={`rotate(${eyebrowRotateLeft} 155 155)`} style={{ transformOrigin: "155px 155px", transition: "transform 0.3s ease-out" }}>
              <path 
                d="M140,150 Q155,140 170,147" 
                stroke="#006688" 
                strokeWidth="7" 
                strokeLinecap="round" 
                fill="none"
              />
            </g>
            <g transform={`rotate(${eyebrowRotateRight} 245 155)`} style={{ transformOrigin: "245px 155px", transition: "transform 0.3s ease-out" }}>
              <path 
                d="M230,147 Q245,140 260,150" 
                stroke="#006688" 
                strokeWidth="7" 
                strokeLinecap="round" 
                fill="none"
              />
            </g>
            
            {/* Nose - pink and round */}
            <ellipse fill="#ff6b9d" cx="200" cy="210" rx="16" ry="13">
              <animate attributeName="ry" values="13;14;13" dur="3s" repeatCount="indefinite"/>
            </ellipse>
            <ellipse fill="#ffffff" cx="196" cy="207" rx="5" ry="6" opacity="0.9"/>
            
            {/* TOOTHY GRIN - friendly teeth showing */}
            <path 
              d={mouthPath}
              stroke="#006688" 
              strokeWidth="7" 
              strokeLinecap="round" 
              fill="none"
            />
            
            {/* Open mouth with visible teeth when happy/celebrating */}
            {(state === "happy" || state === "celebrating") && (
              <g id="teeth">
                {/* Mouth opening */}
                <ellipse cx="200" cy="253" rx="35" ry="18" fill="#884466" opacity="0.6"/>
                
                {/* Upper teeth */}
                <rect x="175" y="242" width="12" height="16" rx="2" fill="#ffffff" opacity="0.95"/>
                <rect x="190" y="240" width="14" height="18" rx="2" fill="#ffffff" opacity="0.95"/>
                <rect x="207" y="242" width="12" height="16" rx="2" fill="#ffffff" opacity="0.95"/>
                
                {/* Lower teeth */}
                <rect x="182" y="258" width="11" height="14" rx="2" fill="#ffffff" opacity="0.9"/>
                <rect x="196" y="260" width="13" height="12" rx="2" fill="#ffffff" opacity="0.9"/>
                <rect x="212" y="258" width="11" height="14" rx="2" fill="#ffffff" opacity="0.9"/>
                
                {/* Tongue peeking */}
                <ellipse cx="200" cy="263" rx="15" ry="8" fill="#ff88aa" opacity="0.8"/>
              </g>
            )}
          </g>
          
          {/* CHEF HAT - positioned on top with better fit */}
          <g id="chef-hat">
            {/* Hat band/rim */}
            <ellipse cx="200" cy="110" rx="75" ry="20" fill="#FFFFFF" stroke="#e0e0e0" strokeWidth="3"/>
            <ellipse cx="200" cy="108" rx="75" ry="18" fill="#f8f8f8"/>
            
            {/* Puffy top of hat - large and billowy */}
            <path 
              fill="#FFFFFF" 
              stroke="#e0e0e0"
              strokeWidth="3"
              d="M 130,110 Q 125,85 132,60 Q 142,38 160,25 Q 180,15 200,12 Q 220,15 240,25 Q 258,38 268,60 Q 275,85 270,110 Z"
            />
            
            {/* Hat texture and folds */}
            <path d="M 145,95 Q 150,75 155,95" stroke="#e0e0e0" strokeWidth="2" fill="none" opacity="0.6"/>
            <path d="M 170,90 Q 175,65 180,90" stroke="#e0e0e0" strokeWidth="2" fill="none" opacity="0.6"/>
            <path d="M 200,88 Q 205,60 210,88" stroke="#e0e0e0" strokeWidth="2" fill="none" opacity="0.6"/>
            <path d="M 230,90 Q 235,65 240,90" stroke="#e0e0e0" strokeWidth="2" fill="none" opacity="0.6"/>
            
            {/* Hat highlights - puffy appearance */}
            <ellipse cx="175" cy="55" rx="30" ry="25" fill="#ffffff" opacity="0.6"/>
            <ellipse cx="225" cy="60" rx="25" ry="20" fill="#ffffff" opacity="0.4"/>
            <circle cx="200" cy="40" r="18" fill="#ffffff" opacity="0.5"/>
          </g>
          
        </g>
      </svg>
    </div>
  );
}
