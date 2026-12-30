import React, { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Boxes,
  Scale,
  ShieldCheck,
  Check,
  X,
  Sun,
} from "lucide-react";
import shamsnaLogo from "/favicon.svg";

const STATIONS = [
  {
    number: "01",
    title: "افهم استهلاكك",
    description: "اكتشف احتياجك الكهربائي بدقة.",
    position: "bottom",
    delay: 100,
    Icon: BarChart3,
    iconColor: "#183B35",
  },
  {
    number: "02",
    title: "ابنِ منظومتك",
    description: "اختر التكوين المناسب من بين خيارات متعددة.",
    position: "top",
    delay: 200,
    Icon: Boxes,
    iconColor: "#183B35",
  },
  {
    number: "03",
    title: "قارن بوعي",
    description: "قارن بين المكونات والطاقات بسهولة.",
    position: "bottom",
    delay: 300,
    Icon: Scale,
    iconColor: "#183B35",
  },
  {
    number: "04",
    title: "حافظ على استثمارك",
    description: "تعرّف على الصيانة وتجنب الأعطال.",
    position: "top",
    delay: 400,
    Icon: ShieldCheck,
    iconColor: "#00AB66",
  },
];

const BEFORE_ITEMS = [
  "أجهزة واستهلاك غير واضح.",
  "أسعار ومواصفات متفرقة.",
  "صعوبة معرفة المنظومة المناسبة.",
];

const AFTER_ITEMS = [
  "احتياج محسوب.",
  "تكوينات قابلة للمقارنة.",
  "قرار مبني على معلومات.",
];

export default function WhyShamsnaSection() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [pathLength, setPathLength] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    if (
      pathRef.current &&
      typeof pathRef.current.getTotalLength === "function"
    ) {
      setPathLength(pathRef.current.getTotalLength());
    }

    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const strokeDashoffset = pathLength > 0 ? (isVisible ? 0 : pathLength) : 0;

  return (
    <section
      id="why-shamsna"
      ref={sectionRef}
      dir="rtl"
      className="relative overflow-x-clip bg-[#F8F8F2] py-20 text-[#263746] font-['Tajawal',sans-serif]"
    >
      {/* زخرفة خفيفة ممتدة خارج حدود المحتوى */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#F4C95D]/15 blur-2xl"
      />

      <div className="site-container relative z-10">
        {/* أولاً: العنوان الرئيسي */}
        <header
          data-aos="fade-up"
          data-aos-duration="700"
          className={`section-header mx-auto max-w-2xl text-center transition-all duration-700 motion-reduce:transition-none ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#DCEBE2] bg-white px-4 py-1.5 text-sm font-medium text-[#183B35] shadow-xs">
            <Sun
              className="h-4 w-4 text-[#F4C95D]"
              strokeWidth={2.2}
              aria-hidden="true"
            />
            لماذا شمسنا؟
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#263746]">
            الطاقة الشمسية، بقرار أذكى.
          </h2>

          <p className="mt-3 text-base leading-relaxed text-[#263746]/80">
            من فهم استهلاكك إلى اختيار منظومتك، كل خطوة مدروسة وواضحة.
          </p>
        </header>

        {/* ثانياً: مسار الطاقة المتعرج (Desktop أفقي / Mobile عمودي) */}
        <div className="relative mt-16">
          {/* مسار SVG أفقي للشاشات الكبيرة */}
          <div className="hidden md:block">
            <svg
              viewBox="0 0 1200 260"
              className="h-64 w-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="shamsnaPathGrad"
                  x1="100%"
                  y1="0%"
                  x2="0%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#00AB66" />
                  <stop offset="55%" stopColor="#86BC5F" />
                  <stop offset="100%" stopColor="#F4C95D" />
                </linearGradient>
              </defs>

              <path
                ref={pathRef}
                d="M 1180 185 C 1030 185, 970 65, 820 65 C 670 65, 610 195, 460 195 C 310 195, 240 70, 30 70"
                stroke="url(#shamsnaPathGrad)"
                strokeWidth="6"
                strokeLinecap="round"
                style={
                  pathLength > 0
                    ? {
                        strokeDasharray: pathLength,
                        strokeDashoffset,
                        transition: "stroke-dashoffset 1100ms ease-out",
                      }
                    : undefined
                }
              />
            </svg>

            <div className="-mt-60 grid grid-cols-4 gap-6">
              {STATIONS.map(
                ({
                  number,
                  title,
                  description,
                  position,
                  delay,
                  Icon,
                  iconColor,
                }) => {
                  const isTop = position === "top";
                  return (
                    <article
                      key={number}
                      data-aos="fade-up"
                      data-aos-delay={delay}
                      className={`flex flex-col items-center text-center transition-all duration-700 motion-reduce:transition-none ${
                        isTop ? "justify-start pt-0" : "justify-end pt-28"
                      } ${
                        isVisible
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-5"
                      }`}
                    >
                      <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#DCEBE2] bg-white shadow-sm">
                        <Icon
                          className="h-6 w-6"
                          style={{ color: iconColor }}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span className="absolute -bottom-3 h-3 w-3 rounded-full border-2 border-white bg-[#00AB66]" />
                      </div>

                      <div className="mt-5 rounded-2xl border border-[#DCEBE2]/80 bg-white/90 px-4 py-4 shadow-xs">
                        <div className="text-xs font-bold tracking-wider text-[#00AB66]">
                          {number}
                        </div>
                        <h3 className="mt-1 text-lg font-bold text-[#263746]">
                          {title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#263746]/75">
                          {description}
                        </p>
                      </div>
                    </article>
                  );
                },
              )}
            </div>
          </div>

          {/* مسار عمودي للشاشات الصغيرة */}
          <div className="relative flex flex-col gap-6 md:hidden">
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 right-7 w-1 rounded-full bg-gradient-to-b from-[#00AB66] via-[#86BC5F] to-[#F4C95D]"
            />

            {STATIONS.map(
              ({ number, title, description, delay, Icon, iconColor }) => (
                <article
                  key={number}
                  data-aos="fade-up"
                  data-aos-delay={delay}
                  className={`relative flex items-start gap-4 pr-1 transition-all duration-700 motion-reduce:transition-none ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                >
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#DCEBE2] bg-white shadow-sm">
                    <Icon
                      className="h-6 w-6"
                      style={{ color: iconColor }}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex-1 rounded-2xl border border-[#DCEBE2] bg-white p-4 shadow-xs">
                    <span className="text-xs font-bold text-[#00AB66]">
                      {number}
                    </span>
                    <h3 className="mt-0.5 text-base font-bold text-[#263746]">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm text-[#263746]/75">
                      {description}
                    </p>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>

        {/* ثالثاً: قسم المقارنة قبل شمسنا / مع شمسنا */}
        <div
          data-aos="fade-up"
          data-aos-delay="250"
          className={`mt-16 rounded-3xl border border-[#DCEBE2] bg-[#DCEBE2]/45 p-6 md:p-8 transition-all duration-700 motion-reduce:transition-none ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
            {/* قبل شمسنا */}
            <div className="rounded-2xl bg-[#F4FAF6] p-6">
              <div className="inline-block rounded-full bg-[#00AB66]/15 px-3.5 py-1 text-sm font-bold text-[#183B35]">
                قبل شمسنا
              </div>
              <ul
                dir="rtl"
                className="mt-4 space-y-3 text-right text-sm text-[#263746]/85"
              >
                {BEFORE_ITEMS.map((item) => (
                  <li
                    key={item}
                    dir="rtl"
                    className="flex flex-row-reverse items-center gap-3 text-right"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#263746]/12 text-[#263746]">
                      <X
                        className="h-3.5 w-3.5"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* المنتصف: شعار شمسنا الأصلي */}
            <div className="relative flex items-center justify-center px-4 py-2">
              <svg
                viewBox="0 0 220 140"
                className="pointer-events-none absolute h-36 w-56"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="shamsnaRingGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#00AB66" stopOpacity="0.45" />
                    <stop
                      offset="100%"
                      stopColor="#F4C95D"
                      stopOpacity="0.65"
                    />
                  </linearGradient>
                </defs>
                <path
                  d="M 24 108 C 24 38, 196 38, 196 108"
                  stroke="url(#shamsnaRingGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>

              <img
                src={shamsnaLogo}
                alt="شعار شمسنا"
                className="relative z-10 h-24 w-auto object-contain"
              />
            </div>

            {/* مع شمسنا */}
            <div className="rounded-2xl bg-[#F4FAF6] p-6">
              <div className="inline-block rounded-full bg-[#00AB66]/15 px-3.5 py-1 text-sm font-bold text-[#183B35]">
                مع شمسنا
              </div>
              <ul
                dir="rtl"
                className="mt-4 space-y-3 text-right text-sm text-[#263746]"
              >
                {AFTER_ITEMS.map((item) => (
                  <li
                    key={item}
                    dir="rtl"
                    className="flex flex-row-reverse items-center gap-3 text-right"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00AB66] text-white">
                      <Check
                        className="h-3.5 w-3.5"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
