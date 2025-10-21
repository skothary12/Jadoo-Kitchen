import { useState } from "react";
import ChefJadoo from "../ChefJadoo";
import { Button } from "@/components/ui/button";

export default function ChefJadooExample() {
  const [state, setState] = useState<"happy" | "confused" | "celebrating">("happy");

  return (
    <div className="flex flex-col items-center gap-8 p-8">
      <ChefJadoo state={state} />
      <div className="flex gap-4">
        <Button onClick={() => setState("happy")} data-testid="button-happy">Happy</Button>
        <Button onClick={() => setState("confused")} data-testid="button-confused">Confused</Button>
        <Button onClick={() => setState("celebrating")} data-testid="button-celebrating">Celebrating</Button>
      </div>
    </div>
  );
}
