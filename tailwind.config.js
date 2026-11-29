/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.tsx"], // config.ts holds no Tailwind classes
  theme: {
    extend: {
      colors: {
        navy: "#08090D",
        lift: "#111319",
        "blue-deep": "#0E2A8C",
        "blue-core": "#2154E6",
        "blue-light": "#5B8CFF",
        "surface-light": "#F4F6FB",
        ink: "#0E1A3D",
        "ink-muted": "#3A4566",
        "ink-muted-dark": "#B4BCCE",
        "gold-light": "#FFF1A8",
        gold: "#FFD23F",
        "gold-deep": "#FFB000",
        "gold-edge": "#E08A00",
        "on-gold": "#1A1205",
        success: "#22C55E",
        danger: "#EF4444",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Tamil"', "system-ui", "sans-serif"],
        tamil: ['"Noto Sans Tamil"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
