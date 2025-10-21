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
    ? "M180,225 Q200,245 220,225"
    : state === "confused"
    ? "M180,230 Q200,225 220,230"
    : "M180,225 Q200,235 220,225";

  const eyebrowOpacity = state === "confused" ? 1 : 0.7;
  const armRotateRight = animationState === "reaching" ? 25 : animationState === "tossing" ? 45 : 0;
  const armRotateLeft = animationState === "tossing" ? -10 : 0;

  return (
    <div className={cn("relative flex flex-col items-center transition-all duration-300", className)} data-testid="chef-jadoo">
      <svg id="chef-jadoo" className={cn(animationClass, "w-96 h-96 drop-shadow-2xl")} viewBox="0 0 400 450">
        <defs>
          {/* Furry texture filter */}
          <filter id="furTexture" x="-50%" y="-50%" width="200%" height="200%">
            <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="4" seed="2" result="noise"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
          
          {/* Soft shadow */}
          <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="8" />
            <feOffset dx="0" dy="8" result="offsetblur" />
            <feFlood floodColor="#000" floodOpacity="0.35"/>
            <feComposite in2="offsetblur" operator="in"/>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          {/* Body gradient with lighting */}
          <radialGradient id="bodyGradient" cx="35%" cy="30%">
            <stop offset="0%" stopColor="#33ccff" />
            <stop offset="40%" stopColor="#00aadd" />
            <stop offset="70%" stopColor="#008dc9" />
            <stop offset="100%" stopColor="#006b99" />
          </radialGradient>
          
          {/* Fur highlight gradient */}
          <radialGradient id="furHighlight" cx="30%" cy="25%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6"/>
            <stop offset="40%" stopColor="#ffffff" stopOpacity="0.2"/>
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0"/>
          </radialGradient>
          
          {/* Darker shading */}
          <radialGradient id="darkShading" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#0072a1" stopOpacity="0"/>
            <stop offset="70%" stopColor="#0072a1" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#005580" stopOpacity="0.7"/>
          </radialGradient>
        </defs>
        
        <g filter="url(#softShadow)">
          {/* Round head with fur texture */}
          <g id="head">
            <ellipse cx="200" cy="180" rx="60" ry="70" fill="url(#bodyGradient)" filter="url(#furTexture)"/>
            <ellipse cx="200" cy="180" rx="60" ry="70" fill="url(#furHighlight)" />
            
            {/* Fur tufts on head */}
            <circle cx="155" cy="135" r="8" fill="#008dc9" opacity="0.8"/>
            <circle cx="148" cy="142" r="6" fill="#008dc9" opacity="0.7"/>
            <circle cx="245" cy="135" r="8" fill="#008dc9" opacity="0.8"/>
            <circle cx="252" cy="142" r="6" fill="#008dc9" opacity="0.7"/>
          </g>
          
          {/* Pear-shaped body with texture */}
          <g id="body" className="origin-center">
            <path
              fill="url(#bodyGradient)"
              filter="url(#furTexture)"
              d="M 110,240 Q 105,220 110,205 Q 108,185 120,170 Q 135,155 155,148 Q 180,143 200,143 Q 220,143 245,148 Q 265,155 280,170 Q 292,185 290,205 Q 295,220 290,240 Q 295,265 285,285 Q 275,305 260,320 Q 240,335 215,340 Q 195,342 175,338 Q 150,333 130,315 Q 115,295 112,275 Q 108,255 110,240 Z"
            />
            <path
              fill="url(#furHighlight)"
              d="M 110,240 Q 105,220 110,205 Q 108,185 120,170 Q 135,155 155,148 Q 180,143 200,143 Q 220,143 245,148 Q 265,155 280,170 Q 292,185 290,205 Q 295,220 290,240 Q 295,265 285,285 Q 275,305 260,320 Q 240,335 215,340 Q 195,342 175,338 Q 150,333 130,315 Q 115,295 112,275 Q 108,255 110,240 Z"
            />
            <ellipse cx="160" cy="220" rx="25" ry="35" fill="url(#darkShading)"/>
          </g>
          
          {/* Left arm with animation */}
          <g id="left-arm" transform={`rotate(${armRotateLeft} 130 230)`} style={{ transformOrigin: "130px 230px", transition: "transform 0.3s ease-out" }}>
            <ellipse cx="130" cy="245" rx="32" ry="55" fill="url(#bodyGradient)" filter="url(#furTexture)"/>
            <ellipse cx="130" cy="245" rx="32" ry="55" fill="url(#furHighlight)" opacity="0.5"/>
            <path fill="url(#darkShading)" d="M 105,245 Q 102,265 105,285 Q 108,275 110,265 Q 108,255 105,245 Z"/>
            
            {/* Fur tufts */}
            <circle cx="110" cy="235" r="5" fill="#008dc9" opacity="0.6"/>
            <circle cx="115" cy="270" r="4" fill="#008dc9" opacity="0.6"/>
          </g>
          
          {/* Right arm with animation */}
          <g id="right-arm" transform={`rotate(${armRotateRight} 270 230)`} style={{ transformOrigin: "270px 230px", transition: "transform 0.3s ease-out" }}>
            <ellipse cx="270" cy="245" rx="32" ry="55" fill="url(#bodyGradient)" filter="url(#furTexture)"/>
            <ellipse cx="270" cy="245" rx="32" ry="55" fill="url(#furHighlight)" opacity="0.5"/>
            <path fill="url(#darkShading)" d="M 295,245 Q 298,265 295,285 Q 292,275 290,265 Q 292,255 295,245 Z"/>
            
            {/* Fur tufts */}
            <circle cx="290" cy="235" r="5" fill="#008dc9" opacity="0.6"/>
            <circle cx="285" cy="270" r="4" fill="#008dc9" opacity="0.6"/>
          </g>
          
          {/* Left foot with shadow */}
          <g id="left-foot">
            <ellipse cx="150" cy="385" rx="42" ry="52" fill="url(#bodyGradient)" filter="url(#furTexture)"/>
            <ellipse cx="150" cy="385" rx="42" ry="52" fill="url(#furHighlight)" opacity="0.4"/>
            <ellipse cx="150" cy="415" rx="44" ry="27" fill="#005580" opacity="0.4"/>
            <path fill="url(#darkShading)" d="M 115,385 Q 112,405 115,425 Q 120,415 123,405 Q 120,395 115,385 Z"/>
            
            {/* Toes */}
            <circle cx="135" cy="420" r="6" fill="#0072a1" opacity="0.5"/>
            <circle cx="150" cy="422" r="6" fill="#0072a1" opacity="0.5"/>
            <circle cx="165" cy="420" r="6" fill="#0072a1" opacity="0.5"/>
          </g>
          
          {/* Right foot with shadow */}
          <g id="right-foot">
            <ellipse cx="260" cy="385" rx="42" ry="52" fill="url(#bodyGradient)" filter="url(#furTexture)"/>
            <ellipse cx="260" cy="385" rx="42" ry="52" fill="url(#furHighlight)" opacity="0.4"/>
            <ellipse cx="260" cy="415" rx="44" ry="27" fill="#005580" opacity="0.4"/>
            <path fill="url(#darkShading)" d="M 295,385 Q 298,405 295,425 Q 290,415 287,405 Q 290,395 295,385 Z"/>
            
            {/* Toes */}
            <circle cx="245" cy="420" r="6" fill="#0072a1" opacity="0.5"/>
            <circle cx="260" cy="422" r="6" fill="#0072a1" opacity="0.5"/>
            <circle cx="275" cy="420" r="6" fill="#0072a1" opacity="0.5"/>
          </g>
          
          {/* Facial features */}
          <g id="chef-face">
            {/* Eyes */}
            <ellipse fill="#FFFFFF" cx="175" cy="168" rx="26" ry="34" />
            <ellipse fill="#FFFFFF" cx="225" cy="168" rx="26" ry="34" />
            
            {/* Eye highlights */}
            <ellipse fill="#ffffff" cx="170" cy="162" rx="8" ry="10" opacity="0.8"/>
            <ellipse fill="#ffffff" cx="220" cy="162" rx="8" ry="10" opacity="0.8"/>
            
            {/* Pupils - cross-eyed and blinking */}
            {!isBlinking && (
              <>
                <circle fill="#000000" cx="178" cy="165" r="12">
                  <animate attributeName="cy" values="165;167;165" dur="3s" repeatCount="indefinite"/>
                </circle>
                <circle fill="#000000" cx="222" cy="165" r="12">
                  <animate attributeName="cy" values="165;167;165" dur="3s" repeatCount="indefinite"/>
                </circle>
                {/* Pupil highlights */}
                <circle fill="#ffffff" cx="182" cy="162" r="4" opacity="0.9"/>
                <circle fill="#ffffff" cx="226" cy="162" r="4" opacity="0.9"/>
              </>
            )}
            {isBlinking && (
              <>
                <line x1="150" y1="168" x2="200" y2="168" stroke="#000" strokeWidth="4" strokeLinecap="round"/>
                <line x1="200" y1="168" x2="250" y2="168" stroke="#000" strokeWidth="4" strokeLinecap="round"/>
              </>
            )}
            
            {/* Eyebrows */}
            <path 
              d="M155,145 Q163,138 172,142" 
              stroke="#231f20" 
              strokeWidth="7" 
              strokeLinecap="round" 
              fill="none"
              opacity={eyebrowOpacity}
              className="transition-opacity duration-300"
            />
            <path 
              d="M228,142 Q237,138 245,145" 
              stroke="#231f20" 
              strokeWidth="7" 
              strokeLinecap="round" 
              fill="none"
              opacity={eyebrowOpacity}
              className="transition-opacity duration-300"
            />
            
            {/* Orange nose */}
            <circle fill="#f36e21" cx="200" cy="195" r="16">
              <animate attributeName="r" values="16;17;16" dur="3s" repeatCount="indefinite"/>
            </circle>
            <ellipse fill="#ffffff" cx="197" cy="192" rx="5" ry="6" opacity="0.7"/>
            
            {/* Mouth */}
            <path 
              d={mouthPath}
              stroke="#231f20" 
              strokeWidth="7" 
              strokeLinecap="round" 
              fill="none"
              className="transition-all duration-300"
            />
          </g>
          
          {/* Chef hat */}
          <g id="chef-hat">
            <path 
              fill="#FFFFFF" 
              stroke="#e0e0e0"
              strokeWidth="2"
              d="M 160,140 Q 155,118 162,98 Q 168,82 184,74 Q 200,70 216,74 Q 232,82 238,98 Q 245,118 240,140 Q 235,152 224,156 Q 213,159 202,156 Q 191,152 180,156 Q 169,159 160,152 Z"
              filter="url(#furTexture)"
            />
            <ellipse cx="200" cy="148" rx="54" ry="16" fill="#FFFFFF" stroke="#e0e0e0" strokeWidth="2"/>
            
            {/* Hat highlights */}
            <ellipse cx="185" cy="110" rx="20" ry="15" fill="#ffffff" opacity="0.4"/>
            <path d="M 175,145 Q 200,142 225,145" stroke="#e0e0e0" strokeWidth="1" opacity="0.5"/>
          </g>
        </g>
      </svg>
    </div>
  );
}
