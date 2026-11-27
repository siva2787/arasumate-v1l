/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0A0A0A',
        secondary: '#525252',
        accent: '#A3A3A3',
        ink: '#0A0A0A',
      },
      fontFamily: {
        display: ['"Clash Display"', '"General Sans"', 'sans-serif'],
        body: ['"General Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 60px -20px rgba(0,0,0,0.35)',
        glass: '0 8px 32px rgba(0,0,0,0.08)',
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg,#000000 0%,#171717 55%,#3F3F3F 100%)',
        'grad-radial': 'radial-gradient(circle at 30% 20%, rgba(0,0,0,0.06), transparent 60%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-delay': 'float 7s ease-in-out infinite 1.5s',
        'spin-slow': 'spin 18s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-22px) rotate(6deg)' },
        },
      },
    },
  },
  plugins: [],
}