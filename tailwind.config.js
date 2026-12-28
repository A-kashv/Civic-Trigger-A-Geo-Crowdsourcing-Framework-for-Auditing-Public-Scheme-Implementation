/** @type {import('tailwindcss').Config} */
export default {
  // ✅ Enable class-based dark mode (works with the toggle)
  darkMode: "class",

  // ✅ Scan all relevant files for Tailwind classes
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: {
          light: "#00b4d8",
          DEFAULT: "#0077b6",
          dark: "#023e8a",
        },
        graydark: "#1e1e2f",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
    },
  },

  plugins: [],
};
