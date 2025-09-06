/** @type {import('tailwindcss').Config} */
// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,html}", // update based on your file structure
  ],
  theme: {
    extend: {
      colors: {
        baseColor: "#000",
        lightColor: "#fff",
        sunnyYellow: "#f1c40f",
      },
    },
  },
  plugins: [],
};
