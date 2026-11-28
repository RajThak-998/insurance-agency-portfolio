/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Governlia-inspired Institutional Design Tokens (Light + Dark, WCAG AA verified)
        primary: {
          DEFAULT: '#1D6EC9',
          hover: '#175BA8',
          active: '#124A8A',
          soft: '#EBF4FD',
          'dark-soft': '#16283F',
          'on-dark': '#5AA3F8',
        },
        secondary: {
          DEFAULT: '#222222',
          hover: '#111111',
          light: '#FFFFFF',
          dark: '#181B20',
        },
        ink: {
          DEFAULT: '#222222',
          dark: '#F3F4F6',
          secondary: '#525866',
          'secondary-dark': '#9CA3AF',
          muted: '#666666',
          'muted-dark': '#94A3B8',
          subtle: '#6A707C',
          'subtle-dark': '#8B93A1',
          inverse: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#F4F4F4',
          dark: '#1A1D22',
          watermark: '#F6F6F6',
          'watermark-dark': '#1E2229',
        },
        border: {
          DEFAULT: '#E5E7EB',
          subtle: '#ECEEEF',
          strong: '#D1D5DB',
          dark: '#2A2F37',
          'dark-subtle': '#1F242B',
        },
        // Company logo palette (reference only — do not force into UI tokens)
        logo: {
          teal: '#026058',
          charcoal: '#2A2A2A',
          grey: '#4B4B4B',
        },
        // Surface tokens
        surface: {
          canvas: '#FFFFFF',
          'canvas-dark': '#111111',
          subtle: '#F4F4F4',
          'subtle-dark': '#1A1D22',
          card: '#FFFFFF',
          'card-dark': '#181B20',
          elevated: '#FFFFFF',
          'elevated-dark': '#222222',
          topbar: '#111111',
          footer: '#222222',
          'footer-dark': '#0A0B0E',
        }
      },
      fontFamily: {
        sans: ['"Arimo"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        heading: ['"Arimo"', 'system-ui', 'sans-serif'],
        serif: ['"Merriweather"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        none: '0px',
        xs: '2px',
        pill: '22.5px',
      },
      maxWidth: {
        container: '1350px',
      },
      spacing: {
        section: '7.5rem',
        'section-sm': '5rem',
        gutter: '1.875rem',
      },
      transitionTimingFunction: {
        governlia: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
      },
      boxShadow: {
        'governlia-card': '0 10px 21.25px 3.75px rgba(0, 0, 0, 0.06)',
        'governlia-card-dark': '0 10px 24px 0 rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.08)',
        'sticky-header': '0 0 15px 0 rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
