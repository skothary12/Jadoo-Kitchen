import { useState } from "react";
import ProgressIndicator from "../ProgressIndicator";
import { Button } from "@/components/ui/button";

export default function ProgressIndicatorExample() {
  const [completed, setCompleted] = useState(1);
  const total = 5;

  return (
    <div className="flex flex-col items-center gap-8 p-8">
      <ProgressIndicator total={total} completed={completed} />
      <div className="flex gap-4">
        <Button
          onClick={() => setCompleted(Math.max(0, completed - 1))}
          disabled={completed === 0}
          data-testid="button-previous"
        >
          Previous
        </Button>
        <Button
          onClick={() => setCompleted(Math.min(total, completed + 1))}
          disabled={completed === total}
          data-testid="button-next"
        >
          Next
        </Button>
      </div>
    </div>
  );
}
