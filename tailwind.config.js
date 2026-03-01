/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // enables dark mode support

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },

      colors: {
        primary: {
          DEFAULT: "#3B82F6",
          dark: "#1E40AF",
        },
        secondary: {
          DEFAULT: "#6366F1",
          dark: "#4338CA",
        },
        sidebar: "#0f172a",
        surface: "#f8fafc",
      },

      boxShadow: {
        soft: "0 10px 25px rgba(0, 0, 0, 0.05)",
        card: "0 8px 30px rgba(0, 0, 0, 0.08)",
        glass: "0 4px 30px rgba(0, 0, 0, 0.1)",
      },

      borderRadius: {
        xl2: "1.5rem",
      },

      backdropBlur: {
        xs: "2px",
      },

      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      keyframes: {
        fadeIn: {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },

      animation: {
        fadeIn: "fadeIn 0.5s ease-out",
      },
    },
  },

  plugins: [],
};