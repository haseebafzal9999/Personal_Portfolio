"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, CalendarCheck, Download, Sparkles } from "lucide-react";
import { EASE } from "@/lib/animations";
import { TOOLS } from "@/lib/content";
import { PROJECTS } from "@/lib/projects";
import { PROFILE } from "@/lib/profile";
import { scrollToId, useCountUp, useInView, usePageVisible, useTypewriter } from "@/lib/hooks";
import { useConsultation } from "./ConsultationProvider";
import Socials from "./ui/Socials";

const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false });

function Name() {
  const words = ["Haseeb", "Afzal"];
  return (
    <h1 aria-label={`${PROFILE.name} — ${PROFILE.title}`} className="mb-4">
      <span className="block font-display text-[clamp(2.7rem,5.2vw,4.7rem)] font-bold leading-[1] tracking-tight whitespace-nowrap" aria-hidden="true">
        {words.map((w, i) => (
          <span key={w} className="mr-[0.2em] inline-block overflow-hidden align-bottom">
            <motion.span
              initial={{ y: "115%", rotate: 5 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.12 }}
              className={`inline-block ${i === 1 ? "grad-text" : ""}`}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </span>
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.55 }}
        className="mt-2 block font-serif text-[clamp(1.25rem,2.5vw,2.05rem)] font-medium italic leading-tight text-navy"
      >
        Full Stack Developer <span className="text-gold">&amp;</span> AI Engineer
      </motion.span>
    </h1>
  );
}

function Stat({ value, suffix = "", label, start, decimals = 0 }: { value: number; suffix?: string; label: string; start: boolean; decimals?: number }) {
  const v = useCountUp(value, start, 1800);
  return (
    <div className="min-w-[96px]">
      <div className="font-display text-3xl font-bold text-navy md:text-4xl">
        {decimals ? v.toFixed(decimals) : Math.round(v)}
        <span className="text-gold">{suffix}</span>
      </div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">{label}</div>
    </div>
  );
}

function FloatChip({ className, delay = 0, children }: { className: string; delay?: number; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.1 + delay, duration: 0.6, ease: EASE }}
      className={`absolute z-20 ${className}`}
    >
      <div className="animate-float glass-strong flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-semibold text-navy" style={{ animationDelay: `${delay * 2}s` }}>
        {children}
      </div>
    </motion.div>
  );
}

/** The portrait: arch frame, parallax tilt, floating chips and a rotating badge. */
function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 });
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={reset} className="relative mx-auto aspect-[4/5] w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[440px]" style={{ perspective: 1200 }}>
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative h-full w-full">
        {/* offset gold outline */}
        <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-[2.2rem] border-2 border-gold/50" style={{ transform: "translateZ(-30px) translate(16px,16px)" }} />
        {/* frame */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[2.2rem] border-[6px] border-white bg-white shadow-[0_40px_90px_-30px_rgba(20,32,74,0.55)]"
        >
          <Image
            src={PROFILE.photo}
            alt="Portrait of Haseeb Afzal"
            fill
            priority
            sizes="(max-width: 640px) 300px, 440px"
            className="object-cover object-[50%_12%]"
          />
          <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-gold/30" />
        </motion.div>

        {/* floating chips */}
        <FloatChip className="-left-4 top-[18%] sm:-left-10" delay={0}>
          <span className="h-2 w-2 rounded-full bg-emerald" /> Clean Architecture
        </FloatChip>
        <FloatChip className="-right-3 top-[8%] sm:-right-8" delay={0.25}>
          <Sparkles className="h-3.5 w-3.5 text-gold" /> Agentic AI
        </FloatChip>
        <FloatChip className="-right-4 top-[58%] sm:-right-12" delay={0.5}>
          <span className="h-2 w-2 rounded-full bg-gold" /> Voice AI agents
        </FloatChip>
        <FloatChip className="-left-3 bottom-[10%] sm:-left-12" delay={0.75}>
          <span className="h-2 w-2 rounded-full bg-azure" /> Automation
        </FloatChip>

        {/* rotating badge */}
        <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.3, duration: 0.7, ease: EASE }} className="absolute -bottom-6 right-2 z-20 sm:-bottom-8 sm:right-0">
          <div className="relative flex h-[104px] w-[104px] items-center justify-center rounded-full bg-navy shadow-[0_18px_40px_-12px_rgba(20,32,74,0.6)] sm:h-[120px] sm:w-[120px]">
            <svg viewBox="0 0 120 120" className="absolute inset-0 animate-spin-slow" aria-hidden="true">
              <defs>
                <path id="hero-circ" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
              </defs>
              <text fontSize="9.6" letterSpacing="2.6" fill="#F2B33D" fontFamily="'JetBrains Mono Variable', monospace" fontWeight="600">
                <textPath href="#hero-circ">FULL STACK • AI ENGINEER • .NET • FASTAPI •</textPath>
              </text>
            </svg>
            <span className="font-serif text-2xl font-semibold italic text-sun">HA</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const { open } = useConsultation();
  const [sceneReady, setSceneReady] = useState(false);
  const { ref, inView } = useInView<HTMLElement>("100px 0px");
  const visible = usePageVisible();
  const typed = useTypewriter(PROFILE.specialities, inView && visible);

  useEffect(() => {
    let cancelled = false;
    const w = window as typeof window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const mount = () => !cancelled && setSceneReady(true);
    let id: number;
    if (typeof w.requestIdleCallback === "function") id = w.requestIdleCallback(mount, { timeout: 1000 });
    else id = window.setTimeout(mount, 200);
    return () => {
      cancelled = true;
      if (typeof w.cancelIdleCallback === "function") w.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, []);

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden pb-14 pt-28 lg:pt-24">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-32 top-24 h-[480px] w-[480px] rounded-full bg-sun/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-navy/10 blur-[120px]" />

      <div className="container relative z-10 mx-auto grid items-center gap-14 px-6 md:px-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
        {/* text */}
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="glass mb-5 inline-flex max-w-full items-center gap-3 rounded-full px-4 py-2"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
            </span>
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-navy sm:text-[11px]">Open to internships · backend · full stack · AI</span>
          </motion.div>

          <p className="mb-1 flex items-center gap-2 font-serif text-lg italic text-mute">
            <span className="inline-block origin-[70%_70%] animate-wave">👋</span> Hello, I&apos;m
          </p>
          <Name />

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }} className="mb-4 flex h-6 items-center font-mono text-sm text-navy" aria-hidden="true">
            <span className="mr-2 text-gold">&gt;</span>
            <span className="caret">{typed}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.8 }}
            className="mb-6 max-w-xl text-base leading-relaxed text-mute"
          >
            {PROFILE.bio[0]}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 1 }} className="mb-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => scrollToId("work")}
              className="group flex items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-[13px] font-semibold tracking-[0.08em] text-ivory shadow-[0_18px_40px_-16px_rgba(20,32,74,0.7)] transition-all duration-300 hover:-translate-y-1 hover:bg-ink"
            >
              VIEW MY WORK
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={open}
              className="group flex items-center justify-center gap-2 rounded-xl border border-gold/60 bg-gradient-to-r from-sun/30 to-gold/20 px-6 py-3.5 text-[13px] font-semibold tracking-[0.08em] text-ink transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:from-sun/60 hover:to-gold/40"
            >
              <CalendarCheck className="h-4 w-4 text-gold-deep" />
              HIRE ME / BOOK A CALL
            </button>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.8 }} className="mb-7 flex flex-wrap items-center gap-4">
            <Socials />
            <span className="hidden h-8 w-px bg-ink/15 sm:block" />
            <a
              href={PROFILE.cv.file}
              download
              className="flex items-center gap-2 rounded-full border border-navy/20 bg-white/80 px-5 py-2.5 text-[12px] font-semibold tracking-[0.08em] text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10"
            >
              <Download className="h-4 w-4" />
              DOWNLOAD CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.25 }}
            className="flex flex-wrap gap-x-10 gap-y-4 border-t border-ink/10 pt-5"
          >
            <Stat value={1.5} decimals={1} suffix="+" label="Years experience" start={inView} />
            <Stat value={PROJECTS.length} label="Projects" start={inView} />
            <Stat value={TOOLS.length} suffix="+" label="Technologies" start={inView} />
            <Stat value={3} label="Companies" start={inView} />
          </motion.div>
        </div>

        {/* portrait + 3D */}
        <div className="relative order-1 lg:order-2">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: sceneReady ? 1 : 0 }} transition={{ duration: 1.4 }} className="pointer-events-none absolute -inset-[17%] z-0 hidden sm:block">
            {sceneReady && <HeroScene active={inView && visible} />}
          </motion.div>
          <div className="relative z-10">
            <Portrait />
          </div>
        </div>
      </div>
    </section>
  );
}
