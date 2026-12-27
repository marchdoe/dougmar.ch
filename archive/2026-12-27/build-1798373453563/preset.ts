import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  globalCss: {
    'html, body': {
      background: 'bg',
      color: 'text',
    },
    body: {
      margin: '0',
      WebkitFontSmoothing: 'antialiased',
    },
    a: {
      color: 'inherit',
      textDecoration: 'none',
    },
    'h1, h2, h3, h4': {
      color: 'text',
      margin: '0',
    },
    ':focus-visible': {
      outline: '3px solid',
      outlineColor: 'accent',
      outlineOffset: '3px',
    },
  },
  conditions: {
    light: '[data-theme=light] &, .light &',
    dark: '[data-theme=dark] &, .dark &',
    hover: '&:is(:hover, [data-hover])',
  },
  theme: {
    tokens: {
      colors: {
        red: {
          50: { value: '#FFE6DA' },
          100: { value: '#FFE0D2' },
          200: { value: '#FFB9A3' },
          300: { value: '#F98A6E' },
          400: { value: '#E5523A' },
          500: { value: '#C4240F' },
          600: { value: '#A81C0A' },
          700: { value: '#8F1607' },
          800: { value: '#6B1005' },
          900: { value: '#450A03' },
        },
        sky: {
          50: { value: '#EFF7FE' },
          100: { value: '#DCEEFD' },
          200: { value: '#B9DDFB' },
          300: { value: '#8CC3F0' },
          400: { value: '#5CA3DC' },
          500: { value: '#3482C1' },
          600: { value: '#24669C' },
          700: { value: '#1B4E78' },
          800: { value: '#143855' },
          900: { value: '#0C2335' },
        },
        iron: {
          50: { value: '#FFF4E6' },
          100: { value: '#F1E3D4' },
          200: { value: '#D9C7B8' },
          300: { value: '#B8A396' },
          400: { value: '#927D72' },
          500: { value: '#705D54' },
          600: { value: '#54433C' },
          700: { value: '#3D2E29' },
          800: { value: '#2A1C18' },
          900: { value: '#1B0E0B' },
        },
      },
      radii: {
        none: { value: '0' },
        sm: { value: '2px' },
        md: { value: '4px' },
        lg: { value: '8px' },
        full: { value: '9999px' },
      },
    },
    semanticTokens: {
      colors: {
        bg: { value: '{colors.red.500}' },
        bgAlt: { value: '{colors.red.700}' },
        surface: { value: '{colors.red.600}' },
        text: { value: '{colors.iron.50}' },
        textMuted: { value: '{colors.red.50}' },
        textFaint: { value: '{colors.red.100}' },
        accent: { value: '{colors.sky.200}' },
        accentText: { value: '{colors.iron.900}' },
        accentAlt: { value: '{colors.sky.300}' },
        border: { value: '{colors.red.700}' },
        borderStrong: { value: '{colors.iron.900}' },
        field: { value: '{colors.iron.50}' },
        fieldInk: { value: '{colors.iron.900}' },
        fieldInkMuted: { value: '{colors.iron.600}' },
        fieldBorder: { value: '{colors.iron.200}' },
      },
    },
  },
})