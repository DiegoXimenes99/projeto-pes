module.exports = {
  content: ['./index.html', './main.js'],
  safelist: [
    { pattern: /^text-(emerald|sky|amber|rose)-(400|500|600|700)$/ }
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        },
        'slide-down': {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(-100%) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' }
        },
        'toast-out': {
          '0%': { opacity: '1', transform: 'translateY(0) scale(1)' },
          '100%': { opacity: '0', transform: 'translateY(-100%) scale(0.95)' }
        },
        'check-draw': {
          '0%': { 'stroke-dashoffset': '24' },
          '100%': { 'stroke-dashoffset': '0' }
        },
        'confetti-fall': {
          '0%': { opacity: '1', transform: 'translateY(0) rotate(0deg)' },
          '100%': { opacity: '0', transform: 'translateY(80px) rotate(720deg)' }
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.5' },
          '100%': { transform: 'scale(1.5)', opacity: '0' }
        },
        'count-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'bar-grow': {
          '0%': { width: '0%' },
          '100%': { width: 'var(--bar-width)' }
        }
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'scale-in': 'scale-in 0.4s ease-out both',
        'slide-down': 'slide-down 0.4s ease-out both',
        'toast-in': 'toast-in 0.4s cubic-bezier(0.16,1,0.3,1) both',
        'toast-out': 'toast-out 0.3s ease-in both',
        'check-draw': 'check-draw 0.4s ease-out 0.2s both',
        'confetti-fall': 'confetti-fall 1s ease-in both',
        'pulse-ring': 'pulse-ring 0.6s ease-out both',
        'count-up': 'count-up 0.5s ease-out both',
        'bar-grow': 'bar-grow 1s ease-out both'
      }
    }
  }
};
