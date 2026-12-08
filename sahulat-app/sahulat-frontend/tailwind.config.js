/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Violet: main rang (buttons, links, active menu)
        brand: { DEFAULT: "#4C2FC4", deep: "#3B22A8", soft: "#EEE9FF" },
        gold: { DEFAULT: "#F59E0B", soft: "#FEF3C7" },
        ink: "#0F172A",
        paper: "#F8F7FF",
        // Purani pages mein "emerald" use hua hai, ab wo violet shades hain
        emerald: {
          50: "#F3F0FF", 100: "#E6E0FC", 200: "#CFC4F8", 300: "#A996F2",
          400: "#8268EA", 500: "#6247DA", 600: "#4C2FC4", 700: "#3B22A8",
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 30px -14px rgba(59,34,168,0.18)",
        lift: "0 20px 40px -18px rgba(59,34,168,0.35)",
        glow: "0 10px 24px -10px rgba(76,47,196,0.55)",
        gold: "0 10px 24px -10px rgba(245,158,11,0.6)",
      },
    },
  },
  plugins: [],
};