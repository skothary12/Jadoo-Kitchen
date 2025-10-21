import { cn } from "@/lib/utils";
import { Mic } from "lucide-react";

interface MicrophoneButtonProps {
  isListening?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export default function MicrophoneButton({
  isListening = false,
  onClick,
  disabled = false,
  className,
}: MicrophoneButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "relative w-32 h-32 rounded-full transition-all hover-elevate active-elevate-2 disabled:opacity-50",
        isListening
          ? "bg-chart-3 shadow-lg shadow-chart-3/50"
          : "bg-destructive shadow-lg shadow-destructive/30",
        className
      )}
      data-testid="button-microphone"
    >
      <div className="flex items-center justify-center">
        <Mic className={cn("w-12 h-12 text-white", isListening && "animate-pulse")} />
      </div>
      {isListening && (
        <>
          <div className="absolute inset-0 rounded-full bg-chart-3 animate-pulse-ring opacity-50"></div>
          <div className="absolute inset-0 rounded-full bg-chart-3 animate-pulse-ring opacity-30 [animation-delay:0.5s]"></div>
        </>
      )}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-semibold text-[hsl(270,60%,25%)]">
        {isListening ? "Listening..." : "Tap to speak"}
      </div>
    </button>
  );
}
