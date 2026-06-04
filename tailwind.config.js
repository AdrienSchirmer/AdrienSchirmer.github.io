/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        bg:               'var(--bg)',
        surface:          'var(--surface)',
        'surface-soft':   'var(--surface-soft)',
        'surface-softer': 'var(--surface-softer)',
        copy:             'var(--text)',
        muted:            'var(--muted)',
        line:             'var(--line)',
        accent:           'var(--accent)',
        'accent-strong':  'var(--accent-strong)',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
