import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#D4AF37",
          soft: "#E6C76E",
        },
        cream: "#F5F1E8",
        maroon: "#6A1E1E",
        dark: "#2B2B2B",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)"],
        poppins: ["var(--font-poppins)"],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to bottom, #F5F1E8, #EAE4D3)',
      }
    },
  },
  plugins: [],
};
export default config;
