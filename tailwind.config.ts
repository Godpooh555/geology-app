import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        limestone: { 50: "#FAF8F3", 100: "#F1EDE3", 200: "#E2DCCB", 300: "#C9C1A9" },
        terracotta: { 400: "#CF7A57", 500: "#B5502F", 600: "#963E22" },
        mineral: { 300: "#6FC3BD", 500: "#1F8A8A", 700: "#14615F" },
        slate: { 850: "#1A2230", 950: "#0E141E" },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
