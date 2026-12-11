/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        vert: '#173D32',
        vert2: '#285747',
        ivoire: '#F5F0E6',
        or: '#C5A15D',
        charbon: '#282B27',
        sable: '#E8E2D6',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        lift: '0 22px 45px -28px rgba(23, 61, 50, 0.45)',
        soft: '0 10px 30px -22px rgba(23, 61, 50, 0.35)',
      },
      maxWidth: { content: '1180px' },
    },
  },
  plugins: [],
};
