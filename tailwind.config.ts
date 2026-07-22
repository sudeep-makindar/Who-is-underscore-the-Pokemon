/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        poke: {
          yellow:    '#FFD700',
          'yellow-dark': '#E6B800',
          red:       '#E63946',
          'red-dark':'#C1121F',
          blue:      '#4CC9F0',
          'blue-dark':'#4361EE',
          dark:      '#0D0B1A',
          panel:     '#1A1830',
          card:      '#221F38',
          border:    '#3D3A5C',
          green:     '#2DC653',
          purple:    '#7B2FBE',
          'purple-light': '#9D4EDD',
          orange:    '#FF6B35',
          teal:      '#00B4D8',
        },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
        body:  ['"Inter"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
      },
      animation: {
        'float':    'float 3s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'shake':    'shake 0.4s ease-in-out',
        'spin-slow': 'spin 4s linear infinite',
        'bounce-in': 'bounceIn 0.6s cubic-bezier(0.36, 0.07, 0.19, 0.97) forwards',
        'timer-drain': 'timerDrain linear forwards',
        'scanline': 'scanline 8s linear infinite',
        'particle': 'particleFloat 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,215,0,0.3)' },
          '50%':      { boxShadow: '0 0 40px rgba(255,215,0,0.8), 0 0 60px rgba(255,215,0,0.4)' },
        },
        slideUp: {
          from: { transform: 'translateY(40px)', opacity: '0' },
          to:   { transform: 'translateY(0)',    opacity: '1' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%':      { transform: 'translateX(-8px)' },
          '40%':      { transform: 'translateX(8px)' },
          '60%':      { transform: 'translateX(-5px)' },
          '80%':      { transform: 'translateX(5px)' },
        },
        bounceIn: {
          '0%':   { transform: 'scale(0.3)',   opacity: '0' },
          '50%':  { transform: 'scale(1.05)',  opacity: '1' },
          '70%':  { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)' },
        },
        timerDrain: {
          from: { width: '100%' },
          to:   { width: '0%' },
        },
        scanline: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        particleFloat: {
          '0%':   { transform: 'translateY(100vh) rotate(0deg)', opacity: '0' },
          '10%':  { opacity: '1' },
          '90%':  { opacity: '1' },
          '100%': { transform: 'translateY(-100px) rotate(360deg)', opacity: '0' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'poke-bg': 'linear-gradient(135deg, #0D0B1A 0%, #1A1830 50%, #0D0B1A 100%)',
      },
      boxShadow: {
        'poke-yellow': '0 0 30px rgba(255,215,0,0.5)',
        'poke-red':    '0 0 30px rgba(230,57,70,0.5)',
        'poke-blue':   '0 0 30px rgba(76,201,240,0.5)',
        'poke-green':  '0 0 30px rgba(45,198,83,0.5)',
        'poke-card':   '0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)',
        'pixel':       '4px 4px 0px rgba(0,0,0,0.8)',
      },
    },
  },
  plugins: [],
};
