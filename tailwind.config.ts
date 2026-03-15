import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./types/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "bg-base": "#080C14",
        "bg-surface": "#0D1117",
        "bg-card": "#161B22",
        "border-strong": "#21262D",
        "accent-blue": "#2F81F7",
        "accent-green": "#56D364",
        "accent-red": "#F78166",
        "text-primary": "#E6EDF3",
        "text-secondary": "#8B949E",
        "text-muted": "#484F58",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))"
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "glass": "14px",
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem"
      },
      fontFamily: {
        syne: ["Syne", "Inter", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      boxShadow: {
        "glow-sm": "0 0 20px rgba(47,129,247,0.15)",
        "glow-md": "0 0 28px rgba(47,129,247,0.25)",
        "glow-lg": "0 0 40px rgba(47,129,247,0.35)"
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 rgba(47,129,247,0)", transform: "scale(1)" },
          "50%": { boxShadow: "0 0 22px rgba(47,129,247,0.45)", transform: "scale(1.02)" }
        },
        "gradient-shift": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" }
        },
        "slide-in-right": {
          "0%": { transform: "translateX(18px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" }
        },
        "check-bounce": {
          "0%": { transform: "scale(0.85)" },
          "50%": { transform: "scale(1.12)" },
          "100%": { transform: "scale(1)" }
        }
      },
      animation: {
        fadeInUp: "fadeInUp 0.45s ease forwards",
        shimmer: "shimmer 1.8s linear infinite",
        "pulse-glow": "pulse-glow 1.8s ease-in-out infinite",
        "gradient-shift": "gradient-shift 4s ease infinite",
        "slide-in-right": "slide-in-right 0.25s ease forwards",
        "check-bounce": "check-bounce 0.25s ease"
      },
      backdropBlur: {
        xs: "2px",
        xxl: "18px"
      }
    }
  },
  plugins: []
};

export default config;
