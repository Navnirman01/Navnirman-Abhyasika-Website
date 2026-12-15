/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#14284B',
        deep: '#203C68',
        brand: '#3767C8',
        accent: '#E99A32',
        leaf: '#159B68',
        mist: '#F5F7FC',
      },
      fontFamily: {
        mr: ['Mukta', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'Mukta', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(20,40,75,.06), 0 8px 24px -6px rgba(20,40,75,.12), 0 24px 48px -12px rgba(20,40,75,.12)',
        glow: '0 0 0 1px rgba(233,154,50,.4), 0 10px 40px -8px rgba(233,154,50,.5)',
      },
      keyframes: {
        pulseRing: { '0%': { boxShadow: '0 0 0 0 rgba(21,155,104,.5)' }, '100%': { boxShadow: '0 0 0 16px rgba(21,155,104,0)' } },
        pulseRingBlue: { '0%': { boxShadow: '0 0 0 0 rgba(55,103,200,.5)' }, '100%': { boxShadow: '0 0 0 16px rgba(55,103,200,0)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        mesh: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(30px,-20px) scale(1.15)' } },
      },
      animation: {
        'pulse-ring': 'pulseRing 2s ease-out infinite',
        'pulse-ring-blue': 'pulseRingBlue 2s ease-out infinite',
        float: 'float 6s ease-in-out infinite',
        mesh: 'mesh 14s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
