"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { NAV_LINKS } from "@/lib/content";
import { PROFILE } from "@/lib/profile";
import { SITE_TAGLINE } from "@/lib/site";
import { useConsultation } from "./ConsultationProvider";
import LogoMark from "./ui/Logo";
import Socials from "./ui/Socials";

export default function Footer() {
  const { open } = useConsultation();
  return (
    <footer className="relative overflow-hidden border-t border-ink/10 bg-cream pt-20">
      <div className="hairline absolute left-0 top-0 w-full" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-sun/30 blur-[140px]" />

      <div className="container relative mx-auto px-6 md:px-12">
        <div className="mb-16 flex flex-col justify-between gap-12 md:flex-row">
          <div className="max-w-sm">
            <Link href="#home" className="mb-4 flex w-fit items-center gap-3">
              <LogoMark className="h-11 w-11 text-base" />
              <span className="font-display text-2xl font-bold">{PROFILE.name}</span>
            </Link>
            <p className="mb-6 text-sm leading-relaxed text-mute">{SITE_TAGLINE}</p>
            <Socials size="sm" className="mb-6" />
            <button onClick={open} className="rounded-full bg-navy px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-gold hover:text-ink">
              Hire me / Book a call
            </button>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-gold-deep">Navigate</p>
              <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm text-mute">
                {NAV_LINKS.map((l) => (
                  <li key={l.name}>
                    <Link href={l.href} className="transition-colors hover:text-ink">
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-gold-deep">Documents</p>
              <ul className="space-y-3 text-sm text-mute">
                <li>
                  <a href={PROFILE.cv.view} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
                    Curriculum Vitae
                  </a>
                </li>
                <li>
                  <a href={PROFILE.resume.view} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
                    Resume
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="select-none text-center font-display text-[16vw] font-bold leading-[0.8] tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(143,100,16,0.22)] md:text-[12vw]">
          Haseeb Afzal
        </div>

        <div className="relative z-10 flex flex-col items-center justify-between gap-4 border-t border-ink/10 py-7 text-xs text-mute md:flex-row">
          <p>© 2026 {PROFILE.name}. All rights reserved.</p>
          <p className="flex items-center gap-2 font-mono">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
            </span>
            Open to internships &amp; projects
          </p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 transition-colors hover:border-gold hover:bg-gold/10 hover:text-gold-deep">
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
