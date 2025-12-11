/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        skySun: "#87CEEB",
        goldenSun: "#fbc531",
        wheatGlow: "#f5deb3",
        dhotiWhite: "#f4f4f4",
        skinWheat: "#c1905f"
      },
      boxShadow: {
        aurora: "0 0 60px rgba(251, 197, 49, 0.35)"
      }
    }
  },
  plugins: []
};
