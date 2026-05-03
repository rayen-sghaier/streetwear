import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bone: "#f5f0e8",
        ink: "#050505",
        asphalt: "#141414",
        concrete: "#242424",
        steel: "#777777",
        acid: "#d7ff2f",
        ember: "#ff2f2f",
        volt: "#39ff88"
      },
      fontFamily: {
        display: ["Impact", "Arial Black", "system-ui", "sans-serif"],
        sans: ["Inter", "Arial", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        grid:
          "linear-gradient(rgba(245,240,232,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,232,0.055) 1px, transparent 1px)"
      },
      boxShadow: {
        hard: "10px 10px 0 rgba(215,255,47,0.16)",
        redhard: "10px 10px 0 rgba(255,47,47,0.18)"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        marquee: "marquee 18s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
