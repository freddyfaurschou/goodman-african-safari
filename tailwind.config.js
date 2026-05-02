/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bushveld: {
          50:  "#f5f5ee",
          100: "#e8e7d4",
          200: "#cfceaa",
          300: "#b1b07e",
          400: "#969560",
          500: "#7c7c4b",
          600: "#5f5f39",
          700: "#48482c",
          800: "#33331f",
          900: "#1f1f13",
        },
        savanna: {
          50:  "#faf6ef",
          100: "#f1e7d2",
          200: "#e2cda1",
          300: "#cfac6a",
          400: "#bf9148",
          500: "#a87836",
          600: "#8b5e2a",
          700: "#6c4720",
          800: "#4d321a",
          900: "#2e1d10",
        },
        ironwood: {
          50:  "#f4f1ec",
          100: "#dfd6c8",
          200: "#bfb09a",
          300: "#9c8a6e",
          400: "#7d6c52",
          500: "#5e5240",
          600: "#473e31",
          700: "#332c24",
          800: "#211d18",
          900: "#11100d",
        },
      },
      fontFamily: {
        display: ["Fraunces", "ui-serif", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
