/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Masala Mayhem Design System Colors
        surface: {
          DEFAULT: '#121414',
          dim: '#121414',
          bright: '#38393a',
          'container-lowest': '#0c0f0f',
          'container-low': '#1a1c1c',
          'container': '#1e2020',
          'container-high': '#282a2b',
          'container-highest': '#333535',
        },
        'on-surface': {
          DEFAULT: '#e2e2e2',
          variant: '#ebbbb4',
        },
        outline: {
          DEFAULT: '#b18780',
          variant: '#603e39',
        },
        // Primary - Vibrant Red (actions, health, danger)
        primary: {
          DEFAULT: '#ffb4a8',
          container: '#ff5540',
          'on-container': '#5c0000',
          fixed: '#ffdad4',
          'fixed-dim': '#ffb4a8',
        },
        'on-primary': {
          DEFAULT: '#690100',
        },
        // Secondary - Gold (achievements, legendary, high scores)
        secondary: {
          DEFAULT: '#fff9ef',
          container: '#ffdb3c',
          'on-container': '#725f00',
          fixed: '#ffe16d',
          'fixed-dim': '#e9c400',
        },
        'on-secondary': {
          DEFAULT: '#3a3000',
        },
        // Tertiary - Tarmac Grey (UI foundation)
        tertiary: {
          DEFAULT: '#c8c6c5',
          container: '#929090',
          'on-container': '#2a2a2a',
        },
        'on-tertiary': {
          DEFAULT: '#313030',
        },
        error: {
          DEFAULT: '#ffb4ab',
          container: '#93000a',
          'on-container': '#ffdad6',
        },
        'on-error': {
          DEFAULT: '#690005',
        },
        background: {
          DEFAULT: '#121414',
        },
        'on-background': {
          DEFAULT: '#e2e2e2',
        },
        'surface-variant': {
          DEFAULT: '#333535',
        },
      },
      fontFamily: {
        'display': ['Anton', 'sans-serif'],
        'body': ['"Archivo Narrow"', 'sans-serif'],
        'label': ['"Space Grotesk"', 'sans-serif'],
      },
      fontSize: {
        'display-hero': ['96px', { lineHeight: '90px', letterSpacing: '-0.04em' }],
        'headline-lg': ['48px', { lineHeight: '44px', letterSpacing: '0.02em' }],
        'headline-lg-mobile': ['32px', { lineHeight: '30px' }],
        'subheading': ['20px', { lineHeight: '24px', fontWeight: '700' }],
        'body-lg': ['18px', { lineHeight: '26px' }],
        'body-sm': ['14px', { lineHeight: '20px' }],
        'label-bold': ['12px', { lineHeight: '16px', letterSpacing: '0.1em', fontWeight: '700' }],
      },
      spacing: {
        'stack-xs': '0.25rem',
        'stack-sm': '0.5rem',
        'stack-md': '1rem',
        'stack-lg': '2rem',
        'edge-margin': 'clamp(1rem, 5vw, 4rem)',
        'gutter': '1.5rem',
      },
      borderWidth: {
        'thick': '3px',
      },
      boxShadow: {
        'glow-red': '0 0 20px rgba(255, 85, 64, 0.5)',
        'glow-gold': '0 0 20px rgba(255, 219, 60, 0.5)',
        'poster-red': '4px 4px 0px rgba(255, 85, 64, 0.8)',
        'poster-gold': '4px 4px 0px rgba(255, 219, 60, 0.8)',
      },
      animation: {
        'shake': 'shake 0.5s ease-in-out',
        'pulse-red': 'pulseRed 1.5s ease-in-out infinite',
        'roll': 'roll 0.5s ease-out',
        'glow': 'glow 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-in-left': 'slideInLeft 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'flame': 'flame 2s ease-in-out infinite',
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px)' },
          '75%': { transform: 'translateX(4px)' },
        },
        pulseRed: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(255, 85, 64, 0.3)' },
          '50%': { boxShadow: '0 0 25px rgba(255, 85, 64, 0.8)' },
        },
        roll: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glow: {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-30px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(30px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        flame: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      clipPath: {
        'parallelogram': 'polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)',
        'parallelogram-subtle': 'polygon(4% 0%, 100% 0%, 96% 100%, 0% 100%)',
        'hexagon': 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
        'chamfered': 'polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)',
      },
    },
  },
  plugins: [],
}
