import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  globalCss: {
    body: {
      background: 'bg',
      color: 'text',
      lineHeight: '1.55',
      WebkitFontSmoothing: 'antialiased',
    },
    a: {
      color: 'inherit',
      textDecoration: 'none',
      _hover: {
        textDecoration: 'underline',
        textDecorationThickness: '3px',
        textUnderlineOffset: '6px',
      },
    },
    'h1, h2, h3, h4': {
      color: 'text',
      letterSpacing: '-0.015em',
      lineHeight: '1',
    },
  },
  conditions: {
    _light: '[data-theme=light] &, .light &',
    _dark: '[data-theme=dark] &, .dark &',
    _hover: '&:is(:hover, [data-hover])',
  },
  theme: {
    tokens: {
      colors: {
        blue: {
          50: { value: '#EAF4FA' },
          100: { value: '#D4E8F4' },
          200: { value: '#A9D1EA' },
          300: { value: '#74B4DC' },
          400: { value: '#4398CC' },
          500: { value: '#1580BD' },
          600: { value: '#006BA8' },
          700: { value: '#005A8E' },
          800: { value: '#004470' },
          900: { value: '#002E4C' },
        },
        silver: {
          50: { value: '#F5F7F8' },
          100: { value: '#E6EAED' },
          200: { value: '#CDD4D9' },
          300: { value: '#B0B7BC' },
          400: { value: '#8E969C' },
          500: { value: '#737B81' },
          600: { value: '#586067' },
          700: { value: '#42494F' },
          800: { value: '#2D3338' },
          900: { value: '#1A1E22' },
        },
      },
      radii: {
        none: { value: '0' },
        sm: { value: '0' },
        md: { value: '0' },
        lg: { value: '0' },
        full: { value: '9999px' },
      },
    },
    semanticTokens: {
      colors: {
        bg: { value: '{colors.blue.600}' },
        bgAlt: { value: '{colors.blue.800}' },
        surface: { value: '{colors.blue.700}' },
        text: { value: '{colors.silver.50}' },
        textMuted: { value: '{colors.blue.100}' },
        textFaint: { value: '{colors.blue.100}' },
        accent: { value: '{colors.silver.200}' },
        accentText: { value: '{colors.blue.900}' },
        accentAlt: { value: '{colors.silver.100}' },
        border: { value: '{colors.blue.400}' },
        borderStrong: { value: '{colors.silver.200}' },
        field: { value: '{colors.silver.100}' },
        fieldInk: { value: '{colors.blue.900}' },
        fieldInkMuted: { value: '{colors.silver.600}' },
        fieldBorder: { value: '{colors.silver.300}' },
      },
    },
  },
})