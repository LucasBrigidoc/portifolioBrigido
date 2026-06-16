/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF8F3',
        ink: '#14181F',
        navy: '#0A2540',
        'blue-brand': '#1F5AE0',
        'blue-hover': '#1745B0',
        rule: '#DCD6C8',
        muted: '#5C6470',
        accent: '#5B8DEF',
      },
      fontFamily: {
        display: ['"Libre Caslon Display"', 'Georgia', 'serif'],
        body: ['Spectral', 'Georgia', 'serif'],
        ui: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      maxWidth: {
        content: '1200px',
        article: '680px',
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#14181F',
            fontFamily: 'Spectral, Georgia, serif',
            fontSize: '1.125rem',
            lineHeight: '1.8',
            maxWidth: '680px',
            h2: { fontFamily: '"Libre Caslon Display", Georgia, serif', color: '#14181F' },
            h3: { fontFamily: '"Libre Caslon Display", Georgia, serif', color: '#14181F' },
            a: { color: '#1F5AE0', textDecorationColor: '#1F5AE0' },
            blockquote: { borderLeftColor: '#1F5AE0', fontStyle: 'italic' },
            code: { fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.9em' },
          },
        },
      },
    },
  },
  plugins: [],
}
