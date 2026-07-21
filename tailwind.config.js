/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        coal: "#150E0C",
        "coal-2": "#231916",
        "coal-3": "#2E211D",
        ember: "#C81F1F",
        "ember-dark": "#8C1414",
        "ember-bright": "#FF5A36",
        brass: "#D8A64E",
        bone: "#F4E9DA",
        smoke: "#9C897E",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      keyframes: {
        ember: {
          "0%": { transform: "translateY(0) translateX(0) scale(1)", opacity: "0" },
          "10%": { opacity: "0.9" },
          "100%": { transform: "translateY(-160px) translateX(var(--drift, 10px)) scale(0.3)", opacity: "0" },
        },
        flicker: {
          "0%, 100%": { opacity: "1", filter: "brightness(1)" },
          "45%": { opacity: "0.88", filter: "brightness(1.15)" },
          "55%": { opacity: "0.95", filter: "brightness(0.92)" },
        },
        smolder: {
          "0%, 100%": { textShadow: "0 0 18px rgba(255,90,54,0.55), 0 0 40px rgba(200,31,31,0.25)" },
          "50%": { textShadow: "0 0 28px rgba(255,90,54,0.8), 0 0 60px rgba(200,31,31,0.4)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        ember: "ember 3.2s ease-in infinite",
        flicker: "flicker 2.8s ease-in-out infinite",
        smolder: "smolder 3.4s ease-in-out infinite",
        "spin-slow": "spin-slow 6s linear infinite",
        rise: "rise 0.7s ease-out both",
      },
    },
  },
  plugins: [],
};
