import { useState } from "react";
import MicrophoneButton from "../MicrophoneButton";

export default function MicrophoneButtonExample() {
  const [isListening, setIsListening] = useState(false);

  const handleClick = () => {
    console.log("Microphone clicked");
    setIsListening(!isListening);
  };

  return (
    <div className="flex items-center justify-center p-16">
      <MicrophoneButton isListening={isListening} onClick={handleClick} />
    </div>
  );
}
