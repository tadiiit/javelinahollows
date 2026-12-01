/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: { colors: {
    forest: "#243D32", sage: "#89977C", sand: "#E9DDC9",
    beige: "#F5F0E7", terra: "#B66D4B", charcoal: "#292A25"
  }, fontFamily: { display: ["Playfair Display", "serif"], sans: ["DM Sans", "sans-serif"] } } },
  plugins: []
};
