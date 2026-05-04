import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Syne", "sans-serif"],
        mono: ["DM Mono", "monospace"],
        serif: ["Instrument Serif", "serif"],
      },
      colors: {
        bg: {
          DEFAULT: "#09090b",
          2: "#111113",
          3: "#18181b",
        },
        card: "#1c1c1f",
        accent: {
          DEFAULT: "#6ee7b7",
          2: "#34d399",
          dim: "rgba(110,231,183,0.12)",
          glow: "rgba(110,231,183,0.25)",
        },
        zinc: {
          950: "#09090b",
        },
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) scale(1)" },
          "50%": { transform: "translateY(-30px) scale(1.05)" },
        },
        fadeSlideUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pulse2: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(0.8)" },
        },
        scrollLine: {
          "0%": { left: "-100%" },
          "100%": { left: "100%" },
        },
        revealUp: {
          from: { opacity: "0", transform: "translateY(32px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite reverse",
        "fade-slide-up": "fadeSlideUp 0.6s ease both",
        "fade-slide-up-1": "fadeSlideUp 0.6s 0.1s ease both",
        "fade-slide-up-2": "fadeSlideUp 0.6s 0.2s ease both",
        "fade-slide-up-3": "fadeSlideUp 0.6s 0.3s ease both",
        "fade-slide-up-4": "fadeSlideUp 0.6s 0.4s ease both",
        "fade-slide-up-6": "fadeSlideUp 0.6s 0.6s ease both",
        pulse2: "pulse2 2s infinite",
        "scroll-line": "scrollLine 2s ease infinite",
      },
    },
  },
  plugins: [],
};
export default config;
