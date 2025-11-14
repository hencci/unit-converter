/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "accent-blue": "#e6f6ff",
        "brand-blue": "#3b82f6",
      },
    },
  },
  plugins: [],
};
