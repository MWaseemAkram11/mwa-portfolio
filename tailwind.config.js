/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#060911",
        elev: "#0c121d",
        elev2: "#101928",
        cyan: "#33d6e8",
        violet: "#8b6cf9",
        amber: "#f0b866",
        ink: "#e8ecf4",
        dim: "#8b96ad",
        line: "rgba(255,255,255,0.08)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      boxShadow: {
        glow: "0 0 40px -12px rgba(51,214,232,0.35)",
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(100deg, #33d6e8, #8b6cf9)",
      },
      keyframes: {
        blink: {
          "0%, 50%": { opacity: 1 },
          "50.01%, 100%": { opacity: 0 },
        },
      },
      animation: {
        blink: "blink 1s step-start infinite",
      },
    },
  },
  plugins: [],
};
