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
        background: "var(--background)",
        foreground: "var(--foreground)",
        mlbb: {
          navy: {
            DEFAULT: "#0A0E1A",
            light: "#161B2E",
            dark: "#05070D",
            accent: "#1A233A",
          },
          gold: {
            DEFAULT: "#F0C040",
            light: "#FFDF7A",
            dark: "#C69A24",
          },
          purple: {
            DEFAULT: "#1A1030",
            light: "#2C1B4D",
            dark: "#0E081B",
          },
        },
      },
      fontFamily: {
        heading: ["var(--font-rajdhani)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
