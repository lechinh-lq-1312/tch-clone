import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange:       "#CB5430",
          "orange-mid": "#ED7542",
          "orange-soft":"#FEF5E7",
          cream:        "#FFF8E6",
          "cream-dark": "#FFF1D6",
          purple:       "#2C1F50",
          "purple-mid": "#3D2D6B",
          gray:         "#F2F2F7",
          border:       "#D1D0D9",
          text:         "#262626",
          muted:        "#8E8E93",
          green:        "#34C759",
          "green-soft": "#E8F5E9",
          badge:        "#CB5430",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
      },
      fontSize: {
        "2xs": ["10px", "14px"],
        xs:    ["12px", "16px"],
        sm:    ["13px", "18px"],
        base:  ["14px", "20px"],
        md:    ["15px", "22px"],
        lg:    ["16px", "24px"],
        xl:    ["18px", "26px"],
        "2xl": ["20px", "28px"],
        "3xl": ["24px", "32px"],
        "4xl": ["28px", "36px"],
        "5xl": ["32px", "40px"],
      },
      borderRadius: {
        sm:   "6px",
        md:   "10px",
        lg:   "14px",
        xl:   "18px",
        "2xl":"22px",
        full: "9999px",
      },
      boxShadow: {
        card:   "0 2px 12px rgba(0,0,0,0.08)",
        "card-hover": "0 6px 20px rgba(0,0,0,0.13)",
        header: "0 1px 0 rgba(0,0,0,0.08)",
        bottom: "0 -1px 0 rgba(0,0,0,0.08)",
        badge:  "0 2px 8px rgba(203,84,48,0.35)",
      },
      maxWidth: {
        mobile: "480px",
      },
      animation: {
        "shimmer":       "shimmer 1.6s infinite linear",
        "slide-up":      "slideUp 0.3s ease-out",
        "fade-in":       "fadeIn 0.25s ease-out",
        "bounce-soft":   "bounceSoft 0.4s ease-out",
        "countdown":     "countdown 1s steps(1) infinite",
      },
      keyframes: {
        shimmer: {
          "0%":   { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        slideUp: {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        bounceSoft: {
          "0%,100%": { transform: "scale(1)" },
          "50%":     { transform: "scale(1.06)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
