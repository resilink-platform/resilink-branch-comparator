import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Fraunces", "serif"],
        sans: ["var(--font-body)", "Hanken Grotesk", "sans-serif"],
      },
      colors: {
        bg: "var(--bg)",
        card: "var(--card)",
        panel: "var(--panel)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
        clay: "var(--clay)",
        "clay-hover": "var(--clay-hover)",
        "clay-ink": "var(--clay-ink)",
        sage: "var(--sage)",
        cream: "var(--cream)",
        "cream-soft": "var(--cream-soft)",
      },
    },
  },
  plugins: [],
};
export default config;
