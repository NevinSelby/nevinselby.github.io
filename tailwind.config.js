/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm paper + ink neutrals, one blue accent.
        paper: { DEFAULT: "#FAF8F4", 2: "#F3F0E9", 3: "#EAE5DA" },
        ink: { DEFAULT: "#15171C", 2: "#3A3D44" },
        muted: "#5C6068",
        line: "rgba(21, 23, 28, 0.12)",
        primary: { DEFAULT: "#2457F5", ink: "#1A3FB8", soft: "#E8EEFE" },
        secondary: "#3A3D44",
        // Kept for pages that still reference them.
        success: "#1F8A4C",
        warning: "#B7791F",
        accent: "#2457F5",
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Geist', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: { label: "0.14em" },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
      keyframes: {
        blink: { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0" } },
        pulseDot: { "0%": { boxShadow: "0 0 0 0 rgba(31,138,76,0.45)" }, "100%": { boxShadow: "0 0 0 8px rgba(31,138,76,0)" } },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        "pulse-dot": "pulseDot 1.8s ease-out infinite",
      },
    },
  },
  plugins: [],
}
