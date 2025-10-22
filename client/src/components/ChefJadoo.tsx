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
    ? "M170,240 Q200,260 230,240"
    : state === "confused"
    ? "M170,245 Q200,240 230,245"
    : "M170,240 Q200,250 230,240";

  const eyebrowRotateLeft = state === "confused" ? -10 : 0;
  const eyebrowRotateRight = state === "confused" ? 10 : 0;
  
  const rightArmRotate = animationState === "reaching" ? -30 : animationState === "tossing" ? -60 : 0;
  const leftArmRotate = animationState === "tossing" ? 15 : 0;

  return (
    <div className={cn("relative flex flex-col items-center transition-all duration-300", className)} data-testid="chef-jadoo">
      <svg id="chef-jadoo" className={cn(animationClass, "w-96 h-96 drop-shadow-2xl")} viewBox="0 0 400 500">
        <defs>
          {/* Furry texture filter */}
          <filter id="furTexture" x="-50%" y="-50%" width="200%" height="200%">
            <feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="3" seed="5" result="noise"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
          
          {/* Soft shadow */}
          <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
            <feOffset dx="0" dy="4" result="offsetblur" />
            <feFlood floodColor="#000" floodOpacity="0.3"/>
            <feComposite in2="offsetblur" operator="in"/>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          {/* Teal fur gradient */}
          <radialGradient id="tealFur" cx="40%" cy="30%">
            <stop offset="0%" stopColor="#66ddff" />
            <stop offset="50%" stopColor="#00bfdd" />
            <stop offset="100%" stopColor="#0099bb" />
          </radialGradient>
          
          {/* Darker teal for shading */}
          <radialGradient id="darkTeal" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#00aacc" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#006688" stopOpacity="0.8"/>
          </radialGradient>
          
          {/* Highlight gradient */}
          <radialGradient id="furHighlight" cx="30%" cy="20%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7"/>
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.2"/>
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0"/>
          </radialGradient>
        </defs>
        
        <g filter="url(#softShadow)">
          
          {/* LEGS - positioned at bottom */}
          
          {/* Left Leg */}
          <g id="left-leg">
            {/* Upper leg (thigh) */}
            <ellipse cx="160" cy="380" rx="28" ry="50" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="160" cy="380" rx="28" ry="50" fill="url(#furHighlight)" opacity="0.5"/>
            
            {/* Lower leg (calf/foot) */}
            <ellipse cx="155" cy="440" rx="32" ry="45" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="155" cy="440" rx="32" ry="45" fill="url(#furHighlight)" opacity="0.4"/>
            
            {/* Foot shadow */}
            <ellipse cx="155" cy="470" rx="35" ry="15" fill="#005580" opacity="0.4"/>
            
            {/* Toes */}
            <circle cx="140" cy="475" r="7" fill="#0099bb" opacity="0.6"/>
            <circle cx="155" cy="477" r="7" fill="#0099bb" opacity="0.6"/>
            <circle cx="170" cy="475" r="7" fill="#0099bb" opacity="0.6"/>
          </g>
          
          {/* Right Leg */}
          <g id="right-leg">
            {/* Upper leg (thigh) */}
            <ellipse cx="240" cy="380" rx="28" ry="50" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="240" cy="380" rx="28" ry="50" fill="url(#furHighlight)" opacity="0.5"/>
            
            {/* Lower leg (calf/foot) */}
            <ellipse cx="245" cy="440" rx="32" ry="45" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="245" cy="440" rx="32" ry="45" fill="url(#furHighlight)" opacity="0.4"/>
            
            {/* Foot shadow */}
            <ellipse cx="245" cy="470" rx="35" ry="15" fill="#005580" opacity="0.4"/>
            
            {/* Toes */}
            <circle cx="230" cy="475" r="7" fill="#0099bb" opacity="0.6"/>
            <circle cx="245" cy="477" r="7" fill="#0099bb" opacity="0.6"/>
            <circle cx="260" cy="475" r="7" fill="#0099bb" opacity="0.6"/>
          </g>
          
          {/* TORSO - stocky body */}
          <g id="torso">
            {/* Main body shape - rounded rectangle/barrel shape */}
            <ellipse cx="200" cy="300" rx="75" ry="95" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="200" cy="300" rx="75" ry="95" fill="url(#furHighlight)" opacity="0.6"/>
            
            {/* Belly shading */}
            <ellipse cx="200" cy="320" rx="55" ry="65" fill="url(#darkTeal)"/>
            
            {/* Fur details on body */}
            <circle cx="145" cy="270" r="8" fill="#00aacc" opacity="0.5"/>
            <circle cx="255" cy="270" r="8" fill="#00aacc" opacity="0.5"/>
          </g>
          
          {/* LEFT ARM - articulated */}
          <g id="left-arm" transform={`rotate(${leftArmRotate} 130 280)`} style={{ transformOrigin: "130px 280px", transition: "transform 0.3s ease-out" }}>
            {/* Upper arm (shoulder to elbow) */}
            <ellipse cx="130" cy="290" rx="24" ry="45" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="130" cy="290" rx="24" ry="45" fill="url(#furHighlight)" opacity="0.5"/>
            
            {/* Forearm and hand */}
            <ellipse cx="125" cy="345" rx="22" ry="35" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="125" cy="345" rx="22" ry="35" fill="url(#furHighlight)" opacity="0.4"/>
            
            {/* Hand/paw */}
            <ellipse cx="120" cy="385" rx="20" ry="18" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <circle cx="112" cy="395" r="6" fill="#0099bb" opacity="0.6"/>
            <circle cx="120" cy="397" r="6" fill="#0099bb" opacity="0.6"/>
            <circle cx="128" cy="395" r="6" fill="#0099bb" opacity="0.6"/>
          </g>
          
          {/* RIGHT ARM - articulated */}
          <g id="right-arm" transform={`rotate(${rightArmRotate} 270 280)`} style={{ transformOrigin: "270px 280px", transition: "transform 0.3s ease-out" }}>
            {/* Upper arm (shoulder to elbow) */}
            <ellipse cx="270" cy="290" rx="24" ry="45" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="270" cy="290" rx="24" ry="45" fill="url(#furHighlight)" opacity="0.5"/>
            
            {/* Forearm and hand */}
            <ellipse cx="275" cy="345" rx="22" ry="35" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <ellipse cx="275" cy="345" rx="22" ry="35" fill="url(#furHighlight)" opacity="0.4"/>
            
            {/* Hand/paw */}
            <ellipse cx="280" cy="385" rx="20" ry="18" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <circle cx="272" cy="395" r="6" fill="#0099bb" opacity="0.6"/>
            <circle cx="280" cy="397" r="6" fill="#0099bb" opacity="0.6"/>
            <circle cx="288" cy="395" r="6" fill="#0099bb" opacity="0.6"/>
          </g>
          
          {/* HEAD - large and round */}
          <g id="head">
            <circle cx="200" cy="180" r="80" fill="url(#tealFur)" filter="url(#furTexture)"/>
            <circle cx="200" cy="180" r="80" fill="url(#furHighlight)" opacity="0.6"/>
            
            {/* Cheek spots/freckles */}
            <circle cx="140" cy="200" r="5" fill="#66ddff" opacity="0.7"/>
            <circle cx="148" cy="208" r="4" fill="#66ddff" opacity="0.6"/>
            <circle cx="260" cy="200" r="5" fill="#66ddff" opacity="0.7"/>
            <circle cx="252" cy="208" r="4" fill="#66ddff" opacity="0.6"/>
          </g>
          
          {/* HORNS - small monster horns poking through hat */}
          <g id="horns">
            {/* Left horn */}
            <path 
              d="M 135,120 Q 132,105 128,95 Q 125,85 120,80 L 125,82 Q 130,88 133,98 Q 136,108 137,118 Z" 
              fill="#ff9944" 
              stroke="#dd7733" 
              strokeWidth="2"
            />
            <ellipse cx="122" cy="78" rx="5" ry="6" fill="#ffbb77" opacity="0.8"/>
            
            {/* Right horn */}
            <path 
              d="M 265,120 Q 268,105 272,95 Q 275,85 280,80 L 275,82 Q 270,88 267,98 Q 264,108 263,118 Z" 
              fill="#ff9944" 
              stroke="#dd7733" 
              strokeWidth="2"
            />
            <ellipse cx="278" cy="78" rx="5" ry="6" fill="#ffbb77" opacity="0.8"/>
          </g>
          
          {/* FACIAL FEATURES */}
          <g id="face">
            {/* Eyes - large and expressive */}
            <ellipse fill="#FFFFFF" cx="170" cy="180" rx="24" ry="28" />
            <ellipse fill="#FFFFFF" cx="230" cy="180" rx="24" ry="28" />
            
            {/* Pupils */}
            {!isBlinking && (
              <>
                <circle fill="#000000" cx="170" cy="182" r="14">
                  <animate attributeName="cy" values="182;184;182" dur="3s" repeatCount="indefinite"/>
                </circle>
                <circle fill="#000000" cx="230" cy="182" r="14">
                  <animate attributeName="cy" values="182;184;182" dur="3s" repeatCount="indefinite"/>
                </circle>
                {/* Eye shine */}
                <circle fill="#ffffff" cx="166" cy="177" r="5" opacity="1"/>
                <circle fill="#ffffff" cx="226" cy="177" r="5" opacity="1"/>
                <circle fill="#ffffff" cx="174" cy="186" r="3" opacity="0.8"/>
                <circle fill="#ffffff" cx="234" cy="186" r="3" opacity="0.8"/>
              </>
            )}
            {isBlinking && (
              <>
                <line x1="146" y1="180" x2="194" y2="180" stroke="#000" strokeWidth="5" strokeLinecap="round"/>
                <line x1="206" y1="180" x2="254" y2="180" stroke="#000" strokeWidth="5" strokeLinecap="round"/>
              </>
            )}
            
            {/* Eyebrows - expressive */}
            <g transform={`rotate(${eyebrowRotateLeft} 160 160)`} style={{ transformOrigin: "160px 160px", transition: "transform 0.3s ease-out" }}>
              <path 
                d="M150,155 Q160,148 170,152" 
                stroke="#005580" 
                strokeWidth="6" 
                strokeLinecap="round" 
                fill="none"
                className="transition-all duration-300"
              />
            </g>
            <g transform={`rotate(${eyebrowRotateRight} 240 160)`} style={{ transformOrigin: "240px 160px", transition: "transform 0.3s ease-out" }}>
              <path 
                d="M230,152 Q240,148 250,155" 
                stroke="#005580" 
                strokeWidth="6" 
                strokeLinecap="round" 
                fill="none"
                className="transition-all duration-300"
              />
            </g>
            
            {/* Snout area - slight muzzle */}
            <ellipse cx="200" cy="215" rx="35" ry="25" fill="url(#tealFur)" filter="url(#furTexture)" opacity="0.6"/>
            
            {/* Nose - orange/pink */}
            <ellipse fill="#ff6b9d" cx="200" cy="218" rx="14" ry="11">
              <animate attributeName="ry" values="11;12;11" dur="3s" repeatCount="indefinite"/>
            </ellipse>
            <ellipse fill="#ffffff" cx="197" cy="215" rx="4" ry="5" opacity="0.8"/>
            
            {/* Mouth */}
            <path 
              d={mouthPath}
              stroke="#005580" 
              strokeWidth="6" 
              strokeLinecap="round" 
              fill="none"
              className="transition-all duration-300"
            />
            
            {/* Tongue (when happy/celebrating) */}
            {(state === "happy" || state === "celebrating") && (
              <ellipse cx="200" cy="255" rx="12" ry="8" fill="#ff6b9d" opacity="0.8"/>
            )}
          </g>
          
          {/* CHEF HAT - positioned ON TOP of head */}
          <g id="chef-hat">
            {/* Hat band/rim - sits on top of head */}
            <ellipse cx="200" cy="125" rx="65" ry="18" fill="#FFFFFF" stroke="#e8e8e8" strokeWidth="2"/>
            
            {/* Puffy top of hat */}
            <path 
              fill="#FFFFFF" 
              stroke="#e8e8e8"
              strokeWidth="2"
              d="M 140,125 Q 138,100 145,80 Q 155,62 175,55 Q 190,52 200,52 Q 210,52 225,55 Q 245,62 255,80 Q 262,100 260,125 Z"
            />
            
            {/* Hat folds/wrinkles */}
            <path d="M 155,110 Q 160,95 165,110" stroke="#e8e8e8" strokeWidth="2" fill="none" opacity="0.5"/>
            <path d="M 185,105 Q 190,88 195,105" stroke="#e8e8e8" strokeWidth="2" fill="none" opacity="0.5"/>
            <path d="M 215,105 Q 220,88 225,105" stroke="#e8e8e8" strokeWidth="2" fill="none" opacity="0.5"/>
            
            {/* Hat highlights */}
            <ellipse cx="180" cy="80" rx="25" ry="20" fill="#ffffff" opacity="0.5"/>
            <ellipse cx="220" cy="85" rx="20" ry="15" fill="#ffffff" opacity="0.3"/>
          </g>
          
        </g>
      </svg>
    </div>
  );
}
