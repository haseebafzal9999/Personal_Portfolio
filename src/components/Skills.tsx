"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Brain, Code2, Database, LayoutDashboard, LineChart, Server, Workflow, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SKILLS } from "@/lib/profile";
import { useInView, usePageVisible } from "@/lib/hooks";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/animations";
import SectionHeading from "./ui/SectionHeading";

const ICONS: Record<string, LucideIcon> = {
  "Programming Languages": Code2,
  "Backend Development": Server,
  "AI & LLM": Brain,
  "Frontend Development": LayoutDashboard,
  Databases: Database,
  "Automation & Integration": Workflow,
  "Machine Learning & Data": LineChart,
  "Tools & Platforms": Wrench,
};

const SPAN: Record<string, string> = {
  "Backend Development": "lg:col-span-2",
  "AI & LLM": "lg:col-span-2",
  "Frontend Development": "lg:col-span-2",
  "Automation & Integration": "lg:col-span-2",
};

// Order chosen so every row of the 4-column grid is completely filled.
const ORDER = ["Backend Development", "Programming Languages", "Databases", "AI & LLM", "Frontend Development", "Automation & Integration", "Machine Learning & Data", "Tools & Platforms"];
const GROUPS = ORDER.map((t) => SKILLS.find((g) => g.title === t)).filter((g): g is (typeof SKILLS)[number] => Boolean(g));

export default function Skills() {
  const { ref, inView } = useInView<HTMLElement>("0px");
  const visible = usePageVisible();
  const [lit, setLit] = useState(0);
  const [hold, setHold] = useState(false);

  useEffect(() => {
    if (!inView || !visible || hold) return;
    const id = setInterval(() => setLit((l) => (l + 1) % GROUPS.length), 2400);
    return () => clearInterval(id);
  }, [inView, visible, hold]);

  return (
    <section id="skills" ref={ref} className="relative overflow-hidden border-y border-ink/[0.06] bg-cream/70 py-24 md:py-36">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />
      <div className="container relative mx-auto px-6 md:px-12">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title={
            <>
              TECHNICAL <span className="grad-text">SKILLS</span>
            </>
          }
          sub="The languages, frameworks and platforms I use to ship backend systems, full stack products and AI-powered features."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
          {GROUPS.map((g, i) => {
            const Icon = ICONS[g.title] ?? Code2;
            const on = lit === i;
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: EASE }}
                onPointerEnter={() => setLit(i)}
                className={cn(
                  "relative overflow-hidden rounded-3xl border p-6 transition-all duration-500",
                  SPAN[g.title],
                  on ? "-translate-y-1 border-gold/60 bg-white shadow-[0_26px_60px_-28px_rgba(200,146,31,0.6)]" : "border-ink/10 bg-white/70"
                )}
              >
                <div className={cn("absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-gold via-sun to-gold transition-opacity duration-500", on ? "opacity-100" : "opacity-0")} />
                <div className="mb-5 flex items-center gap-3">
                  <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-500", on ? "bg-navy text-sun" : "bg-gold/15 text-gold-deep")}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-base font-bold leading-tight">{g.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-ink/10 bg-ivory px-2.5 py-1.5 font-mono text-[11px] text-ink/80 transition-colors hover:border-gold hover:bg-gold/10"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
