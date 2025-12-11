/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  darkMode: "class",

  theme: {
    extend: {
      container: {
        center: true,
        padding: "1rem",
      },

      colors: {
        primary: "#4f46e5",   // Indigo-600
        secondary: "#06b6d4", // Teal-500
      },

      backgroundImage: {
        "gradient-primary": "linear-gradient(to right, #4f46e5, #06b6d4)",
      },

      animation: {
        float: "float 3s ease-in-out infinite",
      },

      keyframes: {
        float: {
          "0%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
          "100%": { transform: "translateY(0)" },
        },
      },
    },
  },

  plugins: [],
};
