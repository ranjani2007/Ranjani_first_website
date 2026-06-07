/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: ['class'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 120px rgba(148, 96, 255, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle, rgba(168,85,255,0.18), transparent 45%)',
      },
    },
  },
  plugins: [],
};
