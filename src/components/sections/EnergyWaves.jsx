import { useEffect, useRef } from "react";

const G = "#00AB66";
const Y = "#F4C95D";
const EASE = ".42 0 .58 1";

// حركة ذهاب وإياب ناعمة ومتصلة
function Loop({ attr = "d", a, b, dur }) {
  return <animate attributeName={attr} values={`${a};${b};${a}`} dur={dur} repeatCount="indefinite" calcMode="spline" keySplines={`${EASE};${EASE}`} />;
}

function Wave({ a, b, dur, fill = "none", stroke = "none", width = 1, opacity = 1 }) {
  return (
    <path d={a} fill={fill} stroke={stroke} strokeWidth={width} strokeOpacity={opacity} fillOpacity={opacity}>
      <Loop a={a} b={b} dur={dur} />
    </path>
  );
}

// [x, y, نصف القطر, اللون, انزياح x, انزياح y, المدة]
const ORBS = [
  [77, 53, 4.5, G, 40, -3, "7s"],
  [185, 112, 10, Y, 9, 18, "6s"],
  [106, 220, 10, G, 14, 8, "5s"],
  [54, 198, 9, Y, -7, -5, "4.5s"],
  [244, 269, 4, Y, 8, -8, "5.5s"],
  [246, 137, 3, G, -10, 10, "4s"],
  [151, 73, 2, G, 8, 12, "6.5s"],
  [222, 92, 1.5, Y, -12, 9, "5s"],
  [40, 250, 1.5, G, 16, -10, "7.5s"],
];

export default function EnergyWaves({ className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const svg = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const sync = () => (visible && !motion.matches ? svg.unpauseAnimations() : svg.pauseAnimations());
    // نوقف الحركة خارج الشاشة لتخفيف الحمل على الجهاز
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(svg);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 330 309" aria-hidden="true" className={`h-auto w-full ${className}`}>
      <defs>
        <linearGradient id="ew-green" gradientUnits="userSpaceOnUse" x1="0" x2="330">
          <stop offset="0" stopColor={G} />
          <stop offset=".45" stopColor={G} stopOpacity=".55" />
          <stop offset=".55" stopColor={Y} stopOpacity=".35" />
          <stop offset=".75" stopColor={G} stopOpacity=".5" />
          <stop offset="1" stopColor={G} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ew-yellow" gradientUnits="userSpaceOnUse" x1="0" x2="330">
          <stop offset="0" stopColor={Y} stopOpacity=".3" />
          <stop offset=".5" stopColor={Y} />
          <stop offset="1" stopColor={Y} stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ew-glow">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".2" stopColor="#FFF3C4" />
          <stop offset="1" stopColor={Y} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ew-halo-g">
          <stop offset=".3" stopColor={G} stopOpacity=".45" />
          <stop offset="1" stopColor={G} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* التوهج الخلفي */}
      <ellipse cx="170" cy="165" rx="150" ry="100" fill="url(#ew-glow)" opacity=".45" />

      {/* الأشرطة العريضة */}
      <Wave dur="6s" fill="url(#ew-green)" opacity=".25"
        a="M0 135C40 90 95 90 140 130S240 200 330 150C260 240 180 215 130 175S50 150 0 200Z"
        b="M0 145C40 105 95 80 140 125S240 185 330 165C260 225 180 225 130 180S50 140 0 190Z" />
      <Wave dur="5s" fill="url(#ew-green)" opacity=".85"
        a="M0 155C35 115 85 108 130 145S220 205 330 170C240 225 170 195 125 163S50 140 0 187Z"
        b="M0 165C35 128 85 98 130 140S220 190 330 182C240 210 170 205 125 168S50 128 0 180Z" />
      <Wave dur="4.5s" fill="url(#ew-yellow)" opacity=".85"
        a="M0 213C50 190 100 205 177 166S270 150 330 130C270 165 230 160 177 172S60 215 0 225Z"
        b="M0 203C50 205 100 190 177 166S270 165 330 140C270 180 230 150 177 172S60 205 0 218Z" />

      {/* الخطوط الضوئية */}
      <Wave dur="7s" stroke="#fff" width="2"
        a="M0 145C45 100 100 95 145 135S250 200 330 160" b="M0 155C45 115 100 85 145 130S250 185 330 175" />
      <Wave dur="5.5s" stroke="#fff" width="1" 
        a="M0 130C50 80 115 90 170 145S260 210 330 185" b="M0 120C50 95 115 75 170 140S260 225 330 170" />
      <Wave dur="6.5s" stroke="url(#ew-green)" width="1.2"
        a="M0 185C50 140 110 160 177 170S270 225 330 205" b="M0 175C50 155 110 145 177 170S270 205 330 220" />
      <Wave dur="4s" stroke="url(#ew-yellow)" width="2.5"
        a="M0 222C60 195 120 208 177 167S265 130 330 118" b="M0 212C60 212 120 192 177 167S265 145 330 128" />
      <Wave dur="8s" stroke={G} width=".8" opacity=".35"
        a="M50 90C140 20 230 70 270 150" b="M45 100C140 35 230 60 275 145" />

      {/* ضباب سفلي وخيوط رفيعة */}
      <Wave dur="9s" fill={G} opacity=".1" a="M0 250C70 215 130 285 220 265S300 240 330 250V309H0Z" b="M0 262C70 240 130 265 220 280S300 255 330 240V309H0Z" />
      {[0, 7, 14, 21].map((o) => (
        <Wave key={o} dur={`${6 + o / 7}s`} stroke="#fff" width=".7" opacity=".9"
          a={`M0 ${120 + o}C55 ${70 + o} 115 ${85 + o} 170 ${150 + o / 2}S270 ${205 + o} 330 ${180 + o}`}
          b={`M0 ${132 + o}C55 ${90 + o} 115 ${70 + o} 170 ${145 + o / 2}S270 ${220 - o} 330 ${170 + o}`} />
      ))}

      {/* غبار ضوئي */}
      {Array.from({ length: 22 }, (_, i) => (
        <circle key={i} cx={20 + ((i * 67) % 260)} cy={75 + ((i * 41) % 180)} r={0.7 + (i % 3) * 0.5} fill={i % 2 ? G : Y}>
          <Loop attr="opacity" a=".15" b=".85" dur={`${2 + (i % 5) * 0.6}s`} />
        </circle>
      ))}

      {/* نقطة التقاء الطاقة */}
      <circle cx="177" cy="167" r="22" fill="url(#ew-glow)">
        <Loop attr="r" a="17" b="28" dur="2.8s" />
      </circle>

      {/* الفوتونات */}
      {ORBS.map(([x, y, r, color, dx, dy, dur]) => (
        <g key={`${x}-${y}`}>
          <animateTransform attributeName="transform" type="translate" values={`0 0;${dx} ${dy};0 0`} dur={dur} repeatCount="indefinite" calcMode="spline" keySplines={`${EASE};${EASE}`} />
          <circle cx={x} cy={y} r={r * 2.4} fill={`url(#${color === G ? "ew-halo-g" : "ew-glow"})`}>
            <Loop attr="opacity" a=".5" b="1" dur={dur} />
          </circle>
          <circle cx={x} cy={y} r={r} fill={color} />
          <circle cx={x - r / 3} cy={y - r / 3} r={r / 3} fill="#fff" opacity=".75" />
        </g>
      ))}
    </svg>
  );
}