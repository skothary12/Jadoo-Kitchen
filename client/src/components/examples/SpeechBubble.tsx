import SpeechBubble from "../SpeechBubble";

export default function SpeechBubbleExample() {
  return (
    <div className="p-12">
      <SpeechBubble>
        <div>I need a potato!</div>
        <div className="mt-2 text-chart-2 font-bold text-2xl">Say: "Mujhe aloo chahiye"</div>
      </SpeechBubble>
    </div>
  );
}
