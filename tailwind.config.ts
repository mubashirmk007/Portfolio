import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#000000",
        night: "#07050d",
        violet: { DEFAULT: "#8b7cff", deep: "#6d4aff", soft: "#b9b0ff" },
        fog: "#a1a1b0",
      },
      fontFamily: {
        display: ['"Syne Variable"', "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
