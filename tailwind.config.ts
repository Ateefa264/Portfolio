import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        linen: {
          50: "#FAF7F2",
          100: "#F4EFE8",
          200: "#EFE8DF",
          300: "#E4D9CB",
          400: "#D6C8B8",
        },
        espresso: {
          950: "#17120F",
          900: "#221B17",
          800: "#3B2E26",
          700: "#5A483C",
          600: "#736357",
        },
        terracotta: {
          500: "#B36847",
          600: "#9E5536",
          700: "#854429",
        },
      },
    },
  },
  plugins: [],
};

export default config;
