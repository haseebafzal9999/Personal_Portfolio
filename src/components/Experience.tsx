"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { CheckCircle2, Download, ExternalLink, FileText, GraduationCap } from "lucide-react";
import { EDUCATION, EXPERIENCE, PROFILE } from "@/lib/profile";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/animations";
import SectionHeading from "./ui/SectionHeading";

function DocCard({ title, sub, view, file }: { title: string; sub: string; view: string; file: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 shadow-[0_14px_36px_-24px_rgba(20,32,74,0.35)]">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-sun">
        <FileText className="h-6 w-6" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-display text-sm font-bold">{title}</p>
        <p className="truncate text-xs text-mute">{sub}</p>
      </div>
      <div className="flex gap-2">
        <a href={view} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} on Google Drive`} title="View on Google Drive" className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-navy transition-colors hover:border-gold hover:bg-gold/10">
          <ExternalLink className="h-4 w-4" />
        </a>
        <a href={file} download aria-label={`Download ${title}`} title="Download PDF" className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sun transition-transform hover:-translate-y-0.5">
          <Download className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 65%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });

  return (
    <section id="experience" className="relative overflow-hidden py-24 md:py-36">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-sun/20 blur-[130px]" />
      <div className="container relative mx-auto px-6 md:px-12">
        <SectionHeading
          index="03"
          eyebrow="Experience & Education"
          title={
            <>
              MY <span className="grad-text">JOURNEY</span> SO FAR
            </>
          }
          sub="From frontend internships to building AI-powered client systems — a steady path toward backend, full stack and AI engineering."
        />

        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.85fr]">
          {/* timeline */}
          <div ref={ref} className="relative">
            <div className="absolute bottom-0 left-[15px] top-2 w-[2px] bg-ink/10">
              <motion.div style={{ scaleY: fill }} className="h-full origin-top bg-gradient-to-b from-gold via-sun to-gold" />
            </div>
            <div className="space-y-8">
              {EXPERIENCE.map((job, i) => (
                <div key={job.company} className="relative pl-12">
                  <motion.span
                    initial={{ scale: 0.5 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "0px 0px -40% 0px" }}
                    transition={{ duration: 0.5 }}
                    style={{ x: "-50%" }}
                    className={cn("absolute left-[15px] top-8 z-10 h-[18px] w-[18px] rounded-full border-[3px] border-gold shadow-[0_0_0_6px_rgba(242,179,61,0.2)]", job.current ? "bg-gold" : "bg-ivory")}
                  />
                  <motion.article
                    initial={{ opacity: 0, x: 50, rotateY: -14 }}
                    whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                    viewport={{ once: true, margin: "-70px" }}
                    transition={{ duration: 0.8, delay: i * 0.05, ease: EASE }}
                    style={{ transformPerspective: 1200 }}
                    className="glass rounded-3xl p-6 md:p-8"
                  >
                    <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-bold leading-tight md:text-2xl">{job.role}</h3>
                        <p className="mt-1 font-serif text-lg italic text-navy">
                          {job.company} <span className="text-mute">· {job.place}</span>
                        </p>
                      </div>
                      <span className={cn("flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold", job.current ? "border-emerald/40 bg-emerald/10 text-emerald" : "border-ink/10 bg-ink/[0.03] text-mute")}>
                        {job.current && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" />}
                        {job.period}
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {job.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-3 text-sm leading-relaxed text-mute">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                </div>
              ))}
            </div>
          </div>

          {/* sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }} className="rounded-3xl bg-navy p-7 text-ivory shadow-[0_30px_70px_-30px_rgba(20,32,74,0.7)]">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sun/15 text-sun">
                <GraduationCap className="h-6 w-6" />
              </span>
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.22em] text-sun">Education</p>
              <h3 className="font-display text-xl font-bold">{EDUCATION.degree}</h3>
              <p className="mt-1 text-sm text-ivory/80">{EDUCATION.school}</p>
              <p className="mt-1 font-mono text-xs text-sun">{EDUCATION.period}</p>
              <p className="mt-4 border-t border-ivory/15 pt-4 text-sm text-ivory/80">{EDUCATION.extra}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {EDUCATION.courses.map((c) => (
                  <span key={c} className="rounded-lg border border-ivory/20 bg-ivory/10 px-2.5 py-1 text-[11px]">
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1, ease: EASE }} className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-deep">Documents</p>
              <DocCard title="Curriculum Vitae" sub="Detailed CV · PDF" view={PROFILE.cv.view} file={PROFILE.cv.file} />
              <DocCard title="Resume" sub="One-page resume · PDF" view={PROFILE.resume.view} file={PROFILE.resume.file} />
            </motion.div>
          </aside>
        </div>
      </div>
    </section>
  );
}
