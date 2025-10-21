import SvgIcon from "./SvgIcon";

const decorativeItems = [
  { svgId: "svg-carrot", top: "10%", left: "5%", size: "w-16 h-16", delay: "0s" },
  { svgId: "svg-pineapple", top: "15%", left: "85%", size: "w-20 h-20", delay: "1s" },
  { svgId: "svg-orange", top: "25%", right: "10%", size: "w-16 h-16", delay: "0.5s" },
  { svgId: "svg-fish", top: "35%", left: "8%", size: "w-14 h-14", delay: "1.5s" },
  { svgId: "svg-orange", top: "45%", right: "7%", size: "w-16 h-16", delay: "2s" },
  { svgId: "svg-greens", top: "55%", left: "12%", size: "w-14 h-14", delay: "1.2s" },
  { svgId: "svg-orange", top: "65%", right: "15%", size: "w-20 h-20", delay: "0.8s" },
  { svgId: "svg-carrot", top: "75%", left: "10%", size: "w-16 h-16", delay: "1.8s" },
  { svgId: "svg-orange", top: "20%", left: "20%", size: "w-12 h-12", delay: "0.3s" },
  { svgId: "svg-orange", top: "40%", left: "15%", size: "w-14 h-14", delay: "1.1s" },
  { svgId: "svg-orange", top: "60%", right: "20%", size: "w-12 h-12", delay: "1.6s" },
  { svgId: "svg-carrot", top: "30%", right: "25%", size: "w-14 h-14", delay: "0.7s" },
];

export default function BackgroundDecor() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {decorativeItems.map((item, index) => (
        <div
          key={index}
          className={`absolute animate-float opacity-70`}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            animationDelay: item.delay,
          }}
        >
          <SvgIcon id={item.svgId} className={item.size} />
        </div>
      ))}
    </div>
  );
}
