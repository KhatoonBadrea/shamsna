import { useEffect, useRef } from "react";
import bg from "../../assets/footer/footer-energy-bg.png";

const W = 2048;
// مسار موجي دوري: يتكرر كل p وحدة، فتكون الحلقة بلا قفزة
function wave(p, [base, a1, f1, a2, f2]) {
  let d = "";
  for (let x = 0; x <= W + p + 24; x += 24) {
    const t = (x / p) * Math.PI * 2;
    d += `${x ? "L" : "M"}${x} ${(base + a1 * Math.sin(t + f1) + a2 * Math.sin(2 * t + f2)).toFixed(1)}`;
  }
  return d;
}

// [base, amp1, phase1, amp2, phase2]
const fan = (n, [b, a, f, c, g], db, df) => Array.from({ length: n }, (_, i) => [b + i * db, a - i * 3, f + i * df, c, g + i * df]);
const LAYERS = [
  { id: "green", p: 1200, sec: 30, lines: fan(9, [250, 90, 1.2, 25, 0], 7, 0.11), glow: [[330, 80, 2.4, 20, 1]] },
  { id: "gold", p: 1500, sec: 24, lines: fan(10, [230, 140, 0, 30, 2], 6, 0.09), glow: [[270, 135, 0.3, 30, 2]] },
  { id: "mix", p: 900, sec: 17, lines: fan(3, [290, 80, 3.6, 30, 1], 30, 0.7), glow: [[240, 95, 4.2, 18, 0]] },
];
const PHOTONS = Array.from({ length: 24 }, (_, i) => ({
  x: (i * 41 + 7) % 97, y: 42 + ((i * 29) % 52), size: 2 + (i % 4), color: ["#F4C95D", "#00AB66", "#FFF4D6"][i % 3],
  dx: -(20 + ((i * 17) % 60)), dy: ((i % 5) - 2) * 12, ms: 7000 + ((i * 937) % 8000),
}));

export default function FooterBackground() {
  const root = useRef(null);

  // Web Animations API: تحريك transform وopacity فقط، دون إعادة رسم للمسارات
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animations = [...root.current.querySelectorAll("[data-move]")].map((el) => {
      const { move, ms, p, dx, dy } = el.dataset;
      const frames = {
        flow: [{ transform: "translateX(0)" }, { transform: `translateX(-${(p / (W + +p)) * 100}%)` }],
        breathe: [{ transform: "scaleY(.86)" }, { transform: "scaleY(1.1)" }],
        float: [{ transform: "translate(0,0)", opacity: 0.35 }, { transform: `translate(${dx}px,${dy}px)`, opacity: 1 }],
      }[move];
      const animation = el.animate(frames, {
        duration: +ms, iterations: Infinity,
        direction: move === "flow" ? "normal" : "alternate",
        easing: move === "flow" ? "linear" : "ease-in-out",
      });
      animation.pause();
      return animation;
    });
    const observer = new IntersectionObserver(([entry]) => animations.forEach((a) => (entry.isIntersecting ? a.play() : a.pause())));
    observer.observe(root.current);
    return () => { observer.disconnect(); animations.forEach((a) => a.cancel()); };
  }, []);

  return (
    <div ref={root} aria-hidden="true" dir="ltr" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* الطبقة 1: الصورة ثابتة */}
      <img src={bg} alt="" loading="lazy" className="absolute bottom-0 right-0 h-auto w-[220%] max-w-none sm:w-[150%] lg:size-full lg:object-cover lg:object-right-bottom" />

      {/* الطبقة 2: الأمواج */}
      <div className="absolute bottom-0 left-0 h-60 w-[280%] opacity-60 sm:w-[160%] lg:h-64 lg:w-full lg:opacity-90">
        {LAYERS.map(({ id, p, sec, lines, glow }, n) => (
          <div key={id} data-move="breathe" data-ms={(7 + n * 2) * 1000} className="absolute inset-0">
            <div data-move="flow" data-p={p} data-ms={sec * 1000} className="absolute inset-y-0 left-0 will-change-transform" style={{ width: `${((W + p) / W) * 100}%` }}>
              <svg viewBox={`0 0 ${W + p} 500`} preserveAspectRatio="none" fill="none" className="size-full">
                <linearGradient id={`fw-${id}`} gradientUnits="userSpaceOnUse" x1="0" x2={p} spreadMethod="repeat">
                  <stop offset="0" stopColor={id === "gold" ? "#F4C95D" : "#00AB66"} />
                  <stop offset=".5" stopColor={id === "green" ? "#00AB66" : id === "gold" ? "#FFE9A8" : "#F4C95D"} />
                  <stop offset="1" stopColor={id === "gold" ? "#F4C95D" : "#00AB66"} />
                </linearGradient>
                <g stroke={`url(#fw-${id})`}>
                  {lines.map((l, i) => <path key={i} d={wave(p, l)} strokeWidth="1" strokeOpacity=".35" vectorEffect="non-scaling-stroke" />)}
                  {/* التوهج: خط عريض شفاف تحت خط رفيع، أخف من filter */}
                  {glow.map((l) => [[14, 0.08], [6, 0.2], [2, 1]].map(([width, o]) => (
                    <path key={width} d={wave(p, l)} strokeWidth={width} strokeOpacity={o} vectorEffect="non-scaling-stroke" />
                  )))}
                </g>
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* الطبقة 3: الفوتونات */}
      {PHOTONS.map((q, i) => (
        <span key={i} data-move="float" data-ms={q.ms} data-dx={q.dx} data-dy={q.dy} className="absolute rounded-full"
          style={{ left: `${q.x}%`, top: `${q.y}%`, width: q.size, height: q.size, opacity: 0.7, backgroundColor: q.color, boxShadow: `0 0 ${q.size * 3}px ${q.size}px ${q.color}55` }} />
      ))}
    </div>
  );
}