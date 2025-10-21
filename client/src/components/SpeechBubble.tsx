import { cn } from "@/lib/utils";

interface SpeechBubbleProps {
  children: React.ReactNode;
  className?: string;
}

export default function SpeechBubble({ children, className }: SpeechBubbleProps) {
  return (
    <div className={cn("relative", className)} data-testid="speech-bubble">
      <div className="bg-white rounded-3xl px-8 py-6 shadow-lg border-4 border-primary relative">
        <div className="text-foreground text-center font-medium text-xl">
          {children}
        </div>
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[24px] border-t-primary"></div>
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-t-[20px] border-t-white"></div>
      </div>
    </div>
  );
}
