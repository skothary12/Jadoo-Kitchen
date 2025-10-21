import { cn } from "@/lib/utils";
import SvgIcon from "./SvgIcon";

type ChefJadooState = "happy" | "confused" | "celebrating";

interface ChefJadooProps {
  state?: ChefJadooState;
  className?: string;
}

export default function ChefJadoo({ state = "happy", className }: ChefJadooProps) {
  const getExpression = () => {
    switch (state) {
      case "confused":
        return { eyes: "confused", mouth: "confused", animation: "" };
      case "celebrating":
        return { eyes: "happy", mouth: "celebrating", animation: "animate-celebrate" };
      default:
        return { eyes: "happy", mouth: "happy", animation: "animate-bounce-gentle" };
    }
  };

  const expression = getExpression();

  return (
    <div className={cn("relative flex flex-col items-center", className)} data-testid="chef-jadoo">
      <div className={cn("relative", expression.animation)}>
        <div className="relative w-64 h-64 bg-gradient-to-br from-[hsl(190,60%,55%)] to-[hsl(190,60%,45%)] rounded-full flex items-center justify-center">
          <div className="absolute inset-0 rounded-full opacity-30">
            <div className="absolute w-8 h-8 bg-[hsl(190,55%,35%)] rounded-full top-8 left-12"></div>
            <div className="absolute w-6 h-6 bg-[hsl(190,55%,35%)] rounded-full top-16 right-16"></div>
            <div className="absolute w-10 h-10 bg-[hsl(190,55%,35%)] rounded-full bottom-12 left-20"></div>
            <div className="absolute w-7 h-7 bg-[hsl(190,55%,35%)] rounded-full bottom-20 right-12"></div>
          </div>
          
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-40 h-28 bg-white rounded-t-full border-4 border-white">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-20 bg-white rounded-t-full"></div>
          </div>
          
          <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="w-24 h-12 flex gap-4 justify-center">
              <div className="w-10 h-10 rounded-full bg-white border-2 border-[hsl(190,60%,30%)] flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-[hsl(190,60%,20%)]"></div>
              </div>
              <div className="w-10 h-10 rounded-full bg-white border-2 border-[hsl(190,60%,30%)] flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-[hsl(190,60%,20%)]"></div>
              </div>
            </div>
            <div className="w-12 h-12 bg-[hsl(25,95%,60%)] rounded-full"></div>
            <div className={cn("w-16 h-6 rounded-full", expression.mouth === "celebrating" ? "bg-[hsl(25,95%,60%)]" : "bg-[hsl(190,60%,35%)]")}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
