import { cn } from "@/lib/utils";
import SvgIcon from "./SvgIcon";

interface KitchenBackdropProps {
  className?: string;
}

export default function KitchenBackdrop({ className }: KitchenBackdropProps) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)} data-testid="kitchen-backdrop">
      <svg viewBox="0 0 1200 800" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="tilePattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
            <rect width="60" height="60" fill="#ffd54f"/>
            <rect width="58" height="58" x="1" y="1" fill="#ffeb3b"/>
          </pattern>
        </defs>
        
        <rect width="1200" height="800" fill="#9c27b0"/>
        
        <rect y="650" width="1200" height="150" fill="url(#tilePattern)"/>
        
        <g id="left-shelf">
          <rect x="50" y="150" width="280" height="25" fill="#8e24aa" stroke="#7b1fa2" strokeWidth="3"/>
          <rect x="60" y="175" width="10" height="120" fill="#7b1fa2"/>
          <rect x="310" y="175" width="10" height="120" fill="#7b1fa2"/>
          
          <g transform="translate(80, 120)">
            <circle cx="0" cy="0" r="20" fill="#ff6347"/>
            <circle cx="-3" cy="-3" r="3" fill="#fff" opacity="0.6"/>
          </g>
          
          <g transform="translate(130, 115)">
            <ellipse cx="0" cy="0" rx="18" ry="22" fill="#2ecc71"/>
            <ellipse cx="0" cy="-8" rx="12" ry="8" fill="#27ae60"/>
          </g>
          
          <g transform="translate(180, 125)">
            <circle cx="0" cy="0" r="18" fill="#3498db"/>
            <circle cx="0" cy="0" r="10" fill="#000"/>
          </g>
          
          <g transform="translate(230, 120)">
            <path d="M-15,0 Q-10,-20 0,-15 Q10,-20 15,0 Q10,5 0,3 Q-10,5 -15,0 Z" fill="#e91e63"/>
          </g>
          
          <g transform="translate(280, 115)">
            <rect x="-12" y="-18" width="24" height="36" rx="3" fill="#8b4513"/>
            <ellipse cx="0" cy="-20" rx="14" ry="6" fill="#a0522d"/>
          </g>
        </g>
        
        <g id="middle-shelf">
          <rect x="450" y="200" width="300" height="25" fill="#8e24aa" stroke="#7b1fa2" strokeWidth="3"/>
          <rect x="460" y="225" width="10" height="150" fill="#7b1fa2"/>
          <rect x="730" y="225" width="10" height="150" fill="#7b1fa2"/>
          
          <g transform="translate(490, 165)">
            <ellipse cx="0" cy="0" rx="20" ry="25" fill="#daa520"/>
            <circle cx="-5" cy="-8" r="3" fill="#ffd700"/>
          </g>
          
          <g transform="translate(545, 170)">
            <circle cx="0" cy="0" r="22" fill="#9b59b6"/>
            <ellipse cx="0" cy="-8" rx="15" ry="8" fill="#8e44ad"/>
            <circle cx="-8" cy="-2" r="2" fill="#fff"/>
          </g>
          
          <g transform="translate(600, 165)">
            <rect x="-8" y="-15" width="16" height="30" fill="#ff9800"/>
            <path d="M-8,-15 L0,-25 L8,-15 Z" fill="#ff6f00"/>
          </g>
          
          <g transform="translate(655, 170)">
            <circle cx="0" cy="0" r="20" fill="#e74c3c"/>
            <path d="M-8,-5 Q-5,-15 0,-12 Q5,-15 8,-5" stroke="#c0392b" strokeWidth="2" fill="none"/>
          </g>
          
          <g transform="translate(710, 165)">
            <path d="M0,-20 Q-15,-10 -12,5 Q-8,15 0,18 Q8,15 12,5 Q15,-10 0,-20 Z" fill="#2ecc71"/>
            <circle cx="-5" cy="0" r="3" fill="#000"/>
            <circle cx="5" cy="0" r="3" fill="#000"/>
          </g>
        </g>
        
        <g id="right-shelf">
          <rect x="870" y="150" width="280" height="25" fill="#8e24aa" stroke="#7b1fa2" strokeWidth="3"/>
          <rect x="880" y="175" width="10" height="120" fill="#7b1fa2"/>
          <rect x="1130" y="175" width="10" height="120" fill="#7b1fa2"/>
          
          <g transform="translate(910, 120)">
            <ellipse cx="0" cy="0" rx="16" ry="20" fill="#87ceeb"/>
            <rect x="-12" y="15" width="24" height="8" fill="#4682b4"/>
          </g>
          
          <g transform="translate(960, 115)">
            <path d="M-18,0 L-10,-15 L-2,0 L6,-15 L14,0 L22,-15 L30,0" stroke="#ff1493" strokeWidth="4" fill="none" strokeLinecap="round"/>
            <circle cx="-10" cy="-15" r="4" fill="#ff1493"/>
          </g>
          
          <g transform="translate(1020, 120)">
            <rect x="-15" y="-12" width="30" height="24" fill="#ffeb3b"/>
            <rect x="-12" y="-9" width="24" height="18" fill="#fdd835"/>
            <circle cx="8" cy="0" r="2" fill="#f57f17"/>
          </g>
          
          <g transform="translate(1080, 115)">
            <ellipse cx="0" cy="0" rx="18" ry="22" fill="#ff6347"/>
            <circle cx="-4" cy="-5" r="2" fill="#fff"/>
          </g>
        </g>
        
        <g id="fridge" transform="translate(50, 350)">
          <rect width="180" height="280" fill="#e1f5fe" stroke="#0288d1" strokeWidth="4" rx="8"/>
          
          <rect x="10" y="10" width="160" height="125" fill="#b3e5fc" stroke="#0288d1" strokeWidth="2" rx="4"/>
          
          <rect x="10" y="145" width="160" height="125" fill="#b3e5fc" stroke="#0288d1" strokeWidth="2" rx="4"/>
          
          <rect x="155" y="60" width="8" height="30" fill="#0288d1" rx="2"/>
          <rect x="155" y="200" width="8" height="30" fill="#0288d1" rx="2"/>
          
          <circle cx="40" cy="40" r="12" fill="#ff9800"/>
          <circle cx="70" cy="50" r="10" fill="#4caf50"/>
          <circle cx="100" cy="45" r="11" fill="#e91e63"/>
          
          <rect x="30" y="165" width="40" height="15" fill="#ffd700"/>
          <rect x="80" y="170" width="35" height="20" fill="#8b4513"/>
        </g>
        
        <g id="window" transform="translate(950, 80)">
          <rect width="180" height="140" fill="#87ceeb" stroke="#7b1fa2" strokeWidth="6" rx="8"/>
          
          <rect x="3" y="3" width="174" height="134" fill="#add8e6" opacity="0.7"/>
          
          <line x1="90" y1="0" x2="90" y2="140" stroke="#7b1fa2" strokeWidth="4"/>
          <line x1="0" y1="70" x2="180" y2="70" stroke="#7b1fa2" strokeWidth="4"/>
          
          <circle cx="50" cy="40" r="20" fill="#fff176" opacity="0.8"/>
          <circle cx="130" cy="100" r="15" fill="#fff" opacity="0.6"/>
          <circle cx="100" cy="110" r="12" fill="#fff" opacity="0.6"/>
        </g>
        
        <g id="wall-decorations">
          <circle cx="400" cy="120" r="8" fill="#ffeb3b"/>
          <circle cx="800" cy="140" r="8" fill="#ff9800"/>
          <circle cx="600" cy="100" r="8" fill="#e91e63"/>
        </g>
        
        <g id="counter-edge" transform="translate(0, 630)">
          <rect width="1200" height="20" fill="#ff9800"/>
          <rect y="20" width="1200" height="5" fill="#f57c00"/>
        </g>
      </svg>
    </div>
  );
}
