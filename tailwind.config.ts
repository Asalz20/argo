import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#0F1113",
        slateDeep: "#1E2A32",
        stone: "#8C8F93",
        limestone: "#F4F3EF",
        bronze: "#8A6A3E",
      },
      fontFamily: {
        display: ["var(--font-display)", "'Cormorant Garamond'", "serif"],
        body: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
