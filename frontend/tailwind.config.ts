import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pg: "#1A3518",
        ds: "#1E2A1B",
        gold: "#C48C08",
        mist: "#F7F8F5",
        line: "#E5E7E0",
        ink: "#111827",
        slate: "#4B5563",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
