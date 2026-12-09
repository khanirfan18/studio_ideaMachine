// Define studio admin portal color, font, and radius design tokens.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FFFFFF',
        surface: '#F6F8F5',
        line: '#E2E8E0',
        ink: '#0E1512',
        muted: '#5B665F',
        brand: '#0A7B4B',
        'brand-dark': '#075C38',
        'brand-soft': '#E6F2EB',
        danger: '#B42318',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Geist"', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        control: '6px',
        panel: '10px',
      },
    },
  },
}
