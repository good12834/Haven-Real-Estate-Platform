/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#1B2430',
          50: '#F4F5F6',
          100: '#E4E7EA',
          200: '#C3CAD2',
          300: '#9AA6B2',
          400: '#657386',
          500: '#3F4C5E',
          600: '#2A3444',
          700: '#1B2430',
          800: '#131A23',
          900: '#0C1117',
        },
        stone: {
          DEFAULT: '#EFEDE6',
          50: '#FBFAF7',
          100: '#EFEDE6',
          200: '#E3DFD3',
          300: '#D3CDBC',
        },
        brass: {
          DEFAULT: '#B8862E',
          50: '#F8EFDD',
          400: '#CBA153',
          500: '#B8862E',
          600: '#946A22',
          700: '#70501A',
        },
        clay: {
          DEFAULT: '#A64B3D',
          500: '#A64B3D',
          600: '#8A3B2F',
        },
        sage: {
          DEFAULT: '#6B7A5E',
          400: '#8A9A7E',
          500: '#6B7A5E',
          600: '#556348',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'grid-lines':
          'linear-gradient(rgba(27,36,48,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(27,36,48,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '40px 40px',
      },
    },
  },
  plugins: [],
};
