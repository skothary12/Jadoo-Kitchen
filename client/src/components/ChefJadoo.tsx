import { cn } from "@/lib/utils";

type ChefJadooState = "happy" | "confused" | "celebrating";

interface ChefJadooProps {
  state?: ChefJadooState;
  className?: string;
}

export default function ChefJadoo({ state = "happy", className }: ChefJadooProps) {
  const getExpression = () => {
    switch (state) {
      case "confused":
        return { eyes: "😵", mouth: "😮", animation: "" };
      case "celebrating":
        return { eyes: "🤩", mouth: "😄", animation: "animate-celebrate" };
      default:
        return { eyes: "👀", mouth: "😊", animation: "animate-bounce-gentle" };
    }
  };

  const expression = getExpression();

  return (
    <div className={cn("relative flex flex-col items-center", className)} data-testid="chef-jadoo">
      <div className={cn("relative", expression.animation)}>
        <div className="relative w-64 h-64 bg-gradient-to-br from-[hsl(200,80%,65%)] to-[hsl(200,60%,50%)] rounded-full flex items-center justify-center">
          <div className="absolute inset-0 rounded-full opacity-30">
            <div className="absolute w-8 h-8 bg-[hsl(200,70%,45%)] rounded-full top-8 left-12"></div>
            <div className="absolute w-6 h-6 bg-[hsl(200,70%,45%)] rounded-full top-16 right-16"></div>
            <div className="absolute w-10 h-10 bg-[hsl(200,70%,45%)] rounded-full bottom-12 left-20"></div>
            <div className="absolute w-7 h-7 bg-[hsl(200,70%,45%)] rounded-full bottom-20 right-12"></div>
          </div>
          
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-40 h-28 bg-white rounded-t-full border-4 border-[hsl(25,95%,60%)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-20 bg-white rounded-t-full"></div>
          </div>
          
          <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="text-6xl">{expression.eyes}</div>
            <div className="w-12 h-12 bg-[hsl(25,95%,60%)] rounded-full"></div>
            <div className="text-5xl">{expression.mouth}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
