import { useState } from "react";
import CookingPot from "../CookingPot";
import { Button } from "@/components/ui/button";

export default function CookingPotExample() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const handleShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 400);
  };

  return (
    <div className="flex flex-col items-center gap-8 p-8">
      <CookingPot isSuccess={isSuccess} isShaking={isShaking} />
      <div className="flex gap-4">
        <Button onClick={() => setIsSuccess(!isSuccess)} data-testid="button-toggle-sparkles">
          Toggle Sparkles
        </Button>
        <Button onClick={handleShake} data-testid="button-shake">Shake Pot</Button>
      </div>
    </div>
  );
}
