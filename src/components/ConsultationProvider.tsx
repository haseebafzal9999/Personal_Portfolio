"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useScrollLock } from "@/lib/hooks";
import ConsultationForm from "./forms/ConsultationForm";

interface Ctx {
  open: () => void;
  close: () => void;
}

const ConsultationContext = createContext<Ctx>({ open: () => {}, close: () => {} });
export const useConsultation = () => useContext(ConsultationContext);

export default function ConsultationProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open, close }), [open, close]);

  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.activeElement;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      document.removeEventListener("keydown", onKey);
      if (prev instanceof HTMLElement) prev.focus();
    };
  }, [isOpen]);

  return (
    <ConsultationContext.Provider value={value}>
      {children}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                ref={overlayRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto bg-ink/60 p-4 backdrop-blur-md sm:items-center"
                onClick={(e) => e.target === overlayRef.current && setOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label="Book a free consultation"
              >
                <motion.div
                  initial={{ opacity: 0, y: 40, rotateX: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 30, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformPerspective: 1200 }}
                  className="glass-strong relative my-6 w-full max-w-2xl rounded-3xl p-6 shadow-[0_40px_120px_-20px_rgba(20,32,74,0.28)] md:p-9"
                >
                  <button
                    ref={closeRef}
                    onClick={() => setOpen(false)}
                    aria-label="Close"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-ink/5 text-mute transition-colors hover:bg-navy hover:text-ivory"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.28em] text-navy">Let's talk</p>
                  <h3 className="mb-1 font-display text-3xl font-bold">
                    Book a <span className="grad-text">free 30-minute call</span>
                  </h3>
                  <p className="mb-7 text-sm text-mute">Pick a day and time — we&apos;ll confirm by email within 24 hours.</p>
                  <ConsultationForm onDone={() => setOpen(false)} />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </ConsultationContext.Provider>
  );
}
