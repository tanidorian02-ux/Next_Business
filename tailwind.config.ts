import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1a1a2a',
        'primary-light': '#2a2a40',
        accent: '#c8981f',
        'accent-hover': '#d4a520',
        'accent-glow': 'rgba(200, 152, 31, 0.12)',
        bg: '#f8f7f3',
        'bg-card': '#ffffff',
        'bg-dark': '#1a1a2a',
        'text-main': '#1a1a2a',
        'text-light': '#6b7085',
        'glass-bg': 'rgba(255, 255, 255, 0.80)',
        'glass-border': 'rgba(0, 0, 0, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: {
        'card': '16px',
        'card-lg': '24px',
      },
      keyframes: {
        pulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.5' },
          '50%': { transform: 'scale(1.15)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        shimmer: {
          '0%, 100%': { backgroundPosition: '100% 0' },
          '50%': { backgroundPosition: '-100% 0' },
        },
        marqueeLeft: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeRight: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        wordReveal: {
          to: { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
        blink: {
          '50%': { opacity: '0' },
        },
        scrollDown: {
          '0%': { opacity: '0', transform: 'scaleY(0)', transformOrigin: 'top' },
          '50%': { opacity: '1', transform: 'scaleY(1)', transformOrigin: 'top' },
          '51%': { transformOrigin: 'bottom' },
          '100%': { opacity: '0', transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        introLogoAnim: {
          '0%': { opacity: '0', transform: 'scale(0.7)', filter: 'blur(10px)' },
          '50%': { opacity: '1', transform: 'scale(1.05)', filter: 'blur(0)' },
          '100%': { opacity: '1', transform: 'scale(1)', filter: 'blur(0)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        ctaGlowPulse: {
          '0%, 100%': { transform: 'translate(-50%, -50%) scale(1)', opacity: '0.6' },
          '50%': { transform: 'translate(-50%, -50%) scale(1.2)', opacity: '1' },
        },
      },
      animation: {
        pulse: 'pulse 8s ease-in-out infinite',
        'pulse-reverse': 'pulse 10s ease-in-out infinite reverse',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 4s ease-in-out infinite',
        'marquee-left': 'marqueeLeft 60s linear infinite',
        'marquee-right': 'marqueeRight 60s linear infinite',
        'word-reveal': 'wordReveal 0.7s ease forwards',
        blink: 'blink 0.8s step-end infinite',
        'scroll-down': 'scrollDown 2s ease-in-out infinite',
        'intro-logo': 'introLogoAnim 1.2s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease forwards',
        'cta-glow-pulse': 'ctaGlowPulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
