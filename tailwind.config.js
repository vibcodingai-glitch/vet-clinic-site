/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2261bc', // elegant blue
        secondary: '#f8fafc', // light white
        accent: '#ffffff',
        clinicblue: {
          DEFAULT: '#2261bc',
          light: '#ebf3fb',
        },
      },
      fontFamily: {
        sans: ["Inter", "Open Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
