import { useState } from "react";
import IngredientCard from "../IngredientCard";
import { Button } from "@/components/ui/button";

export default function IngredientCardExample() {
  const [isCompleted, setIsCompleted] = useState(false);

  return (
    <div className="flex flex-col items-center gap-8 p-8">
      <div className="flex gap-6">
        <IngredientCard emoji="🥔" englishName="Potato" hindiName="aloo" isCompleted={isCompleted} />
        <IngredientCard emoji="🍌" englishName="Banana" hindiName="kela" />
        <IngredientCard emoji="🍎" englishName="Apple" hindiName="seb" />
      </div>
      <Button onClick={() => setIsCompleted(!isCompleted)} data-testid="button-toggle-complete">
        Toggle Completed
      </Button>
    </div>
  );
}
