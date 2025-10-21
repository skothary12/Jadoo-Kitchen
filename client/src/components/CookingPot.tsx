import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

interface CookingPotProps {
  isSuccess?: boolean;
  isShaking?: boolean;
  className?: string;
}

export default function CookingPot({ isSuccess = false, isShaking = false, className }: CookingPotProps) {
  return (
    <div className={cn("relative flex items-center justify-center", className)} data-testid="cooking-pot">
      <div className={cn("relative", isShaking && "animate-shake")}>
        <div className="relative w-96 h-80">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-48 bg-gradient-to-b from-[hsl(270,70%,50%)] to-[hsl(270,70%,40%)] rounded-b-[100px] border-8 border-[hsl(270,75%,35%)]">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-80 h-12 bg-gradient-to-b from-[hsl(270,70%,50%)] to-[hsl(270,70%,40%)] rounded-t-3xl border-8 border-t-[hsl(270,75%,35%)] border-x-[hsl(270,75%,35%)] border-b-0"></div>
            
            <div className="absolute -left-12 top-8 w-16 h-20 bg-gradient-to-b from-[hsl(270,70%,50%)] to-[hsl(270,70%,40%)] rounded-l-full border-8 border-r-0 border-[hsl(270,75%,35%)]"></div>
            <div className="absolute -right-12 top-8 w-16 h-20 bg-gradient-to-b from-[hsl(270,70%,50%)] to-[hsl(270,70%,40%)] rounded-r-full border-8 border-l-0 border-[hsl(270,75%,35%)]"></div>
            
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-56 h-32 overflow-hidden">
              <div className="animate-bubble absolute bottom-0 left-8 w-12 h-12 bg-[hsl(45,95%,70%)]/40 rounded-full"></div>
              <div className="animate-bubble [animation-delay:0.3s] absolute bottom-0 right-12 w-10 h-10 bg-[hsl(45,95%,70%)]/40 rounded-full"></div>
              <div className="animate-bubble [animation-delay:0.6s] absolute bottom-0 left-1/2 w-8 h-8 bg-[hsl(45,95%,70%)]/40 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {isSuccess && (
        <div className="absolute inset-0 pointer-events-none" data-testid="sparkles-effect">
          <Sparkles className="absolute top-0 left-1/4 w-12 h-12 text-[hsl(25,95%,60%)] animate-sparkle" />
          <Sparkles className="absolute top-8 right-1/4 w-10 h-10 text-[hsl(340,80%,70%)] animate-sparkle [animation-delay:0.2s]" />
          <Sparkles className="absolute top-4 left-1/2 w-14 h-14 text-[hsl(120,80%,50%)] animate-sparkle [animation-delay:0.1s]" />
          <Sparkles className="absolute bottom-12 left-1/3 w-10 h-10 text-[hsl(25,95%,60%)] animate-sparkle [animation-delay:0.3s]" />
          <Sparkles className="absolute bottom-16 right-1/3 w-12 h-12 text-[hsl(340,80%,70%)] animate-sparkle [animation-delay:0.15s]" />
        </div>
      )}
    </div>
  );
}
