import { cn } from "@/lib/cn";

/** "HA" monogram for Haseeb Afzal — navy tile with a gold ring. */
export default function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy font-display text-[15px] font-bold tracking-tight text-sun shadow-[0_8px_20px_-8px_rgba(20,32,74,0.6)] ring-1 ring-gold/60",
        className
      )}
    >
      HA
      <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald ring-2 ring-ivory" />
    </span>
  );
}
