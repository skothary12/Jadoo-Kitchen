import { useState } from "react";
import PhraseDisplay from "../PhraseDisplay";
import { Button } from "@/components/ui/button";

export default function PhraseDisplayExample() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="flex flex-col items-center gap-8 p-8">
      <PhraseDisplay
        hindiPhrase="Mujhe aloo chahiye"
        englishTranslation="I need a potato"
        isActive={isActive}
      />
      <Button onClick={() => setIsActive(!isActive)} data-testid="button-toggle-active">
        Toggle Active
      </Button>
    </div>
  );
}
