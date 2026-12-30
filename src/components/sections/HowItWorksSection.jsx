import { useLayoutEffect, useRef } from "react";

const STEPS = [
  { title: "أدخل استهلاكك", text: "حدد الأجهزة الكهربائية وكمياتها وساعات تشغيلها لمعرفة احتياجك من الطاقة.",
    icon: "M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" },
  { title: "اكتشف منظومتك", text: "احصل على خيارات متعددة لمنظومات مناسبة لاحتياجك وميزانيتك.",
    icon: "M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.500 19 5" },
  { title: "قارن واختر", text: "قارن بين مكونات المنظومات والباقات والشركات قبل اتخاذ قرارك.",
    icon: "M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z" },
];

const CORNER = 16;
const TAIL = 36;
const TRIGGER_RATIO = 0.72;

// مسار واحد متصل: ينزل من النقطة، يعبر أفقياً بزاوية دائرية إلى عمود الخطوة التالية، ثم ينزل إليها
function buildTimelinePath(points, tail) {
  let d = `M${points[0].x} ${points[0].y}`;

  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const dx = b.x - a.x;
    const dy = b.y - a.y;

    if (Math.abs(dx) < 1) {
      d += `V${b.y}`;
      continue;
    }

    const dir = Math.sign(dx);
    const mid = a.y + dy / 2;
    const r = Math.max(0, Math.min(CORNER, Math.abs(dx) / 2, dy / 2));
    d += `V${mid - r}Q${a.x} ${mid} ${a.x + dir * r} ${mid}H${b.x - dir * r}Q${b.x} ${mid} ${b.x} ${mid + r}V${b.y}`;
  }

  if (tail > 0) d += `V${points[points.length - 1].y + tail}`;
  return d;
}

export default function HowItWorksSection() {
  const listRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const itemRefs = useRef([]);
  const dotRefs = useRef([]);

  useLayoutEffect(() => {
    const list = listRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    const items = itemRefs.current;
    const dots = dotRefs.current;
    if (!list || !track || !progress) return;

    let scrollFrame = 0;
    let measureFrame = 0;
    let alive = true;
    let range = null;
    let thresholds = [];
    const prevStates = [];

    const update = () => {
      scrollFrame = 0;
      if (!range) return;

      const t = range.end > range.start ? (window.scrollY - range.start) / (range.end - range.start) : 1;
      const p = t < 0 ? 0 : t > 1 ? 1 : t;

      progress.style.strokeDashoffset = String(1 - p);

      for (let i = 0; i < items.length; i++) {
        const li = items[i];
        if (!li) continue;
        const next = i < items.length - 1 ? thresholds[i + 1] : 1;
        let state = "idle";
        if (p > 0) {
          if (p >= next) state = "completed";
          else if (p >= thresholds[i]) state = "active";
        }
        if (prevStates[i] !== state) {
          prevStates[i] = state;
          li.dataset.state = state;
        }
      }
    };

    const scheduleUpdate = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(update);
    };

    const measure = () => {
      measureFrame = 0;
      if (!alive) return;

      const box = list.getBoundingClientRect();
      const points = dots.map((dot) => {
        const r = dot.getBoundingClientRect();
        return {
          x: r.left - box.left + r.width / 2,
          y: r.top - box.top + r.height / 2,
        };
      });
      if (points.length < 2) return;

      const path = buildTimelinePath(points, TAIL);
      track.setAttribute("d", path);
      progress.setAttribute("d", path);

      const total = progress.getTotalLength() || 1;

      // نسبة طول المسار عند كل نقطة: تُستخدم لتفعيل البطاقة لحظة وصول طرف الخط إليها
      const lengths = [0];
      for (let i = 1; i < points.length; i++) {
        track.setAttribute("d", buildTimelinePath(points.slice(0, i + 1), 0));
        lengths.push(track.getTotalLength());
      }
      track.setAttribute("d", path);
      thresholds = lengths.map((len) => len / total);

      const vh = window.innerHeight;
      const trigger = vh * TRIGGER_RATIO;
      const scrollY = window.scrollY;
      const firstPageY = box.top + scrollY + points[0].y;
      const lastPageY = box.top + scrollY + points[points.length - 1].y + TAIL;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);

      // لا يبدأ الخط منجزاً قبل تمرير الصفحة، وينتهي عند وصول نهايته للخط الوهمي أو لنهاية الصفحة أيهما أقرب
      const start = Math.max(0, firstPageY - trigger);
      const end = Math.min(lastPageY - trigger, maxScroll);

      range = maxScroll <= 0 ? { start: 0, end: 0 } : { start, end: Math.max(end, start + 1) };
      update();
    };

    const scheduleMeasure = () => {
      if (!measureFrame) measureFrame = requestAnimationFrame(measure);
    };

    measure();

    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(list);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleMeasure);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (alive) scheduleMeasure();
      });
    }

    return () => {
      alive = false;
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(measureFrame);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleMeasure);
    };
  }, []);

  return (
    <section dir="rtl" aria-labelledby="how-title" className="overflow-x-clip bg-[#F8F8F2] py-14 lg:py-20">
      <div className="site-container">
        <header className="section-header mx-auto max-w-2xl">
          <h2 id="how-title" className="text-3xl font-extrabold text-[#263746] sm:text-4xl">كيف تعمل شمسنا؟</h2>
          <p className="mt-3 text-base text-[#263746]/80">رحلتك نحو الطاقة المناسبة تبدأ من هنا</p>
        </header>

        <ol ref={listRef} className="relative mt-9 md:mt-12">
          {/* مسار واحد: خلفية باهتة + طبقة تقدم تُرسم بنفس طول المسار الفعلي */}
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible" fill="none">
            <path ref={trackRef} stroke="#00AB66" strokeOpacity="0.16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path ref={progressRef} stroke="#00AB66" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
          </svg>

          {STEPS.map((step, i) => {
            const onLeft = i % 2 === 1;
            return (
              <li
                key={step.title}
                ref={(el) => { itemRefs.current[i] = el; }}
                data-state="idle"
                className={`group relative w-full pr-10 md:pr-0 md:w-[calc(50%_-_2.5rem)] lg:w-[calc(50%_-_3rem)] xl:w-[calc(50%_-_4rem)] ${onLeft ? "md:mr-auto" : "md:ml-auto"} ${i > 0 ? "mt-8 md:mt-9" : ""}`}
              >
                {/* نقطة الارتكاز على المسار: في المنتصف على يمين البطاقة (موبايل)، وعلى الحافة الداخلية للبطاقة (ديسكتوب) */}
                <span
                  ref={(el) => { dotRefs.current[i] = el; }}
                  aria-hidden="true"
                  className={`absolute right-0 top-6 z-20 flex size-6 items-center justify-center md:top-7 ${onLeft ? "md:right-[-0.75rem] md:left-auto" : "md:right-auto md:left-[-0.75rem]"}`}
                >
                  <span className="absolute -inset-2 scale-50 rounded-full bg-[#F4C95D]/40 opacity-0 transition-[transform,opacity,background-color] duration-300 ease-out group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 group-data-[state=completed]:scale-[0.8] group-data-[state=completed]:bg-[#00AB66]/15 group-data-[state=completed]:opacity-100 motion-reduce:transition-none" />
                  <span className="relative flex size-5 items-center justify-center rounded-full border-2 border-[#263746]/15 bg-white text-white transition-[transform,background-color,border-color] duration-300 ease-out group-data-[state=active]:scale-[1.2] group-data-[state=active]:border-[#263746] group-data-[state=active]:bg-[#F4C95D] group-data-[state=completed]:border-[#00AB66] group-data-[state=completed]:bg-[#00AB66] motion-reduce:transition-none">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3 opacity-0 transition-opacity duration-200 group-data-[state=completed]:opacity-100 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                </span>

                <div className="translate-y-1.5 rounded-2xl border border-[#263746]/10 bg-white p-5 opacity-70 transition-[opacity,transform,border-color,box-shadow] duration-300 ease-out group-data-[state=active]:translate-y-0 group-data-[state=active]:border-[#00AB66]/45 group-data-[state=active]:opacity-100 group-data-[state=active]:shadow-[0_12px_28px_-22px_rgba(38,55,70,0.35)] group-data-[state=completed]:translate-y-0 group-data-[state=completed]:border-[#263746]/12 group-data-[state=completed]:opacity-100 sm:p-6 motion-reduce:transition-none">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#00AB66]/10 px-3 py-1 text-sm font-extrabold text-[#263746] transition-colors duration-300 group-data-[state=active]:bg-[#F4C95D] group-data-[state=completed]:bg-[#F4C95D] motion-reduce:transition-none">
                      الخطوة <bdi>0{i + 1}</bdi>
                    </span>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#00AB66]/10 text-[#00AB66] transition-colors duration-300 group-data-[state=idle]:bg-[#263746]/5 group-data-[state=idle]:text-[#263746]/45 motion-reduce:transition-none">
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d={step.icon} />
                      </svg>
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-[#263746]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#263746]/80 sm:text-base sm:leading-8">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
