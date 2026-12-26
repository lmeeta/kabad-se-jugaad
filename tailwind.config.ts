import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--color-bg) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        footer: "rgb(var(--color-footer) / <alpha-value>)",
        tan: "rgb(var(--color-sand) / <alpha-value>)",
        sand: "rgb(var(--color-sand) / <alpha-value>)",
        "sand-shadow": "rgb(var(--color-sand-shadow) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        card: "rgb(var(--color-card) / <alpha-value>)",
        road: "rgb(var(--color-road) / <alpha-value>)",
        gold: "rgb(var(--color-gold) / <alpha-value>)",
        pink: "rgb(var(--color-pink) / <alpha-value>)",
        coral: "rgb(var(--color-coral) / <alpha-value>)",
        blush: "rgb(var(--color-blush) / <alpha-value>)",
        grass: "rgb(var(--color-grass) / <alpha-value>)",
        dusk: "rgb(var(--color-dusk) / <alpha-value>)",
        stone: "rgb(var(--color-stone) / <alpha-value>)",
        teal: "rgb(var(--color-teal) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
        success: "rgb(var(--color-success) / <alpha-value>)",
        warning: "rgb(var(--color-warning) / <alpha-value>)",
        danger: "rgb(var(--color-danger) / <alpha-value>)",
      },
      fontFamily: {
        display: ["'Baloo 2 Variable'", "system-ui", "sans-serif"],
        sans: ["'Hind'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgb(var(--color-ink) / 0.06), 0 8px 24px -6px rgb(var(--color-ink) / 0.08)",
        elevated: "0 16px 40px -12px rgb(var(--color-ink) / 0.18)",
        truck: "0 4px 0 0 rgb(var(--color-ink) / 0.9)",
      },
    },
  },
  plugins: [],
};

export default config;
