/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}", "./src/**/*.html", "./src/**/*.ts"],
  theme: {
    extend: {
      colors: {
        'gray-900': '#181D27',
        'gray-700': '#414651',
        'gray-600': '#535862',
        'gray-300': '#D5D7DA',
        'success-50': '#ECFDF3',
        'success-700': '#027A48',
        'primary-blue': '#1A70B7',
        'text-blue': '#5875AD',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'Roboto', 'Helvetica', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 20px 24px -4px rgba(10, 13, 18, 0.08), 0 8px 8px -4px rgba(10, 13, 18, 0.03)',
        'inner-card': '0 0 15px 3px rgba(172, 172, 172, 0.10)',
        'button': '0 1px 2px 0 rgba(10, 13, 18, 0.05)',
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
