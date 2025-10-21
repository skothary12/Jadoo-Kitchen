import { useState } from "react";
import SillyItem from "../SillyItem";
import { Button } from "@/components/ui/button";

export default function SillyItemExample() {
  const [isEntering, setIsEntering] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const handleEnter = () => {
    setIsEntering(true);
    setTimeout(() => setIsEntering(false), 700);
  };

  const handleExit = () => {
    setIsExiting(true);
    setTimeout(() => setIsExiting(false), 500);
  };

  return (
    <div className="relative flex flex-col items-center gap-8 p-16 min-h-96">
      <div className="relative w-64 h-64 flex items-center justify-center border-4 border-dashed border-muted rounded-md">
        <SillyItem emoji="👞" name="shoe" isEntering={isEntering} isExiting={isExiting} />
      </div>
      <div className="flex gap-4">
        <Button onClick={handleEnter} data-testid="button-enter">Entrance Animation</Button>
        <Button onClick={handleExit} data-testid="button-exit">Exit Animation</Button>
      </div>
    </div>
  );
}
