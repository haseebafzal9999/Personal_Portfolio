"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import { SOLUTIONS, TOOLS } from "@/lib/content";
import { EXPERIENCE, FOCUS, PROFILE, SKILLS } from "@/lib/profile";
import { PROJECTS } from "@/lib/projects";
import { scrollToId } from "@/lib/hooks";
import { useConsultation } from "./ConsultationProvider";

type Action =
  | { type: "scroll"; id: string; label: string }
  | { type: "consult"; label: string }
  | { type: "link"; href: string; label: string };

interface Msg {
  id: number;
  from: "bot" | "user";
  text: string;
  actions?: Action[];
}

const QUICK = ["Who is Haseeb?", "What does he build?", "Skills & stack", "Show projects", "Experience", "Download CV", "Hire Haseeb"];

function answer(q: string): { text: string; actions?: Action[] } {
  switch (q) {
    case "Who is Haseeb?":
      return {
        text: `${PROFILE.name} is a ${PROFILE.title} based in ${PROFILE.location}, with 1.5+ years of hands-on experience in .NET, FastAPI, React, Angular and AI. Currently open to internships in backend, full stack and AI engineering.`,
        actions: [{ type: "scroll", id: "about", label: "Read about him" }],
      };
    case "What does he build?":
      return {
        text: "Focus areas: " + FOCUS.map((f) => f.title).join(" · ") + ". Services: " + SOLUTIONS.map((s) => s.title).join(", ") + ".",
        actions: [{ type: "scroll", id: "services", label: "See services" }],
      };
    case "Skills & stack":
      return {
        text: "Core stack: " + SKILLS[1].items.slice(0, 6).join(", ") + "; AI: " + SKILLS[2].items.slice(0, 7).join(", ") + ". Plus " + TOOLS.length + " tools in the 3D ring.",
        actions: [
          { type: "scroll", id: "skills", label: "Open skills" },
          { type: "scroll", id: "tools", label: "See the tool ring" },
        ],
      };
    case "Show projects":
      return {
        text: `${PROJECTS.length} projects with demo videos — including ${PROJECTS.slice(0, 3).map((p) => p.title).join(", ")}.`,
        actions: [{ type: "scroll", id: "work", label: "Open projects" }],
      };
    case "Experience":
      return {
        text: EXPERIENCE.map((j) => `${j.role} at ${j.company} (${j.period})`).join(" · "),
        actions: [{ type: "scroll", id: "experience", label: "View journey" }],
      };
    case "Download CV":
      return {
        text: "Here are both documents — the detailed CV and the one-page resume.",
        actions: [
          { type: "link", href: PROFILE.cv.file, label: "Download CV" },
          { type: "link", href: PROFILE.resume.file, label: "Download Resume" },
        ],
      };
    case "Hire Haseeb":
      return {
        text: "Great! Book a free 30-minute call and he will confirm within 24 hours — or reach out directly on WhatsApp.",
        actions: [
          { type: "consult", label: "Book a call" },
          { type: "link", href: PROFILE.whatsapp, label: "WhatsApp" },
        ],
      };
    default:
      return {
        text: "I can answer a few common questions — pick one below, or book a call and Haseeb will reply personally.",
        actions: [{ type: "consult", label: "Book a call" }],
      };
  }
}

export default function HaseebBot() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, from: "bot", text: "Hi 👋 I'm Haseeb's assistant. Ask me about his skills, projects or experience." }]);
  const idRef = useRef(1);
  const endRef = useRef<HTMLDivElement>(null);
  const consult = useConsultation();

  useEffect(() => {
    const t = setTimeout(() => setNudge(true), 9000);
    const h = setTimeout(() => setNudge(false), 17000);
    return () => {
      clearTimeout(t);
      clearTimeout(h);
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, typing, open]);

  const ask = (q: string) => {
    if (!q.trim() || typing) return;
    const uid = idRef.current++;
    setMsgs((m) => [...m, { id: uid, from: "user", text: q }]);
    setTyping(true);
    const a = answer(q);
    setTimeout(() => {
      setMsgs((m) => [...m, { id: idRef.current++, from: "bot", ...a }]);
      setTyping(false);
    }, 700);
  };

  const run = (a: Action) => {
    if (a.type === "link") {
      window.open(a.href, "_blank", "noopener,noreferrer");
      return;
    }
    setOpen(false);
    if (a.type === "scroll") scrollToId(a.id);
    else consult.open();
  };

  return (
    <div className="fixed bottom-5 right-5 z-[55] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.92, rotateX: 12 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 900, transformOrigin: "bottom right" }}
            className="glass-strong flex h-[490px] max-h-[calc(100dvh-110px)] w-[calc(100vw-40px)] max-w-[370px] flex-col overflow-hidden rounded-3xl"
            role="dialog"
            aria-label="Assistant"
          >
            <div className="flex items-center justify-between bg-navy px-4 py-3.5 text-ivory">
              <div className="flex items-center gap-3">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-sun text-navy">
                  <Bot className="h-5 w-5" />
                  <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-navy bg-emerald" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold">Ask about Haseeb</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-sun">online</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close assistant" className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-ivory/10">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {msgs.map((m) => (
                <motion.div key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={m.from === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div className={m.from === "user" ? "max-w-[85%] rounded-2xl rounded-br-md bg-navy px-4 py-2.5 text-sm text-ivory" : "max-w-[92%] rounded-2xl rounded-bl-md border border-ink/10 bg-white px-4 py-2.5 text-sm text-ink/90"}>
                    <p className="leading-relaxed">{m.text}</p>
                    {m.actions && (
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {m.actions.map((a) => (
                          <button key={a.label} onClick={() => run(a)} className="rounded-lg border border-gold/60 bg-gold/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-gold-deep transition-colors hover:bg-gold hover:text-ink">
                            {a.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl rounded-bl-md border border-ink/10 bg-white px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.span key={i} animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} className="h-1.5 w-1.5 rounded-full bg-gold" />
                    ))}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="border-t border-ink/10 bg-ivory/60 p-3">
              <div className="scrollbar-none mb-3 flex gap-2 overflow-x-auto">
                {QUICK.map((q) => (
                  <button key={q} onClick={() => ask(q)} disabled={typing} className="shrink-0 rounded-full border border-ink/10 bg-white px-3 py-1.5 text-[11px] text-mute transition-colors hover:border-gold hover:text-gold-deep disabled:opacity-50">
                    {q}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  ask(input);
                  setInput("");
                }}
                className="flex items-center gap-2"
              >
                <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask something..." aria-label="Message the assistant" className="flex-1 rounded-xl border border-ink/10 bg-white px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-mute/60 focus:border-gold" />
                <button type="submit" aria-label="Send" disabled={typing} className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-sun disabled:opacity-60">
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        <AnimatePresence>
          {nudge && !open && (
            <motion.div initial={{ opacity: 0, x: 10, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 10 }} className="glass-strong absolute bottom-2 right-16 hidden whitespace-nowrap rounded-xl px-4 py-2.5 text-xs sm:block">
              Questions? <b className="text-gold-deep">Ask me about Haseeb</b> ✨
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => {
            setOpen((o) => !o);
            setNudge(false);
          }}
          aria-label={open ? "Close assistant" : "Open assistant"}
          className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-sun shadow-[0_14px_40px_-10px_rgba(20,32,74,0.7)] transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
        >
          {!open && <span className="absolute inset-0 animate-ping rounded-2xl bg-gold/30" />}
          <span className="relative">{open ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}</span>
        </button>
      </div>
    </div>
  );
}
