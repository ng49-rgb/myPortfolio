import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          50: "#FBFBF9",
          100: "#F8F7F4", // Exact warm off-white canvas from reference image
          200: "#F3F0E6",
          300: "#E6E2D5",
        },
        base: {
          950: "#090d16",
          900: "#0f172a",
          800: "#1e293b",
          700: "#334155",
          600: "#475569",
          500: "#64748b",
        },
        ink: {
          100: "#f8fafc",
          300: "#cbd5e1",
          500: "#64748b",
        },
        signal: {
          vector: "#6366f1",
          keyword: "#38bdf8",
          fusion: "#a855f7",
          live: "#10b981",
          warn: "#f43f5e",
        },
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem", letterSpacing: "0.03em" }],
      },
      backgroundImage: {
        "ambient-glow":
          "radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.08) 0%, transparent 60%), radial-gradient(circle at 100% 100%, rgba(56, 189, 248, 0.05) 0%, transparent 50%)",
        "warm-glow":
          "radial-gradient(circle at 20% 20%, rgba(245, 158, 11, 0.06) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(99, 102, 241, 0.05) 0%, transparent 50%)",
      },
      boxShadow: {
        minimal: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        glass: "0 4px 20px -2px rgba(0, 0, 0, 0.3), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
        glow: "0 0 20px -5px rgba(99, 102, 241, 0.3)",
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "14px",
        xl: "18px",
        "2xl": "24px",
      },
    },
  },
  plugins: [],
};

export default config;
