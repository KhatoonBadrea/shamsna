import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { FEATURED_PROJECTS } from "../../constants/featuredProjects";

const SPEED = 28;
const mod = (n, m) => ((n % m) + m) % m;
const smooth = (t) => {
  const v = Math.min(1, Math.max(0, t));
  return v * v * (3 - 2 * v);
};
const ROUND =
  "grid size-11 place-items-center rounded-full border border-[#263746]/20 text-xl text-[#263746] hover:bg-[#F4C95D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263746]";

function ProjectCard({ project, index, active, onPick, cardRef }) {
  const isActive = index === active;
  return (
    <article
      ref={cardRef}
      dir="rtl"
      aria-hidden={!isActive}
      onClickCapture={(event) => onPick(event, index)}
      className="absolute left-1/2 top-1/2 flex h-64 w-44 flex-col overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg shadow-[#263746]/10 will-change-transform min-[375px]:w-48 sm:h-80 sm:w-56 lg:h-[22rem] lg:w-64"
    >
      <div className="relative min-h-0 flex-1 bg-[#DCEBE2]">
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            draggable="false"
            loading={index < 5 ? "eager" : "lazy"}
            className="size-full object-cover"
          />
        ) : (
          <div className="grid size-full place-items-center p-6 text-[#263746]/70">
            <svg
              aria-hidden="true"
              viewBox="0 0 100 80"
              className="size-full"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M25 25h60L75 58H15ZM45 25 35 58M65 25 55 58M20 41.5h60M45 58v10M35 68h20" />
            </svg>
          </div>
        )}
        {project.url ? (
          <Link
            to={project.url}
            draggable="false"
            tabIndex={isActive ? 0 : -1}
            aria-label={`تفاصيل ${project.name}`}
            className="absolute end-3 top-3 grid size-11 place-items-center rounded-full bg-[#F4C95D] text-xl font-bold text-[#263746]"
          >
            ↖
          </Link>
        ) : (
          <span
            aria-hidden="true"
            className="absolute end-3 top-3 grid size-11 place-items-center rounded-full bg-[#F4C95D] text-xl font-bold text-[#263746]"
          >
            ↖
          </span>
        )}
      </div>
      <div className="space-y-1 p-3 text-center text-sm text-[#263746]/80">
        <p className="text-xs leading-5">{project.provider}</p>
        <p>{project.type}</p>
        {project.inverter && (
          <p dir="ltr" className="text-xs">
            {project.inverter}
          </p>
        )}
        <h3 className="text-base font-extrabold text-[#263746]">
          {project.name}
        </h3>
      </div>
    </article>
  );
}

function Carousel({ projects }) {
  const total = projects.length;
  const slides = Array.from(
    { length: total * Math.ceil(8 / total) },
    (_, i) => projects[i % total],
  );
  const count = slides.length;
  const stage = useRef(null);
  const cards = useRef([]);
  const motionState = useRef({
    pos: 0,
    target: null,
    drag: null,
    idle: 0,
    hover: false,
    moved: false,
  });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let shown = -1;

    const tick = (now) => {
      const state = motionState.current;
      const firstCard = cards.current[0];
      if (!firstCard) {
        frame = requestAnimationFrame(tick);
        return;
      }

      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const width = firstCard.offsetWidth;
      const step = width * 1.06;

      if (state.target !== null) {
        state.pos +=
          (state.target - state.pos) *
          (reducedMotion.matches ? 1 : Math.min(1, dt * 5));
        if (Math.abs(state.target - state.pos) < 0.001) {
          state.pos = state.target;
          state.target = null;
        }
        state.idle = 0;
      } else if (
        !state.drag &&
        !state.hover &&
        !pausedRef.current &&
        !reducedMotion.matches
      ) {
        state.idle += dt;
        state.pos += (SPEED / step) * dt * smooth((state.idle - 1) / 1.5);
      }

      cards.current.forEach((element, index) => {
        if (!element) return;
        const distance = mod(index - state.pos + count / 2, count) - count / 2;
        const normalized = Math.max(-1, Math.min(1, distance / 2.2));
        const far = smooth(Math.abs(distance) / 2.5);
        const scale = 1 - 0.16 * far + 0.08 * (1 - smooth(Math.abs(distance)));
        const angle = -(width < 220 ? 28 : 40) * normalized;
        element.style.transform = `translate(-50%,-50%) translateX(${distance * step}px) perspective(900px) rotateY(${angle}deg) scale(${scale})`;
        element.style.opacity = String(1 - 0.15 * far);
        element.style.zIndex = String(
          100 - Math.round(Math.abs(distance) * 10),
        );
      });

      const index = mod(Math.round(state.pos), count);
      if (index !== shown) {
        shown = index;
        setActive(index);
      }
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    if (stage.current) observer.observe(stage.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [count]);

  const go = (delta) => {
    const state = motionState.current;
    state.target = Math.round(state.target ?? state.pos) + delta;
  };
  const down = (event) => {
    if (event.button !== 0) return;
    motionState.current.moved = false;
    motionState.current.drag = {
      x: event.clientX,
      pos: motionState.current.pos,
    };
    motionState.current.target = null;
  };
  const move = (event) => {
    const state = motionState.current;
    if (!state.drag) return;
    const dx = event.clientX - state.drag.x;
    if (!state.moved && Math.abs(dx) < 8) return;
    if (!state.moved) {
      state.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const width = cards.current[0]?.offsetWidth || 1;
    state.pos = state.drag.pos - dx / (width * 1.06);
    state.idle = 0;
  };
  const up = () => {
    motionState.current.drag = null;
    motionState.current.idle = 0;
  };
  const pick = (event, index) => {
    const state = motionState.current;
    if (state.moved) {
      event.preventDefault();
      return;
    }
    if (index !== active) {
      event.preventDefault();
      state.target = Math.round(
        state.pos + mod(index - state.pos + count / 2, count) - count / 2,
      );
    }
  };

  return (
    <>
      <div
        ref={stage}
        dir="ltr"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={up}
        onMouseEnter={() => {
          motionState.current.hover =
            window.matchMedia("(hover: hover)").matches;
        }}
        onMouseLeave={() => {
          motionState.current.hover = false;
        }}
        className="relative h-80 w-full cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing sm:h-[25rem] lg:h-[28rem]"
      >
        {slides.map((project, index) => (
          <ProjectCard
            key={`${project.id}-${index}`}
            project={project}
            index={index}
            active={active}
            onPick={pick}
            cardRef={(element) => {
              cards.current[index] = element;
            }}
          />
        ))}
      </div>

      <div className="mt-2 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="السابق"
          className={ROUND}
        >
          →
        </button>
        <p
          dir="ltr"
          className="w-20 text-center text-lg font-bold text-[#263746]"
        >
          <span className="text-2xl">
            {String((active % total) + 1).padStart(2, "0")}
          </span>{" "}
          / {String(total).padStart(2, "0")}
        </p>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="التالي"
          className={ROUND}
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "تشغيل الحركة" : "إيقاف الحركة"}
          className={`${ROUND} text-sm motion-reduce:hidden`}
        >
          {paused ? "▶" : "❚❚"}
        </button>
      </div>
    </>
  );
}

export default function FeaturedProjectsSection({
  projects = FEATURED_PROJECTS,
}) {
  return (
    <section
      dir="rtl"
      aria-labelledby="projects-title"
      className="overflow-x-clip bg-[#F8F8F2] py-14 lg:py-20"
    >
      <header className="site-container section-header">
        <span
          aria-hidden="true"
          className="mx-auto mb-3 block size-7 rounded-full bg-[#F4C95D] ring-4 ring-[#F4C95D]/30"
        />

        <h2
          id="projects-title"
          className="text-3xl font-extrabold text-[#263746] sm:text-4xl"
        >
          أبرز المشاريع
        </h2>

        <p className="mt-3 text-base leading-8 text-[#263746]/80">
          نماذج من تكوينات الطاقة الشمسية المنشورة لدى جهات السوق المحلي.
        </p>
      </header>

      <div className="site-container mt-8">
        {projects.length ? (
          <Carousel projects={projects} />
        ) : (
          <p className="mt-10 text-center text-[#263746]/70">
            لا تتوفر حالياً بيانات لعرض النماذج.
          </p>
        )}
      </div>
    </section>
  );
}
