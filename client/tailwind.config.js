/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ioclBlue: "#005BAC",
        ioclOrange: "#F37021",
        ioclDark: "#0B1F3A",
        softGray: "#F4F7FB",
      },
      boxShadow: {
        corporate: "0 10px 30px rgba(0, 91, 172, 0.12)",
      },
    },
  },
  plugins: [],
}