import { useState } from "react";
import RecipeCard from "../RecipeCard";
import { Button } from "@/components/ui/button";

const mockSteps = [
  { id: "1", emoji: "🥔", englishName: "Potato", hindiName: "aloo" },
  { id: "2", emoji: "🍅", englishName: "Tomato", hindiName: "tamatar" },
  { id: "3", emoji: "🧅", englishName: "Onion", hindiName: "pyaaz" },
  { id: "4", emoji: "🟢", englishName: "Peas", hindiName: "matar" },
  { id: "5", emoji: "🌶️", englishName: "Spices", hindiName: "masala" },
  { id: "6", emoji: "🧈", englishName: "Butter", hindiName: "makkhan" },
];

export default function RecipeCardExample() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="flex gap-8 p-8">
      <div className="w-80">
        <RecipeCard steps={mockSteps} currentIndex={currentIndex} />
      </div>
      <div className="flex flex-col gap-4">
        <Button
          onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
          disabled={currentIndex === 0}
          data-testid="button-previous"
        >
          Previous
        </Button>
        <Button
          onClick={() => setCurrentIndex(Math.min(mockSteps.length, currentIndex + 1))}
          disabled={currentIndex === mockSteps.length}
          data-testid="button-next"
        >
          Next
        </Button>
      </div>
    </div>
  );
}
