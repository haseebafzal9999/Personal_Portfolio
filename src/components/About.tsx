"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Bot, GraduationCap, Layers, Link2, MapPin, MessageCircle, Server, Sparkles, Zap, Briefcase } from "lucide-react";
import { EDUCATION, FOCUS, PROFILE } from "@/lib/profile";
import { useInView, usePageVisible } from "@/lib/hooks";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/animations";
import SectionHeading from "./ui/SectionHeading";
import Tilt from "./ui/Tilt";

const ShapesScene = dynamic(() => import("./three/ShapesScene"), { ssr: false });

const GOALS = [
  { icon: Zap, text: "Reduce manual work." },
  { icon: MessageCircle, text: "Improve customer engagement." },
  { icon: Link2, text: "Connect disconnected systems." },
  { icon: Layers, text: "Build scalable workflows." },
];

const FOCUS_ICONS = [Sparkles, Bot, Layers, Server];

const FACTS = [
  { icon: MapPin, label: "Based in", value: PROFILE.location },
  { icon: Briefcase, label: "Currently", value: "Full Stack Developer at ApexAutoSoft (Remote)" },
  { icon: GraduationCap, label: "Studying", value: `${EDUCATION.degree}, UET Lahore · ${EDUCATION.period.replace("Sep 2023 – ", "")}` },
];

export default function About() {
  const { ref, inView } = useInView<HTMLElement>("150px 0px");
  const visible = usePageVisible();
  const [lit, setLit] = useState(0);
  const [mountScene, setMountScene] = useState(false);

  useEffect(() => {
    if (inView) setMountScene(true);
  }, [inView]);

  useEffect(() => {
    if (!inView || !visible) return;
    const id = setInterval(() => setLit((l) => (l + 1) % GOALS.length), 1800);
    return () => clearInterval(id);
  }, [inView, visible]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-24 md:py-36">
      <div className="pointer-events-none absolute -right-40 top-20 h-[460px] w-[460px] rounded-full bg-sun/20 blur-[130px]" />
      <div className="container relative mx-auto px-6 md:px-12">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title={
            <>
              BUILD LESS BUSYWORK. <br />
              <span className="grad-text">BUILD BETTER SYSTEMS.</span>
            </>
          }
        />

        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }} className="mb-9 space-y-4 text-base leading-relaxed text-mute md:text-lg">
              <p className="text-ink">
                I focus on building efficient, scalable digital systems that connect web applications, APIs, communication platforms, automation tools, and AI.
              </p>
              {PROFILE.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1, ease: EASE }} className="border-l-2 border-gold pl-6">
              <p className="mb-5 font-serif text-xl italic text-navy">The goal is simple:</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {GOALS.map((g, i) => {
                  const Icon = g.icon;
                  const on = lit === i;
                  return (
                    <li
                      key={g.text}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border px-4 py-3.5 text-sm transition-all duration-500",
                        on ? "border-gold/60 bg-gold/10 text-ink shadow-[0_12px_30px_-14px_rgba(200,146,31,0.5)]" : "border-ink/10 bg-white/70 text-mute"
                      )}
                    >
                      <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-500", on ? "bg-navy text-sun" : "bg-ink/5")}>
                        <Icon className="h-4 w-4" />
                      </span>
                      {g.text}
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </div>

          {/* 3D showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
            className="glass relative h-[360px] overflow-hidden rounded-[2rem] md:h-[440px]"
          >
            <div className="bg-dots pointer-events-none absolute inset-0 opacity-40" />
            <div className="absolute inset-0">{mountScene && <ShapesScene active={inView && visible} />}</div>
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-ink/10 bg-white/85 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-navy backdrop-blur">
              <span>Move your mouse</span>
              <span className="text-gold-deep">Interactive 3D</span>
            </div>
          </motion.div>
        </div>

        {/* focus */}
        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS.map((f, i) => {
            const Icon = FOCUS_ICONS[i];
            return (
              <motion.div key={f.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}>
                <Tilt glow="rgba(242,179,61,0.28)" max={7} className="glass rounded-3xl p-6">
                  <div style={{ transformStyle: "preserve-3d" }}>
                    <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-sun shadow-lg" style={{ transform: "translateZ(30px)" }}>
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mb-2 font-display text-lg font-bold" style={{ transform: "translateZ(20px)" }}>{f.title}</h3>
                    <p className="text-sm leading-relaxed text-mute">{f.text}</p>
                  </div>
                </Tilt>
              </motion.div>
            );
          })}
        </div>

        {/* quick facts */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {FACTS.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white/70 p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold-deep">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="mb-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">{label}</p>
                <p className="text-sm font-medium text-ink">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
