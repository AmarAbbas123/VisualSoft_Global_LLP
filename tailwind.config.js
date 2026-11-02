/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.json",
  ],
  theme: {
    extend: {
      colors: {
        "dark-neutral": "#1F2421",
        "brand-blue": "#233DFF",
        brand: {
          blue: "#233DFF",
          "blue-hover": "#1D35DD",
          "light-blue": "#52B7FF",
          navy: "#101821",
          dark: "#1F2421"
        }
      }
    },
  },
  plugins: [],
};
