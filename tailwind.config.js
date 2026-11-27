/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pela: {
          blue: "#0284c7",
          sky: "#38bdf8",
          darkblue: "#0369a1",
          teal: "#0d9488",
          lightteal: "#ccfbf1",
          orange: "#f97316",
          lightorange: "#ffedd5",
          warmbg: "#f8fafc",
        },
        sage: {
          50: "#f4f7f5",
          100: "#e5ece7",
          200: "#cedccf",
          600: "#4a6854",
          700: "#3b5443",
          800: "#2c4033",
          900: "#1d2a21",
        },
      },
    },
  },
  plugins: [],
};
