/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        fraunces: ['Fraunces', 'serif'],
        inter: ['Inter', 'sans-serif'],
        dm: ['"DM Sans"', 'sans-serif'],
        caveat: ['Caveat', 'cursive'],
        playfair: ['"Playfair Display"', 'serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      colors: {
        // Variante A — Editorial Calm
        a: {
          cream: '#FAF5EC',
          cocoa: '#2B1810',
          olive: '#7A8450',
        },
        // Variante B — Warm & Homey
        b: {
          cream: '#FBF3E4',
          cocoa: '#3B2418',
          terracotta: '#C66B3D',
          honey: '#E0A04A',
          sage: '#A8B596',
        },
        // Variante C — Modern Bistro
        c: {
          cream: '#F5F1EA',
          ink: '#0E0E0E',
          bronze: '#B08D57',
        },
      },
    },
  },
  plugins: [],
};
