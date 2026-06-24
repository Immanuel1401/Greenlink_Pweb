/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {colors: {
        border: "var(--border)",
        ring: "var(--ring)",
      }},
  },
  plugins: [],
}
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'green-primary': '#2D5A27', // Contoh Hijau Alam
        'blue-accent': '#3B82F6',   // Biru Cerah
        'soft-white': '#F9FAFB',    // Putih Tulang
      },
    },
  },
  plugins: [],
};