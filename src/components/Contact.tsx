"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, FileText, Mail, MapPin, MessageSquareText, Phone, Rocket, Send } from "lucide-react";
import { PROFILE } from "@/lib/profile";
import { SHOW_TESTIMONIALS } from "@/lib/site";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/animations";
import ContactForm from "./forms/ContactForm";
import ConsultationForm from "./forms/ConsultationForm";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./ui/BrandIcons";

const NEXT = [
  { icon: Send, title: "You send a request", text: "Share your idea or pick a time that suits you." },
  { icon: Clock, title: "I reply within 24 hours", text: "I confirm personally and ask any follow-up questions." },
  { icon: Rocket, title: "Free 30-minute call", text: "We map the bottleneck and outline a practical plan." },
];

const DIRECT = [
  { icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: Phone, label: "Phone", value: PROFILE.phone, href: PROFILE.phoneHref },
  { icon: WhatsappIcon, label: "WhatsApp", value: "Chat with me", href: PROFILE.whatsapp },
  { icon: LinkedinIcon, label: "LinkedIn", value: "in/haseebafzal1", href: PROFILE.linkedin },
  { icon: GithubIcon, label: "GitHub", value: "haseebafzal9999", href: PROFILE.github },
  { icon: MapPin, label: "Location", value: PROFILE.location, href: "" },
];

export default function Contact() {
  const [tab, setTab] = useState<"consult" | "message">("consult");

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-36">
      <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-sun/25 blur-[140px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[520px] w-[520px] rounded-full bg-navy/10 blur-[140px]" />

      <div className="container relative mx-auto grid gap-14 px-6 md:px-12 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-navy">
            <span className="text-gold-deep">{SHOW_TESTIMONIALS ? "12" : "11"}</span>
            <span className="h-px w-10 bg-gradient-to-r from-gold to-sun" />
            Contact Me
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }} className="mb-7 text-4xl font-bold leading-[1.05] md:text-5xl lg:text-6xl">
            READY TO AUTOMATE <br />
            <span className="grad-text">AND SCALE?</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1, ease: EASE }} className="mb-9 max-w-md text-lg leading-relaxed text-mute">
            Let&apos;s discuss your project. Whether you need a custom web application, Twilio integration, AI agents, or a complete automation system, let&apos;s build something practical and scalable.
          </motion.p>

          <ol className="mb-10 space-y-4">
            {NEXT.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.li key={s.title} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: EASE }} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ink/10 bg-white text-gold-deep shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold">
                      <span className="mr-2 font-mono text-xs text-gold-deep">0{i + 1}</span>
                      {s.title}
                    </p>
                    <p className="text-sm text-mute">{s.text}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>

          <motion.ul initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2, ease: EASE }} className="grid gap-3 sm:grid-cols-2">
            {DIRECT.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-sun">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-mute">{label}</span>
                    <span className="block truncate text-sm font-medium text-ink">{value}</span>
                  </span>
                </>
              );
              const cls = "flex items-center gap-3 rounded-2xl border border-ink/10 bg-white/80 p-3 transition-all duration-300";
              return (
                <li key={label} className={label === "Email" ? "sm:col-span-2" : undefined}>
                  {href ? (
                    <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={cn(cls, "hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_14px_30px_-18px_rgba(200,146,31,0.7)]")}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </motion.ul>

          <div className="mt-4 flex flex-wrap gap-3">
            <a href={PROFILE.cv.view} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gold/60 bg-gold/10 px-4 py-2.5 text-xs font-semibold tracking-[0.08em] text-ink transition-colors hover:bg-gold/25">
              <FileText className="h-4 w-4 text-gold-deep" /> VIEW CV
            </a>
            <a href={PROFILE.resume.view} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gold/60 bg-gold/10 px-4 py-2.5 text-xs font-semibold tracking-[0.08em] text-ink transition-colors hover:bg-gold/25">
              <FileText className="h-4 w-4 text-gold-deep" /> VIEW RESUME
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: EASE }}
          style={{ transformPerspective: 1400 }}
          className="neon-border glass-strong relative rounded-3xl p-6 md:p-9 lg:col-span-3"
        >
          <div role="tablist" aria-label="Contact options" className="mb-8 grid grid-cols-2 gap-1 rounded-2xl border border-ink/10 bg-ink/[0.03] p-1">
            {(
              [
                ["consult", "Free 30-Min Call"],
                ["message", "Send a Message"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={cn("relative rounded-xl px-3 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors", tab === key ? "text-ivory" : "text-mute hover:text-ink")}
              >
                {tab === key && <motion.span layoutId="contact-tab" className="absolute inset-0 rounded-xl bg-navy shadow-[0_8px_26px_-10px_rgba(20,32,74,0.7)]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative flex items-center justify-center gap-2">
                  {key === "message" && <MessageSquareText className="h-3.5 w-3.5" />}
                  {label}
                </span>
              </button>
            ))}
          </div>

          {tab === "consult" ? <ConsultationForm /> : <ContactForm />}
        </motion.div>
      </div>
    </section>
  );
}
