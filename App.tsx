import React, { useEffect, useMemo, useRef, useState } from "react";

type ThemeId = "NEON_ORBIT" | "AURORA_GRID" | "OBSIDIAN_PRISM" | "SOLAR_FLARE";

type Theme = {
  id: ThemeId;
  name: string;
  accentA: string;
  accentB: string;
  accentC: string;
  bgFrom: string;
  bgVia: string;
  bgTo: string;
  glow: string;
  text: string;
  card: string;
  border: string;
};

const THEMES: Theme[] = [
  {
    id: "NEON_ORBIT",
    name: "Neon Orbit",
    accentA: "from-fuchsia-500",
    accentB: "via-cyan-400",
    accentC: "to-violet-500",
    bgFrom: "from-slate-950",
    bgVia: "via-slate-900",
    bgTo: "to-black",
    glow: "shadow-[0_0_40px_rgba(56,189,248,0.25)]",
    text: "text-slate-100",
    card: "bg-white/6",
    border: "border-white/10",
  },
  {
    id: "AURORA_GRID",
    name: "Aurora Grid",
    accentA: "from-emerald-400",
    accentB: "via-sky-400",
    accentC: "to-pink-400",
    bgFrom: "from-[#040816]",
    bgVia: "via-[#071a2a]",
    bgTo: "to-[#02040a]",
    glow: "shadow-[0_0_44px_rgba(52,211,153,0.18)]",
    text: "text-slate-50",
    card: "bg-white/7",
    border: "border-white/12",
  },
  {
    id: "OBSIDIAN_PRISM",
    name: "Obsidian Prism",
    accentA: "from-amber-300",
    accentB: "via-rose-400",
    accentC: "to-indigo-400",
    bgFrom: "from-[#050507]",
    bgVia: "via-[#0b0b14]",
    bgTo: "to-[#020205]",
    glow: "shadow-[0_0_46px_rgba(251,191,36,0.14)]",
    text: "text-zinc-50",
    card: "bg-white/6",
    border: "border-white/10",
  },
  {
    id: "SOLAR_FLARE",
    name: "Solar Flare",
    accentA: "from-orange-400",
    accentB: "via-fuchsia-400",
    accentC: "to-sky-400",
    bgFrom: "from-[#05050a]",
    bgVia: "via-[#12061b]",
    bgTo: "to-[#020208]",
    glow: "shadow-[0_0_48px_rgba(251,146,60,0.16)]",
    text: "text-slate-50",
    card: "bg-white/7",
    border: "border-white/12",
  },
];

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function formatTime(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const s = total % 60;
  const m = Math.floor(total / 60) % 60;
  const h = Math.floor(total / 3600);
  const pad = (x: number) => String(x).padStart(2, "0");
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function Icon({ name }: { name: "spark" | "shield" | "bolt" | "ticket" | "arrow" | "wand" }) {
  const common = "w-4 h-4";
  switch (name) {
    case "spark":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2l1.2 5.2L18 9l-4.8 1.8L12 16l-1.2-5.2L6 9l4.8-1.8L12 2Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M5 14l.6 2.6L8 18l-2.4.9L5 21l-.6-2.1L2 18l2.4-.4L5 14Z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "shield":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2l8 4v6c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M9.5 12.2l1.7 1.7L15 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "bolt":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M13 2L3 14h7l-1 8 12-14h-7l-1-6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "ticket":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V7Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M9 9h6M9 12h6M9 15h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "arrow":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "wand":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 20l10-10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M9 6l1-3 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 14l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

function Chip({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "accent" | "danger" | "success";
}) {
  const cls =
    tone === "accent"
      ? "border-white/15 bg-white/10 text-white"
      : tone === "success"
        ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-100"
        : tone === "danger"
          ? "border-rose-400/25 bg-rose-400/10 text-rose-100"
          : "border-white/10 bg-white/6 text-slate-200";
  return <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs ${cls}`}>{children}</span>;
}

function StatCard({
  label,
  value,
  hint,
  icon,
  accent,
  theme,
}: {
  label: string;
  value: string;
  hint: string;
  icon: React.ReactNode;
  accent: string;
  theme: Theme;
}) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl border ${theme.border} ${theme.card} p-4 backdrop-blur-xl`}>
      <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${accent} opacity-20 blur-2xl`} />
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs text-slate-300/90">{label}</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight text-white">{value}</div>
          <div className="mt-1 text-xs text-slate-300/80">{hint}</div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/8 p-2 text-white/90">{icon}</div>
      </div>
      <div className="mt-4 h-px w-full bg-gradient-to-r from-white/0 via-white/12 to-white/0" />
      <div className="mt-3 flex items-center justify-between text-xs text-slate-300/80">
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
          Live telemetry
        </span>
        <span className="opacity-70 group-hover:opacity-100 transition">View</span>
      </div>
    </div>
  );
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const onChange = () => setReduced(!!mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

export default function App() {
  const reducedMotion = useReducedMotion();

  const [seed, setSeed] = useState(() => Math.floor(Date.now() / 1000));
  const rng = useMemo(() => mulberry32(seed), [seed]);

  const theme = useMemo(() => {
    const idx = Math.floor(rng() * THEMES.length);
    return THEMES[clamp(idx, 0, THEMES.length - 1)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed]);

  const [navOpen, setNavOpen] = useState(false);
  const [autoAnimate, setAutoAnimate] = useState(true);
  const [hype, setHype] = useState(() => Math.floor(35 + (rng() * 45)));
  const [sound, setSound] = useState(false);
  const [glitch, setGlitch] = useState(true);

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  const [countdownTo] = useState(() => {
    const d = new Date();
    d.setFullYear(2027, 5, 18); // 18 Jun 2027
    d.setHours(19, 0, 0, 0);
    return d.getTime();
  });

  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(t);
  }, []);

  const remaining = Math.max(0, countdownTo - now);

  const pointer = useRef({ x: 0.5, y: 0.3 });
  const [parallax, setParallax] = useState({ x: 0.5, y: 0.3 });

  useEffect(() => {
    if (reducedMotion) return;

    const onMove = (e: PointerEvent) => {
      const x = e.clientX / Math.max(1, window.innerWidth);
      const y = e.clientY / Math.max(1, window.innerHeight);
      pointer.current = { x, y };
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const loop = () => {
      raf = window.requestAnimationFrame(loop);
      if (!autoAnimate) return;
      setParallax((p) => {
        const nx = p.x + (pointer.current.x - p.x) * 0.06;
        const ny = p.y + (pointer.current.y - p.y) * 0.06;
        return { x: nx, y: ny };
      });
    };
    raf = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(raf);
    };
  }, [autoAnimate, reducedMotion]);

  useEffect(() => {
    if (!autoAnimate || reducedMotion) return;
    const id = window.setInterval(() => {
      setHype((h) => {
        const delta = Math.round((rng() - 0.5) * 7);
        return clamp(h + delta, 10, 95);
      });
    }, 900);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoAnimate, reducedMotion, seed]);

  const onRandomise = () => {
    setSeed(Math.floor(Date.now() / 1000) + Math.floor(Math.random() * 10000));
    setStatus("idle");
    setNavOpen(false);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    setStatus(ok ? "ok" : "error");
  };

  const auraX = (parallax.x - 0.5) * 60;
  const auraY = (parallax.y - 0.5) * 50;

  const accentGradient = `bg-gradient-to-r ${theme.accentA} ${theme.accentB} ${theme.accentC}`;
  const accentText = `bg-clip-text text-transparent ${accentGradient}`;

  return (
    <div className={`min-h-screen ${theme.text} bg-gradient-to-b ${theme.bgFrom} ${theme.bgVia} ${theme.bgTo}`}>
      {/* Background layers */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {/* soft radial auras */}
        <div
          className={`absolute left-1/2 top-1/2 h-[60rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-30 ${theme.glow}`}
          style={{
            transform: `translate(calc(-50% + ${auraX}px), calc(-50% + ${auraY}px))`,
          }}
        />
        <div
          className={`absolute left-[10%] top-[20%] h-[28rem] w-[28rem] rounded-full bg-gradient-to-br ${theme.accentA} ${theme.accentB} ${theme.accentC} opacity-12 blur-3xl`}
          style={{
            transform: `translate(${auraX * 0.6}px, ${auraY * 0.6}px)`,
          }}
        />
        {/* grid */}
        <div className="absolute inset-0 opacity-[0.18]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
              maskImage:
                "radial-gradient(closest-side, rgba(0,0,0,0.95), rgba(0,0,0,0.25), rgba(0,0,0,0))",
              WebkitMaskImage:
                "radial-gradient(closest-side, rgba(0,0,0,0.95), rgba(0,0,0,0.25), rgba(0,0,0,0))",
              transform: `translate(${auraX * 0.12}px, ${auraY * 0.1}px)`,
            }}
          />
        </div>

        {/* scanline + noise */}
        <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, rgba(255,255,255,0.25) 0px, rgba(255,255,255,0.25) 1px, transparent 2px, transparent 6px)",
              transform: `translateY(${autoAnimate && !reducedMotion ? (now / 40) % 24 : 0}px)`,
            }}
          />
        </div>

        {/* floating shards */}
        <div
          className="absolute inset-0"
          style={{
            transform: `translate(${auraX * 0.2}px, ${auraY * 0.2}px)`,
          }}
        >
          {Array.from({ length: 8 }).map((_, i) => {
            const t = i * 137.5;
            const left = (i * 11 + 8) % 92;
            const top = (i * 17 + 9) % 78;
            const rot = (t + (autoAnimate && !reducedMotion ? (now / 25) : 0)) % 360;
            const scale = 0.8 + (i % 3) * 0.25;
            const opacity = 0.08 + (i % 4) * 0.03;
            return (
              <div
                key={i}
                className={`absolute h-40 w-40 rounded-3xl border border-white/10 ${theme.card} backdrop-blur-xl`}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${scale})`,
                  opacity,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`relative grid h-10 w-10 place-items-center rounded-2xl border ${theme.border} ${theme.card} backdrop-blur-xl`}>
              <div className={`absolute inset-0 rounded-2xl opacity-30 ${accentGradient} blur-xl`} />
              <div className="relative text-white">
                <Icon name="spark" />
              </div>
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight text-white">World Championship 2027</div>
              <div className="text-xs text-slate-300/80">Competition landing • Futuristic randomised theme</div>
            </div>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <Chip>
              Theme: <span className="text-white/95">{theme.name}</span>
            </Chip>
            <Chip tone={reducedMotion ? "danger" : "success"}>
              <span className="inline-flex items-center gap-1">
                <Icon name="shield" />
                {reducedMotion ? "Reduced motion" : "Motion enabled"}
              </span>
            </Chip>

            <button
              type="button"
              onClick={onRandomise}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/8 px-4 py-2 text-sm text-white/90 backdrop-blur-xl transition hover:bg-white/12 focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              <Icon name="wand" />
              Randomise theme
            </button>

            <button
              type="button"
              onClick={() => setNavOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/6 px-4 py-2 text-sm text-white/90 backdrop-blur-xl transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              Menu
              <span className={`transition ${navOpen ? "rotate-90" : ""}`}>
                <Icon name="arrow" />
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onRandomise}
              className="rounded-xl border border-white/12 bg-white/8 px-3 py-2 text-sm text-white/90 backdrop-blur-xl transition hover:bg-white/12 focus:outline-none focus:ring-2 focus:ring-white/20"
              aria-label="Randomise theme"
            >
              <Icon name="wand" />
            </button>
            <button
              type="button"
              onClick={() => setNavOpen((v) => !v)}
              className="rounded-xl border border-white/12 bg-white/6 px-3 py-2 text-sm text-white/90 backdrop-blur-xl transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
              aria-expanded={navOpen}
              aria-controls="mobile-nav"
            >
              Menu
            </button>
          </div>
        </header>

        {/* Mobile nav */}
        {navOpen && (
          <div
            id="mobile-nav"
            className={`mt-4 rounded-2xl border ${theme.border} ${theme.card} p-3 backdrop-blur-xl md:hidden`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <Chip>
                Theme: <span className="text-white/95">{theme.name}</span>
              </Chip>
              <Chip tone={reducedMotion ? "danger" : "success"}>
                <span className="inline-flex items-center gap-1">
                  <Icon name="shield" />
                  {reducedMotion ? "Reduced motion" : "Motion enabled"}
                </span>
              </Chip>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAutoAnimate((v) => !v)}
                className="rounded-xl border border-white/12 bg-white/6 px-3 py-2 text-sm text-white/90 transition hover:bg-white/10"
              >
                Auto-animate: <span className="text-white">{autoAnimate ? "ON" : "OFF"}</span>
              </button>
              <button
                type="button"
                onClick={() => setGlitch((v) => !v)}
                className="rounded-xl border border-white/12 bg-white/6 px-3 py-2 text-sm text-white/90 transition hover:bg-white/10"
              >
                Glitch: <span className="text-white">{glitch ? "ON" : "OFF"}</span>
              </button>
              <button
                type="button"
                onClick={() => setSound((v) => !v)}
                className="rounded-xl border border-white/12 bg-white/6 px-3 py-2 text-sm text-white/90 transition hover:bg-white/10"
              >
                Sound: <span className="text-white">{sound ? "ARMED" : "MUTED"}</span>
              </button>
              <button
                type="button"
                onClick={onRandomise}
                className="rounded-xl border border-white/12 bg-white/8 px-3 py-2 text-sm text-white/90 transition hover:bg-white/12"
              >
                Randomise
              </button>
            </div>
          </div>
        )}

        {/* Hero */}
        <main className="mt-10 grid items-start gap-8 lg:mt-14 lg:grid-cols-12">
          <section className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Chip tone="accent">
                <Icon name="bolt" />
                Global Qualifiers Open
              </Chip>
              <Chip>City: Neo Arcadia</Chip>
              <Chip>Season: 2027</Chip>
            </div>

            <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Enter the <span className={accentText}>World Championship</span> — where performance meets spectacle.
            </h1>

            <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-slate-200/85 sm:text-lg">
              Futuristic landing page dengan tema yang diacak, animasi parallax, efek “scanline”, dan panel kontrol interaktif — cocok untuk
              submission kompetisi desain 2027.
            </p>

            {/* CTA row */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => setHype((h) => clamp(h + 8, 10, 95))}
                className={`group inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-black transition focus:outline-none focus:ring-2 focus:ring-white/30 ${accentGradient}`}
                aria-label="Boost hype"
              >
                Boost signal
                <span className="transition group-hover:translate-x-0.5">
                  <Icon name="arrow" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => setAutoAnimate((v) => !v)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/8 px-5 py-3 text-sm font-semibold text-white/90 backdrop-blur-xl transition hover:bg-white/12 focus:outline-none focus:ring-2 focus:ring-white/20"
              >
                Auto-animate: <span className="text-white">{autoAnimate ? "ON" : "OFF"}</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGlitch((v) => !v)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/6 px-4 py-3 text-sm text-white/90 backdrop-blur-xl transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
                >
                  Glitch: <span className="text-white">{glitch ? "ON" : "OFF"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSound((v) => !v)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/6 px-4 py-3 text-sm text-white/90 backdrop-blur-xl transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
                >
                  Sound: <span className="text-white">{sound ? "ARMED" : "MUTED"}</span>
                </button>
              </div>
            </div>

            {/* Glitch label */}
            <div className="mt-6">
              <div className="relative inline-block">
                <div
                  className={`text-xs tracking-[0.35em] uppercase text-slate-300/80 ${
                    glitch && !reducedMotion ? "select-none" : ""
                  }`}
                >
                  Official Broadcast Feed
                </div>
                {glitch && !reducedMotion && (
                  <>
                    <div
                      className="pointer-events-none absolute left-0 top-0 text-xs tracking-[0.35em] uppercase text-fuchsia-300/45"
                      style={{
                        transform: `translate(${Math.sin(now / 90) * 2.2}px, ${Math.cos(now / 110) * 0.8}px)`,
                        clipPath: "inset(0 0 55% 0)",
                        mixBlendMode: "screen",
                      }}
                    >
                      Official Broadcast Feed
                    </div>
                    <div
                      className="pointer-events-none absolute left-0 top-0 text-xs tracking-[0.35em] uppercase text-cyan-300/45"
                      style={{
                        transform: `translate(${Math.cos(now / 80) * -2.0}px, ${Math.sin(now / 120) * 1.2}px)`,
                        clipPath: "inset(55% 0 0 0)",
                        mixBlendMode: "screen",
                      }}
                    >
                      Official Broadcast Feed
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Hype meter */}
            <div className={`mt-5 rounded-2xl border ${theme.border} ${theme.card} p-4 backdrop-blur-xl`}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-white">Signal Hype Meter</div>
                  <div className="mt-1 text-xs text-slate-300/80">Interactive meter — reacts to random drift & your actions.</div>
                </div>
                <Chip tone={hype >= 70 ? "success" : hype <= 25 ? "danger" : "neutral"}>{hype}%</Chip>
              </div>

              <div className="mt-4">
                <div className="h-3 w-full rounded-full bg-white/8">
                  <div
                    className={`h-3 rounded-full ${accentGradient}`}
                    style={{
                      width: `${hype}%`,
                      transition: reducedMotion ? "none" : "width 450ms cubic-bezier(.2,.8,.2,1)",
                    }}
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setHype((h) => clamp(h - 10, 10, 95))}
                    className="rounded-xl border border-white/12 bg-white/6 px-3 py-2 text-xs text-white/90 transition hover:bg-white/10"
                  >
                    Damp -10
                  </button>
                  <button
                    type="button"
                    onClick={() => setHype((h) => clamp(h + 10, 10, 95))}
                    className="rounded-xl border border-white/12 bg-white/6 px-3 py-2 text-xs text-white/90 transition hover:bg-white/10"
                  >
                    Amplify +10
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const n = 10 + Math.floor(Math.random() * 86);
                      setHype(n);
                    }}
                    className="rounded-xl border border-white/12 bg-white/8 px-3 py-2 text-xs text-white/90 transition hover:bg-white/12"
                  >
                    Random
                  </button>
                  <span className="ml-auto text-xs text-slate-300/70">
                    Motion: <span className="text-white/90">{autoAnimate && !reducedMotion ? "Active" : "Paused"}</span>
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Right side panel */}
          <aside className="lg:col-span-5">
            <div className={`relative overflow-hidden rounded-3xl border ${theme.border} ${theme.card} p-5 backdrop-blur-xl`}>
              <div className={`absolute -left-14 -top-14 h-44 w-44 rounded-full ${accentGradient} opacity-20 blur-3xl`} />
              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-white">Countdown to Opening Ceremony</div>
                    <div className="mt-1 text-xs text-slate-300/80">Neo Arcadia • Stadium Core</div>
                  </div>
                  <Chip tone={remaining === 0 ? "success" : "neutral"}>
                    <Icon name="ticket" /> {remaining === 0 ? "LIVE" : "T‑minus"}
                  </Chip>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{formatTime(remaining)}</div>
                  <div className="text-right text-xs text-slate-300/80">
                    18 Jun 2027 • 19:00
                    <div className="mt-1 text-[11px] text-slate-300/65">Local time (demo)</div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <StatCard
                    label="Teams seeded"
                    value={`${Math.floor(48 + (hype / 100) * 16)}/64`}
                    hint="Auto-adjusted"
                    icon={<Icon name="shield" />}
                    accent={`${theme.accentA} ${theme.accentB} ${theme.accentC}`}
                    theme={theme}
                  />
                  <StatCard
                    label="Stream latency"
                    value={`${(9.5 - hype / 20).toFixed(1)} ms`}
                    hint="Optimised route"
                    icon={<Icon name="bolt" />}
                    accent={`${theme.accentC} ${theme.accentB} ${theme.accentA}`}
                    theme={theme}
                  />
                </div>

                {/* Form */}
                <form onSubmit={onSubmit} className="mt-5">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold text-white">Get early access drops</div>
                    {status === "ok" ? (
                      <Chip tone="success">Registered</Chip>
                    ) : status === "error" ? (
                      <Chip tone="danger">Invalid email</Chip>
                    ) : (
                      <Chip>One‑tap RSVP</Chip>
                    )}
                  </div>

                  <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                    <label className="sr-only" htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setStatus("idle");
                      }}
                      placeholder="you@team.com"
                      className="w-full flex-1 rounded-2xl border border-white/12 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-slate-400/70 outline-none backdrop-blur-xl focus:ring-2 focus:ring-white/20"
                      inputMode="email"
                      autoComplete="email"
                    />
                    <button
                      type="submit"
                      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-black transition focus:outline-none focus:ring-2 focus:ring-white/30 ${accentGradient}`}
                    >
                      RSVP
                      <Icon name="arrow" />
                    </button>
                  </div>
                  <div className="mt-2 text-[11px] text-slate-300/70">
                    Demo only (no external services). Toggle “Sound” just arms the UI—no audio emitted.
                  </div>
                </form>

                {/* Micro controls */}
                <div className="mt-5 grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setAutoAnimate((v) => !v)}
                    className="rounded-2xl border border-white/12 bg-white/6 px-3 py-3 text-xs text-white/90 transition hover:bg-white/10"
                  >
                    Auto
                    <div className="mt-1 text-[11px] text-slate-300/70">{autoAnimate ? "ON" : "OFF"}</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setGlitch((v) => !v)}
                    className="rounded-2xl border border-white/12 bg-white/6 px-3 py-3 text-xs text-white/90 transition hover:bg-white/10"
                  >
                    Glitch
                    <div className="mt-1 text-[11px] text-slate-300/70">{glitch ? "ON" : "OFF"}</div>
                  </button>
                  <button
                    type="button"
                    onClick={onRandomise}
                    className="rounded-2xl border border-white/12 bg-white/8 px-3 py-3 text-xs text-white/90 transition hover:bg-white/12"
                  >
                    Random
                    <div className="mt-1 text-[11px] text-slate-300/70">Theme</div>
                  </button>
                </div>
              </div>
            </div>

            {/* Feature strip */}
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { t: "Adaptive Theme", d: "Seeded random palettes.", i: <Icon name="wand" /> },
                { t: "Parallax Aura", d: "Pointer-reactive glow.", i: <Icon name="spark" /> },
                { t: "Broadcast Glitch", d: "Split-layer text FX.", i: <Icon name="bolt" /> },
              ].map((x) => (
                <div key={x.t} className={`rounded-2xl border ${theme.border} ${theme.card} p-4 backdrop-blur-xl`}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-semibold text-white">{x.t}</div>
                    <div className="rounded-xl border border-white/10 bg-white/8 p-2 text-white/90">{x.i}</div>
                  </div>
                  <div className="mt-2 text-xs text-slate-300/80">{x.d}</div>
                </div>
              ))}
            </div>
          </aside>
        </main>

        {/* Footer */}
        <footer className="mt-14 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs text-slate-300/70">
              © 2027 World Championship (concept). Built for competition landing demo — random theme + futuristic motion.
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Chip>
                Seed: <span className="text-white/90">{seed}</span>
              </Chip>
              <Chip>
                Mode: <span className="text-white/90">{reducedMotion ? "Reduced" : "Standard"}</span>
              </Chip>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}