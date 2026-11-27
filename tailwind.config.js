/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  // Hover styles only where a real pointer can hover — no sticky states after a tap.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        // Kept as its own token for small captions; mapped to Inter, as before.
        mono: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        // Fluid versions of the original heading scale (text-4xl → text-7xl).
        'display-2xl': ['clamp(2.25rem, 5vw, 4.5rem)', { lineHeight: '1.03', letterSpacing: '-0.025em' }],
        'display-xl': ['clamp(2.25rem, 4.2vw, 3.75rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2rem, 3.6vw, 3.25rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.875rem, 3.2vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'display-sm': ['clamp(1.375rem, 2vw, 1.875rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      maxWidth: {
        site: '1440px',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out-quart': 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        tiffany: {
          DEFAULT: '#81D8D0',
          dark: '#6BC0C0',
          light: '#B5E8E3',
          50: '#F0FAF9',
          100: '#D4F1EE',
          200: '#B5E8E3',
          300: '#81D8D0',
          400: '#6BC0C0',
          500: '#5AADA8',
          600: '#4A9490',
          700: '#3B7A77',
          900: '#17302D',
        },
        paper: {
          DEFAULT: '#FAF8F3',
          dim: '#F2EEE4',
          deep: '#E9E4D8',
        },
        ink: {
          DEFAULT: '#14181B',
          50: '#F3F1EC',
          100: '#E5E3DC',
          200: '#CBCBC4',
          300: '#A3A39C',
          400: '#7C7C76',
          500: '#5F6360',
          600: '#454A48',
          700: '#2B3134',
          800: '#1C2124',
          900: '#14181B',
          950: '#0D1012',
        },
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        popover: { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
        primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
