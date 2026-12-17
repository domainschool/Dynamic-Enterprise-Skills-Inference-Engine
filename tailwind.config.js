/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        obsidian: '#0A0A0A',
        brand: {
          primary: '#60A5FA',
          strong: '#3B82F6',
          secondary: '#2DD4BF',
        },
        signal: {
          ready: '#34D399',
          ramp: '#FBBF24',
          gap: '#FB7185',
          info: '#93C5FD',
        },
        ink: {
          primary: '#F8FAFC',
          secondary: '#CBD5E1',
          muted: '#8492A6',
          inverse: '#0A0A0A',
        },
      },
      boxShadow: {
        'glass-sheen': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.08)',
        'glow-primary': '0 16px 40px -12px rgba(59, 130, 246, 0.28)',
        'glow-ready': '0 14px 36px -12px rgba(52, 211, 153, 0.22)',
        'glow-ramp': '0 14px 36px -12px rgba(251, 191, 36, 0.20)',
        'glow-gap': '0 14px 36px -12px rgba(251, 113, 133, 0.22)',
        'glow-teal': '0 14px 36px -12px rgba(45, 212, 191, 0.22)',
      },
    },
  },
  plugins: [],
};

