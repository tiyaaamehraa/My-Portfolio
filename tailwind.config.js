/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        ink: "#18201b",
        moss: "#416051",
        clay: "#b3644a",
        linen: "#f7f2ea",
        mint: "#dfeee5"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(24, 32, 27, 0.12)"
      }
    }
  },
  plugins: []
};
