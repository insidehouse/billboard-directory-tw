/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans TC"', '"Microsoft JhengHei"', 'sans-serif'],
        display: ['"Bebas Neue"', '"Noto Sans TC"', 'sans-serif'],
      },
      colors: {
        surface: {
          950: '#0C0C0F',
          900: '#131318',
          800: '#1A1A22',
          700: '#24242E',
          600: '#2E2E3A',
        },
        accent: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
          900: '#78350F',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        'fade-up-delay-1': 'fadeUp 0.6s 0.1s ease-out both',
        'fade-up-delay-2': 'fadeUp 0.6s 0.2s ease-out both',
        'fade-up-delay-3': 'fadeUp 0.6s 0.3s ease-out both',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'count-up': 'countUp 0.8s ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        countUp: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
