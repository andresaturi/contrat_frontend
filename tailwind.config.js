module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#022674",
        light: "#ffffff"
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
