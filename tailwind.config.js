/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ug: {
          bg: '#050914',
          surface: '#101827',
          card: '#111C2E',
          accent: '#00D4FF',
          indigo: '#6366F1',
          text: '#F8FAFC',
          muted: '#94A3B8',
          border: '#243247',
          low: '#22C55E',
          medium: '#F59E0B',
          high: '#EF4444',
        },
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        ug: '12px',
      },
      boxShadow: {
        'ug-glow': '0 0 24px rgba(0, 212, 255, 0.14)',
        'ug-card': '0 10px 30px rgba(2, 6, 23, 0.45)',
      },
    },
  },
  plugins: [],
};
