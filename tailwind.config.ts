import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Shared
        ink: "#141414",
        paper: "#F4EFE4",
        // Marketing world
        volt: "#2B3DFF", // electric blue
        sun: "#FFD34E", // warm sun yellow
        blush: "#FF8FC4", // restrained accent, use sparingly
        chalk: "#FBF8F1",
        // Theatre world
        velvet: "#4A0E17", // deep burgundy
        crimson: "#7A1422",
        curtain: "#A51C2E",
        cream: "#F1E4CB",
        gold: "#C9A45C",
        pit: "#170A0B", // almost black, warm
        sage: "#8C9478",
      },
      fontFamily: {
        display: ['"Anton"', "Impact", "sans-serif"],
        sans: ['"Space Grotesk"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        arabic: ['"Amiri"', "serif"],
      },
      fontSize: {
        mega: ["clamp(3.4rem, 13vw, 13rem)", { lineHeight: "0.92" }],
        giant: ["clamp(2.7rem, 8vw, 8rem)", { lineHeight: "0.95" }],
        huge: ["clamp(2.3rem, 5.6vw, 5.5rem)", { lineHeight: "0.98" }],
      },
      boxShadow: {
        brut: "5px 5px 0 0 #141414",
        "brut-sm": "3px 3px 0 0 #141414",
        "brut-gold": "5px 5px 0 0 #C9A45C",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        spin: { to: { transform: "rotate(360deg)" } },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "45%": { opacity: "0.92" },
          "50%": { opacity: "0.85" },
          "55%": { opacity: "0.95" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "spin-slow": "spin 22s linear infinite",
        flicker: "flicker 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
