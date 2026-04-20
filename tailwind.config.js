/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        'warm-cream': '#FFF8DC',
        'light-green': '#E0FBE2',
        'light-orange': '#FFE4B5',
        'light-blue': '#E0F7FA',
        'warm-yellow': '#FFF9C4',
        'soft-green': '#C8E6C9',
        'peach': '#FFE0B2',
      },
    },
  },
  plugins: [],
};
