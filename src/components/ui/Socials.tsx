import { Mail, Phone } from "lucide-react";
import { PROFILE } from "@/lib/profile";
import { cn } from "@/lib/cn";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./BrandIcons";

const ITEMS = [
  { label: "LinkedIn", href: PROFILE.linkedin, Icon: LinkedinIcon, external: true },
  { label: "GitHub", href: PROFILE.github, Icon: GithubIcon, external: true },
  { label: "Email", href: `mailto:${PROFILE.email}`, Icon: Mail, external: false },
  { label: "WhatsApp", href: PROFILE.whatsapp, Icon: WhatsappIcon, external: true },
  { label: "Call", href: PROFILE.phoneHref, Icon: Phone, external: false },
];

export default function Socials({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {ITEMS.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={cn(
              "group flex items-center justify-center rounded-full border border-ink/10 bg-white/80 text-navy shadow-[0_8px_20px_-12px_rgba(20,32,74,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-navy hover:text-sun",
              size === "md" ? "h-11 w-11" : "h-9 w-9"
            )}
          >
            <Icon className={size === "md" ? "h-[18px] w-[18px]" : "h-4 w-4"} />
          </a>
        </li>
      ))}
    </ul>
  );
}
