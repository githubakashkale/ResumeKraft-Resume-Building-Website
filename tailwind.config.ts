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
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Brand blue — the primary accent across the entire app
        brand: {
          DEFAULT: "#2490FF",
          light: "#EAF4FF",
          hover: "#1A7FE8",
          dark: "#1565C0",
          50: "#EFF8FF",
          100: "#DBEEFE",
          200: "#BFE0FE",
          300: "#93CCFD",
          400: "#60AEFA",
          500: "#2490FF",
          600: "#1A7FE8",
          700: "#1565C0",
          800: "#1854A0",
          900: "#194880",
          950: "#142D4E",
        },
        // Landing page colors (kept for backward compat)
        landing: {
          blue: "#2490FF",
          "blue-light": "#EAF4FF",
          "blue-hover": "#1A7FE8",
          dark: "#1D2433",
          gray: "#6B7280",
          "gray-light": "#9CA3AF",
          bg: "#F5F7FB",
          white: "#FFFFFF",
          border: "#E5E7EB",
          "border-light": "#F3F4F6",
        },
        // Re-map primary to blue (was purple)
        primary: {
          50: "#EFF8FF",
          100: "#DBEEFE",
          200: "#BFE0FE",
          300: "#93CCFD",
          400: "#60AEFA",
          500: "#2490FF",
          600: "#1A7FE8",
          700: "#1565C0",
          800: "#1854A0",
          900: "#194880",
          950: "#142D4E",
        },
        // Re-map accent to a deeper blue instead of rose/pink
        accent: {
          50: "#EFF8FF",
          100: "#DBEEFE",
          200: "#BFE0FE",
          300: "#93CCFD",
          400: "#60AEFA",
          500: "#2490FF",
          600: "#1A7FE8",
          700: "#1565C0",
          800: "#1854A0",
          900: "#194880",
        },
        // Surface — light-mode grays
        surface: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#f1f5f9",
          900: "#f8fafc",
          950: "#ffffff",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Outfit", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "slide-in-right": "slideInRight 0.4s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
        "pulse-soft": "pulseSoft 2s infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
        "float": "float 6s ease-in-out infinite",
        "float-slow": "floatSlow 8s ease-in-out infinite",
        "float-delayed": "floatDelayed 7s ease-in-out infinite",
        "float-gentle": "floatGentle 5s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "spin-slow": "spin 8s linear infinite",
        "blob": "blob 7s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        floatDelayed: {
          "0%": { transform: "translateY(0px)" },
          "33%": { transform: "translateY(-8px)" },
          "66%": { transform: "translateY(4px)" },
          "100%": { transform: "translateY(0px)" },
        },
        floatGentle: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-6px) rotate(1deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
      },
      backgroundSize: {
        "300%": "300%",
      },
    },
  },
  plugins: [],
};
export default config;
