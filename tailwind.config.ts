import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./lib/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: [
          "var(--f-sans)",
          "IBM Plex Sans Arabic",
          "Noto Sans Arabic",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "var(--f-display)",
          "Readex Pro",
          "IBM Plex Sans Arabic",
          "system-ui",
          "sans-serif",
        ],
        mono: ["var(--f-mono)", "IBM Plex Mono", "ui-monospace", "monospace"],
        latin: [
          "var(--f-sans)",
          "IBM Plex Sans Arabic",
          "system-ui",
          "sans-serif",
        ],
        arabic: [
          "var(--f-sans)",
          "IBM Plex Sans Arabic",
          "Noto Sans Arabic",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        border: "var(--line)",
        input: "var(--line-strong)",
        ring: "var(--focus-ring)",
        background: "var(--surface-100)",
        foreground: "var(--ink)",
        primary: {
          DEFAULT: "#0e6b6b",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#0a5252",
          foreground: "#ffffff",
        },
        destructive: {
          DEFAULT: "#b42318",
          foreground: "#ffffff",
        },
        muted: {
          DEFAULT: "var(--surface-300)",
          foreground: "var(--ink-muted)",
        },
        accent: {
          DEFAULT: "#e3a21a",
          foreground: "#1a1405",
        },
        popover: {
          DEFAULT: "var(--surface-200)",
          foreground: "var(--ink)",
        },
        card: {
          DEFAULT: "var(--surface-200)",
          foreground: "var(--ink)",
        },
      },
      keyframes: {
        "fade-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "fade-down": {
          "0%": {
            opacity: "0",
            transform: "translateY(-10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out",
        "fade-down": "fade-down 0.5s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
