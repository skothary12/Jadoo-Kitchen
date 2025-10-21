const decorativeItems = [
  { emoji: "🥕", top: "10%", left: "5%", size: "text-5xl", delay: "0s" },
  { emoji: "🍍", top: "15%", left: "85%", size: "text-6xl", delay: "1s" },
  { emoji: "🍩", top: "25%", right: "10%", size: "text-5xl", delay: "0.5s" },
  { emoji: "🐟", top: "35%", left: "8%", size: "text-4xl", delay: "1.5s" },
  { emoji: "🍊", top: "45%", right: "7%", size: "text-5xl", delay: "2s" },
  { emoji: "🥬", top: "55%", left: "12%", size: "text-4xl", delay: "1.2s" },
  { emoji: "🍊", top: "65%", right: "15%", size: "text-6xl", delay: "0.8s" },
  { emoji: "🥕", top: "75%", left: "10%", size: "text-5xl", delay: "1.8s" },
  { emoji: "🍊", top: "20%", left: "20%", size: "text-3xl", delay: "0.3s" },
  { emoji: "🍊", top: "40%", left: "15%", size: "text-4xl", delay: "1.1s" },
  { emoji: "🍊", top: "60%", right: "20%", size: "text-3xl", delay: "1.6s" },
  { emoji: "🥕", top: "30%", right: "25%", size: "text-4xl", delay: "0.7s" },
];

export default function BackgroundDecor() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {decorativeItems.map((item, index) => (
        <div
          key={index}
          className={`absolute ${item.size} animate-float opacity-70`}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            animationDelay: item.delay,
          }}
        >
          {item.emoji}
        </div>
      ))}
    </div>
  );
}
