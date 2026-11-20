/** @type {import('tailwindcss').Config} */
const withOpacity = (variable) => ({ opacityValue, opacityVariable }) => {
  if (opacityValue !== undefined) {
    return `color-mix(in srgb, var(${variable}) calc(${opacityValue} * 100%), transparent)`;
  }
  if (opacityVariable !== undefined) {
    return `color-mix(in srgb, var(${variable}) calc(var(${opacityVariable}, 1) * 100%), transparent)`;
  }
  return `var(${variable})`;
};

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        page: withOpacity('--bg-main'),
        section: withOpacity('--bg-section'),
        surface: withOpacity('--bg-surface'),
        elevated: withOpacity('--bg-surface-elevated'),
        'text-primary': withOpacity('--text-main'),
        'text-secondary': withOpacity('--text-secondary'),
        'text-muted': withOpacity('--text-muted'),
        'border-default': withOpacity('--border-line'),

        forest: { DEFAULT: withOpacity('--forest'), dark: '#101813', light: '#2A3A31' },
        sage: { DEFAULT: withOpacity('--sage'), dark: '#43564A', light: withOpacity('--sage-2'), soft: withOpacity('--sage-soft'), pale: withOpacity('--sage-pale') },
        ivory: { DEFAULT: withOpacity('--ivory'), dark: '#EFEDE4' },
        gold: { DEFAULT: withOpacity('--gold'), dark: '#9C7E42', light: '#D9C08B', soft: withOpacity('--gold-soft') },
        muted: { DEFAULT: withOpacity('--muted'), light: '#8A958E', soft: '#B9C1BC' },
        line: { DEFAULT: withOpacity('--line'), dark: '#D2D5CE' },
        success: { DEFAULT: withOpacity('--success'), soft: withOpacity('--success-soft') },
        warning: { DEFAULT: withOpacity('--warning'), soft: withOpacity('--warning-soft') },
        danger: { DEFAULT: withOpacity('--danger'), soft: withOpacity('--danger-soft') },
        white: withOpacity('--white'),
      },
      fontFamily: {
        'dm-serif': ['"DM Serif Display"', 'Georgia', 'ui-serif', 'serif'],
        manrope: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        nav: '22px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(23,34,29,0.04), 0 2px 8px rgba(23,34,29,0.05)',
        'card-hover': '0 2px 6px rgba(23,34,29,0.05), 0 10px 24px rgba(23,34,29,0.09)',
        panel: '0 12px 32px rgba(23,34,29,0.10)',
        btn: '0 1px 2px rgba(23,34,29,0.12)',
        'input-focus': '0 0 0 3px rgba(107,125,102,0.18)',
      },
    },
  },
  plugins: [],
};
