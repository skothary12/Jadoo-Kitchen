import { cn } from "@/lib/utils";

interface KitchenBackdropProps {
  className?: string;
}

export default function KitchenBackdrop({ className }: KitchenBackdropProps) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)} data-testid="kitchen-backdrop">
      <svg viewBox="0 0 1200 800" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          {/* Floor tile pattern */}
          <pattern id="floorTiles" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <rect width="80" height="80" fill="#ffd54f"/>
            <rect width="76" height="76" x="2" y="2" fill="#ffeb3b"/>
            <line x1="0" y1="0" x2="80" y2="80" stroke="#f9a825" strokeWidth="1" opacity="0.3"/>
          </pattern>
          
          {/* Wall gradient with lighting */}
          <linearGradient id="wallGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#b39ddb"/>
            <stop offset="50%" stopColor="#9c27b0"/>
            <stop offset="100%" stopColor="#7b1fa2"/>
          </linearGradient>
          
          {/* Counter gradient */}
          <linearGradient id="counterGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffb74d"/>
            <stop offset="50%" stopColor="#ff9800"/>
            <stop offset="100%" stopColor="#f57c00"/>
          </linearGradient>
          
          {/* Wood texture for shelves */}
          <pattern id="woodTexture" patternUnits="userSpaceOnUse" width="100" height="20">
            <rect width="100" height="20" fill="#8e24aa"/>
            <line x1="0" y1="10" x2="100" y2="10" stroke="#7b1fa2" strokeWidth="2" opacity="0.5"/>
            <line x1="0" y1="5" x2="100" y2="5" stroke="#9c27b0" strokeWidth="1" opacity="0.3"/>
            <line x1="0" y1="15" x2="100" y2="15" stroke="#6a1b9a" strokeWidth="1" opacity="0.3"/>
          </pattern>
          
          {/* Glass shine */}
          <radialGradient id="glassShine">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8"/>
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0"/>
          </radialGradient>
        </defs>
        
        {/* Background wall */}
        <rect width="1200" height="650" fill="url(#wallGradient)"/>
        
        {/* Wall pattern decoration */}
        <g opacity="0.15">
          {Array.from({ length: 20 }).map((_, i) => (
            <circle key={i} cx={100 + (i % 10) * 100} cy={100 + Math.floor(i / 10) * 200} r="30" fill="#ffffff"/>
          ))}
        </g>
        
        {/* Floor */}
        <rect y="650" width="1200" height="150" fill="url(#floorTiles)"/>
        
        {/* Floor shadow/depth */}
        <rect y="650" width="1200" height="20" fill="#000" opacity="0.1"/>
        
        {/* Back wall shelving unit */}
        <g id="shelving-unit" transform="translate(200, 100)">
          {/* Shelf backing */}
          <rect x="-10" y="-10" width="820" height="380" fill="#7b1fa2" opacity="0.3" rx="8"/>
          
          {/* Top shelf */}
          <rect y="0" width="800" height="30" fill="url(#woodTexture)" stroke="#7b1fa2" strokeWidth="3" rx="4"/>
          <rect y="30" width="15" height="120" fill="#7b1fa2"/>
          <rect x="785" y="30" width="15" height="120" fill="#7b1fa2"/>
          
          {/* Middle shelf */}
          <rect y="150" width="800" height="30" fill="url(#woodTexture)" stroke="#7b1fa2" strokeWidth="3" rx="4"/>
          <rect y="180" width="15" height="120" fill="#7b1fa2"/>
          <rect x="785" y="180" width="15" height="120" fill="#7b1fa2"/>
          
          {/* Bottom shelf */}
          <rect y="300" width="800" height="30" fill="url(#woodTexture)" stroke="#7b1fa2" strokeWidth="3" rx="4"/>
          
          {/* Ingredients on shelves - Top shelf */}
          <g id="top-shelf-items">
            {/* Tomato */}
            <g transform="translate(50, -25)">
              <circle r="22" fill="#ff6347"/>
              <ellipse cy="-8" rx="10" ry="6" fill="#228b22"/>
              <circle cx="-5" cy="-5" r="5" fill="#ffffff" opacity="0.5"/>
            </g>
            
            {/* Onion */}
            <g transform="translate(150, -30)">
              <ellipse rx="20" ry="26" fill="#daa520"/>
              <path d="M -5,-26 Q 0,-35 5,-26" stroke="#8b4513" strokeWidth="3" fill="#9acd32"/>
              <ellipse cy="-5" rx="12" ry="8" fill="#ffd700" opacity="0.4"/>
            </g>
            
            {/* Eyeball (silly) */}
            <g transform="translate(260, -25)">
              <circle r="24" fill="#87ceeb"/>
              <circle r="15" fill="#fff"/>
              <circle r="10" fill="#000"/>
              <circle cx="-3" cy="-3" r="4" fill="#fff" opacity="0.9"/>
            </g>
            
            {/* Carrot */}
            <g transform="translate(370, -20)">
              <path d="M 0,25 L -8,0 L 0,-25 L 8,0 Z" fill="#ff9800"/>
              <path d="M -2,-25 Q -3,-35 -5,-40 M 0,-25 Q 0,-35 0,-42 M 2,-25 Q 3,-35 5,-40" stroke="#4caf50" strokeWidth="2" fill="none"/>
              <ellipse cy="5" rx="5" ry="3" fill="#ff6f00" opacity="0.5"/>
            </g>
            
            {/* Worm (silly) */}
            <g transform="translate(490, -20)">
              <path d="M -20,0 Q -15,-15 -5,-10 Q 5,-5 10,-15 Q 15,-10 20,0" stroke="#ff1493" strokeWidth="6" fill="none" strokeLinecap="round"/>
              <circle cx="-20" cy="0" r="5" fill="#ff1493"/>
              <circle cx="-18" cy="-2" r="2" fill="#000"/>
            </g>
            
            {/* Pepper */}
            <g transform="translate(600, -25)">
              <ellipse rx="18" ry="26" fill="#e74c3c"/>
              <path d="M -5,-26 L 0,-32 L 5,-26" fill="#4caf50"/>
              <ellipse cx="-6" cy="-8" rx="8" ry="12" fill="#c0392b" opacity="0.5"/>
            </g>
            
            {/* Shoe (silly) */}
            <g transform="translate(720, -18)">
              <ellipse rx="28" ry="15" fill="#8b4513"/>
              <rect x="-10" y="-8" width="20" height="16" fill="#654321" rx="2"/>
              <ellipse cx="10" cy="0" rx="8" ry="4" fill="#a0522d" opacity="0.6"/>
            </g>
          </g>
          
          {/* Ingredients on middle shelf */}
          <g id="middle-shelf-items">
            {/* Potato */}
            <g transform="translate(80, 120)">
              <ellipse rx="26" ry="20" fill="#d4a574"/>
              <circle cx="-8" cy="-5" r="3" fill="#8b7355" opacity="0.7"/>
              <circle cx="10" cy="5" r="2" fill="#8b7355" opacity="0.7"/>
              <ellipse cx="-6" cy="0" rx="12" ry="8" fill="#e6c29a" opacity="0.4"/>
            </g>
            
            {/* Purple hat (silly) */}
            <g transform="translate(200, 115)">
              <ellipse cy="5" rx="30" ry="8" fill="#6a1b9a"/>
              <path d="M -25,5 Q -20,-5 -15,-15 L 15,-15 Q 20,-5 25,5 Z" fill="#9c27b0"/>
              <ellipse cy="-15" rx="18" ry="8" fill="#7b1fa2"/>
            </g>
            
            {/* Green beans */}
            <g transform="translate(330, 125)">
              <ellipse rx="8" ry="28" fill="#2ecc71" transform="rotate(20)"/>
              <ellipse rx="8" ry="28" fill="#27ae60" transform="rotate(-15) translate(10, 0)"/>
              <ellipse cx="5" cy="-10" rx="4" ry="8" fill="#1e8449" opacity="0.5"/>
            </g>
            
            {/* Frog (silly) */}
            <g transform="translate(470, 120)">
              <ellipse rx="28" ry="22" fill="#2ecc71"/>
              <circle cx="-10" cy="-10" r="8" fill="#fff"/>
              <circle cx="10" cy="-10" r="8" fill="#fff"/>
              <circle cx="-10" cy="-10" r="5" fill="#000"/>
              <circle cx="10" cy="-10" r="5" fill="#000"/>
              <path d="M -8,8 Q 0,12 8,8" stroke="#1e8449" strokeWidth="2" fill="none"/>
            </g>
            
            {/* Cheese */}
            <g transform="translate(610, 122)">
              <path d="M -25,15 L -20,-15 L 20,-10 L 25,15 Z" fill="#ffeb3b"/>
              <circle cx="-8" cy="0" r="5" fill="#fdd835"/>
              <circle cx="8" cy="-5" r="6" fill="#fdd835"/>
              <circle cx="5" cy="8" r="4" fill="#fdd835"/>
            </g>
            
            {/* Milk bottle */}
            <g transform="translate(740, 115)">
              <rect x="-12" y="-20" width="24" height="35" fill="#e3f2fd" rx="3"/>
              <rect x="-8" y="-25" width="16" height="8" fill="#bbdefb" rx="2"/>
              <rect x="-10" y="-18" width="20" height="30" fill="url(#glassShine)" opacity="0.5"/>
            </g>
          </g>
          
          {/* Ingredients on bottom shelf */}
          <g id="bottom-shelf-items">
            {/* Stack of bowls */}
            <g transform="translate(100, 270)">
              <ellipse cy="15" rx="30" ry="10" fill="#9c27b0" opacity="0.8"/>
              <ellipse cy="10" rx="30" ry="10" fill="#ab47bc" opacity="0.9"/>
              <ellipse cy="5" rx="30" ry="10" fill="#ba68c8"/>
              <ellipse rx="30" ry="10" fill="#ce93d8"/>
            </g>
            
            {/* Pots */}
            <g transform="translate(250, 265)">
              <ellipse cy="20" rx="25" ry="8" fill="#7b1fa2"/>
              <rect x="-25" y="0" width="50" height="20" fill="#8e24aa" rx="2"/>
              <ellipse rx="25" ry="8" fill="#9c27b0"/>
              <rect x="-3" y="-8" width="6" height="10" fill="#7b1fa2"/>
            </g>
            
            {/* Jar of pickles */}
            <g transform="translate(400, 260)">
              <rect x="-18" y="-15" width="36" height="30" fill="#c8e6c9" opacity="0.7" rx="4"/>
              <rect x="-15" y="-20" width="30" height="8" fill="#8d6e63" rx="2"/>
              <ellipse cy="5" rx="12" ry="8" fill="#4caf50" opacity="0.6"/>
              <rect x="-16" y="-12" width="32" height="25" fill="url(#glassShine)" opacity="0.4"/>
            </g>
            
            {/* Spice jars */}
            <g transform="translate(550, 268)">
              <rect x="-8" y="-12" width="16" height="24" fill="#fff3e0" rx="2"/>
              <rect x="-6" y="-15" width="12" height="5" fill="#6d4c41" rx="1"/>
              <rect x="-6" y="-10" width="12" height="18" fill="#d84315" opacity="0.6"/>
            </g>
            <g transform="translate(590, 268)">
              <rect x="-8" y="-12" width="16" height="24" fill="#fff3e0" rx="2"/>
              <rect x="-6" y="-15" width="12" height="5" fill="#6d4c41" rx="1"/>
              <rect x="-6" y="-10" width="12" height="18" fill="#ffeb3b" opacity="0.6"/>
            </g>
            <g transform="translate(630, 268)">
              <rect x="-8" y="-12" width="16" height="24" fill="#fff3e0" rx="2"/>
              <rect x="-6" y="-15" width="12" height="5" fill="#6d4c41" rx="1"/>
              <rect x="-6" y="-10" width="12" height="18" fill="#4caf50" opacity="0.6"/>
            </g>
          </g>
        </g>
        
        {/* Fridge on left */}
        <g id="fridge" transform="translate(40, 350)">
          <rect width="200" height="300" fill="#e1f5fe" stroke="#0288d1" strokeWidth="5" rx="10"/>
          <rect x="5" y="5" width="190" height="290" fill="url(#glassShine)" opacity="0.2"/>
          
          {/* Top compartment */}
          <rect x="12" y="12" width="176" height="135" fill="#b3e5fc" stroke="#0288d1" strokeWidth="3" rx="6"/>
          <rect x="172" y="70" width="10" height="35" fill="#0288d1" rx="3"/>
          
          {/* Bottom compartment */}
          <rect x="12" y="153" width="176" height="135" fill="#b3e5fc" stroke="#0288d1" strokeWidth="3" rx="6"/>
          <rect x="172" y="212" width="10" height="35" fill="#0288d1" rx="3"/>
          
          {/* Fridge magnets */}
          <circle cx="40" cy="45" r="14" fill="#ff9800"/>
          <circle cx="80" cy="55" r="12" fill="#4caf50"/>
          <circle cx="120" cy="48" r="13" fill="#e91e63"/>
          
          {/* Food items visible */}
          <rect x="30" y="175" width="45" height="18" fill="#ffd700" rx="2"/>
          <rect x="85" y="180" width="40" height="22" fill="#8b4513" rx="2"/>
        </g>
        
        {/* Window on right */}
        <g id="window" transform="translate(960, 80)">
          <rect width="200" height="160" fill="#87ceeb" stroke="#7b1fa2" strokeWidth="8" rx="10"/>
          <rect x="4" y="4" width="192" height="152" fill="#add8e6" opacity="0.8"/>
          
          {/* Window panes */}
          <line x1="100" y1="0" x2="100" y2="160" stroke="#7b1fa2" strokeWidth="6"/>
          <line x1="0" y1="80" x2="200" y2="80" stroke="#7b1fa2" strokeWidth="6"/>
          
          {/* Sun */}
          <circle cx="60" cy="50" r="25" fill="#fff176" opacity="0.9">
            <animate attributeName="r" values="25;27;25" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="60" cy="50" r="18" fill="#ffeb3b"/>
          
          {/* Clouds */}
          <g opacity="0.7">
            <circle cx="140" cy="110" r="18" fill="#fff"/>
            <circle cx="155" cy="105" r="15" fill="#fff"/>
            <circle cx="125" cy="112" r="12" fill="#fff"/>
          </g>
        </g>
        
        {/* Hanging ladle with swing animation */}
        <g id="ladle" transform="translate(850, 120)">
          <line x1="0" y1="0" x2="0" y2="60" stroke="#8e24aa" strokeWidth="3">
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 0 0; 8 0 0; -8 0 0; 0 0 0"
              dur="4s"
              repeatCount="indefinite"
            />
          </line>
          <g transform="translate(0, 60)">
            <ellipse rx="22" ry="12" fill="#9c27b0"/>
            <rect x="-4" y="-25" width="8" height="25" fill="#8e24aa" rx="2"/>
            <ellipse rx="18" ry="8" fill="#ba68c8" opacity="0.5"/>
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 0 0; 8 0 0; -8 0 0; 0 0 0"
              dur="4s"
              repeatCount="indefinite"
            />
          </g>
        </g>
        
        {/* Counter edge at bottom */}
        <g id="counter">
          <rect y="630" width="1200" height="25" fill="url(#counterGradient)"/>
          <rect y="655" width="1200" height="5" fill="#e65100"/>
          <rect y="625" width="1200" height="5" fill="#ffcc80" opacity="0.6"/>
        </g>
      </svg>
    </div>
  );
}
