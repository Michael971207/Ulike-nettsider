import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FFF9F7",
        surface: "#FFFFFF",
        blush: "#F8E7E4",
        beige: "#EED9D2",
        text: "#1F2937",
        muted: "#6B7280",
        rose: "#D97779",
        gold: "#C9A96A",
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 60px rgba(31, 41, 55, 0.08)",
        card: "0 12px 40px rgba(31, 41, 55, 0.08)",
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(circle at top left, rgba(217,119,121,.18), transparent 35%), radial-gradient(circle at top right, rgba(201,169,106,.18), transparent 30%)",
      },
    },
  },
  plugins: [],
};

export default config;
