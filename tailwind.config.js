/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        space: {
          950: "#050505",
          900: "#0a0a12",
          800: "#101019",
          700: "#15161f",
        },
        neon: {
          cyan: "#00f3ff",
          purple: "#bc13fe",
          amber: "#ffd23f",
          green: "#39ff8b",
          red: "#ff4d6d",
        },
      },
      fontFamily: {
        display: ['"Orbitron"', '"Exo 2"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        neon: "0 0 24px rgba(0, 243, 255, 0.25)",
        "neon-purple": "0 0 24px rgba(188, 19, 254, 0.25)",
        "neon-strong": "0 0 40px rgba(0, 243, 255, 0.45)",
      },
      backgroundImage: {
        "neon-gradient": "linear-gradient(135deg, #00f3ff 0%, #bc13fe 100%)",
        "cyan-gradient": "linear-gradient(135deg, #00f3ff 0%, #0080ff 100%)",
        "purple-gradient": "linear-gradient(135deg, #bc13fe 0%, #6a11cb 100%)",
      },
      animation: {
        "pulse-glow": "pulse-glow 2.4s ease-in-out infinite",
        "float-slow": "float-slow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
