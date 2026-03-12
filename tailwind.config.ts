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
        cs2: {
          orange: "#F0A500",
          dark: "#0F1923",
          card: "#1A2535",
          border: "#2A3A50",
        },
      },
    },
  },
  plugins: [],
};
export default config;
