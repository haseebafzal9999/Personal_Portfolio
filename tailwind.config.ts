import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FFFCF5",
        cream: "#F8F2E4",
        paper: "#FFFFFF",
        ink: "#151822",
        mute: "#5E6475",
        gold: { DEFAULT: "#C8921F", deep: "#8F6410", soft: "#F3E3B3" },
        sun: "#F2B33D",
        navy: "#14204A",
        azure: "#3B63E8",
        emerald: "#12A150",
        rose: "#D9467A",
        amber: "#F59E0B",
      },
      fontFamily: {
        sans: ["'Inter Variable'", "system-ui", "sans-serif"],
        display: ["'Space Grotesk Variable'", "'Inter Variable'", "system-ui", "sans-serif"],
        serif: ["'Fraunces Variable'", "Georgia", "serif"],
        mono: ["'JetBrains Mono Variable'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        blink: {
          "0%,49%": { opacity: "1" },
          "50%,100%": { opacity: "0" },
        },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        wave: {
          "0%,60%,100%": { transform: "rotate(0deg)" },
          "10%,30%": { transform: "rotate(16deg)" },
          "20%": { transform: "rotate(-8deg)" },
          "40%": { transform: "rotate(-4deg)" },
          "50%": { transform: "rotate(10deg)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        blink: "blink 1s steps(1) infinite",
        "spin-slow": "spin-slow 24s linear infinite",
        wave: "wave 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
