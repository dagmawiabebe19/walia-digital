import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#080808",
        surface: "#111111",
        border: "#1E1E1E",
        green: "#00E87A",
        gold: "#C9A84C",
        white: "#F5F5F5",
        muted: "#888888",
      },
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        epilogue: ["var(--font-epilogue)", "sans-serif"],
      },
      animation: {
        ticker: "ticker 30s linear infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0, 232, 122, 0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(0, 232, 122, 0.7)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
