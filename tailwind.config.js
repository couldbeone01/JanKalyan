/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#0f172a",   // Deep Navy
          secondary: "#1e293b", // Charcoal
        },
        primary: "#3b82f6",     // Soft Blue
        text: {
          main: "#f8fafc",      // White
          muted: "#94a3b8",     // Slate
        },
        surface: "#1e293b",     // Card background
      },
      animation: {
        "gradient-x": "gradient-x 15s ease infinite",
      },
      keyframes: {
        "gradient-x": {
          "0%, 100%": {
            "background-size": "200% 200%",
            "background-position": "left center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "right center",
          },
        },
      },
    },
  },
  plugins: [],
};
