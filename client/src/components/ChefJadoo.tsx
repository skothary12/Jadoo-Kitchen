import { cn } from "@/lib/utils";

type ChefJadooState = "happy" | "confused" | "celebrating";

interface ChefJadooProps {
  state?: ChefJadooState;
  className?: string;
}

export default function ChefJadoo({ state = "happy", className }: ChefJadooProps) {
  const chefClassName = `chef ${state}`;
  const animationClass = state === "celebrating" ? "animate-celebrate" : "animate-bounce-gentle";

  return (
    <div className={cn("relative flex flex-col items-center", className)} data-testid="chef-jadoo">
      <svg id="chef-jadoo" className={cn(chefClassName, animationClass, "w-80 h-80")} viewBox="0 0 350 350">
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dx="5" dy="5" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.5" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#shadow)">
          <path id="jadoo-shadow" fill="#0072a1" d="M285.5,285.3c-28.9-3.3-31-25.1-31.5-38.1c4.1,1.1,8.3,1.7,12.5,1.7 c14.9,0,29.3-3.6,42.3-10.5c7.7-4.1,14.6-9.6,20.4-16.3c5.3-6.2,9.4-13.4,12.2-21.4c2.8-8,4.1-16.4,3.9-24.9 c-0.6-11.8-4-23.2-9.9-33.6c-7.3-12.8-17.8-23.5-30.8-31.1c-4.6-2.7-9.5-4.9-14.5-6.7c-0.2-1.3-0.4-2.6-0.6-3.9 c-3.5-20.9-15.5-39.7-33.1-53.2c-2-1.5-4-2.9-6.1-4.3c-1.3-0.8-2.6-1.6-3.9-2.4c-9.1-5.4-19.3-8.8-30-9.8 c-16.1-1.6-32,2.8-45.3,12c-3.1,2.1-6,4.6-8.6,7.3c-7.5,7.9-12.9,17.6-15.6,28.2c-0.4,1.6-0.7,3.2-1,4.8 c-11.1,3.1-21.5,8.7-30.2,16.4c-6.7,6-12.2,13.2-16,21.4c-4.3,9.2-6.6,19.4-6.6,29.7c0,11.2,2.7,22.3,8,32.2 c6.2,11.5,15.6,21.1,27.2,27.7c7.4,4.2,15.4,7.3,23.8,9.1c-0.7,13-2.8,34.8-31.7,38.1c7.1,5.9,16.7,9.6,27.8,9.6h145.2 C268.8,294.9,278.4,291.2,285.5,285.3z" />
          <path id="jadoo-body" fill="#008dc9" d="M266.3,293.4c-1.1-12.1-2-24.5-2.7-37.1c-2.4,1.4-5,2.7-7.6,3.9 c-13.4,4.5-27.4,6.9-41.6,6.9c-15.6,0-30.9-2.9-45.2-8.5c-9.1-3.6-17.8-8.1-25.8-13.6c-7.2-4.9-13.7-10.7-19.3-17.2 c-5.2-6-9.5-12.7-12.8-20c-3-6.6-5.1-13.7-6.2-21c-1.4-9.3-1.6-18.8-0.6-28.2c0.7-6.8,2.3-13.4,4.8-19.8 c3.5-9,9-17.1,16.1-23.9c-23.7-22-26.6-60.6-6.4-86.4c17-21.7,49-24.5,70.5-7.3c1,0.8,2,1.7,3,2.6c16.3,18.5,19.3,46.7,7.8,68.5 c4.7,2,9.2,4.4,13.5,7.2c8.9,5.8,16.6,13.4,22.5,22.4c4.3,6.6,7.6,13.8,9.8,21.5c0.4,1.4,0.7,2.9,1,4.3 c12.6,2.9,24.4,8.9,34.2,17.5c5.8,5.1,10.6,11.2,14.2,18.1c4.1,7.8,6.4,16.4,6.7,25.3c0.2,7.2-0.9,14.4-3.3,21.1 c-2.4,6.8-6,13.1-10.4,18.5c-4.9,6-10.7,11.1-17.2,14.9c-11.3,6.6-24.2,10.1-37.3,10.1c-3.6,0-7.2-0.5-10.8-1.5 C264.3,268.9,265.2,281.3,266.3,293.4z" />
          <g id="jadoo-face">
            <ellipse fill="#FFFFFF" cx="150" cy="158" rx="20" ry="24" />
            <ellipse fill="#FFFFFF" cx="206" cy="158" rx="20" ry="24" />
            <circle fill="#000000" cx="150" cy="161" r="8" />
            <circle fill="#000000" cx="206" cy="161" r="8" />
            <circle fill="#f36e21" cx="178" cy="180" r="14" />
            <path id="jadoo-mouth" d="M160 212 c-2 -5, 4 -10, 8 -10 s 10 5, 8 10 c -2 5, -14 5, -16 0" transform="translate(0,0)" stroke="#231f20" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path id="jadoo-eyebrows" opacity="0" d="M135,138 C143,130, 158,130, 165,138 M190,138 C198,130, 213,130, 220,138" stroke="#231f20" strokeWidth="6" strokeLinecap="round" fill="none" />
          </g>
          <path id="jadoo-hat" fill="#FFFFFF" d="M 125.4,121.8 C 111.9,122.9 101.3,113.8 98.4,101.1 C 93.4,80.1 113.8,59.2 135.2,60.2 C 158.4,61.3 176.7,77.3 182.2,98.4 C 187.3,118.1 178.6,139.3 158.8,142.9 C 147.2,145.1 135.9,121.1 125.4,121.8 Z M 228.3,113 C 230,100.3 221.9,88.2 210.3,85.2 C 190,79.8 168.4,92.6 163.6,112.1 C 160.1,126.7 169.5,140.9 182.6,145.5 C 197.8,150.8 214.9,143.2 223,130.6 C 226.3,125.3 227.1,118.6 228.3,113 Z" />
          <rect x="110" y="115" width="120" height="20" fill="#FFFFFF" />
        </g>
      </svg>
    </div>
  );
}
