import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  conditions: {
    extend: {
      _light: '[data-theme=light] &, .light &',
      _dark: '[data-theme=dark] &, .dark &',
      _hover: '&:is(:hover, [data-hover])',
    },
  },
  globalCss: {
    'html, body': {
      background: 'bg',
      color: 'text',
    },
    body: {
      lineHeight: '1.55',
      WebkitFontSmoothing: 'antialiased',
    },
    a: {
      color: 'inherit',
      textDecoration: 'none',
    },
    'a:hover': {
      color: 'accent',
    },
    'h1, h2, h3, h4': {
      color: 'text',
      fontStyle: 'italic',
      fontWeight: '800',
      lineHeight: '0.95',
      letterSpacing: '-0.02em',
    },
    '::selection': {
      background: 'accent',
      color: 'accentText',
    },
  },
  theme: {
    tokens: {
      colors: {
        violet: {
          50: { value: '#F5F0FD' },
          100: { value: '#EAE0FB' },
          200: { value: '#D9C8F7' },
          300: { value: '#C4A8F2' },
          400: { value: '#9F78E3' },
          500: { value: '#6E3FC4' },
          600: { value: '#4F1FB8' },
          700: { value: '#52289C' },
          800: { value: '#361870' },
          900: { value: '#1E0B40' },
        },
        inkgrey: {
          50: { value: '#F7F5FA' },
          100: { value: '#EDEAF2' },
          200: { value: '#DCD7E5' },
          300: { value: '#C3BCD0' },
          400: { value: '#9E95AF' },
          500: { value: '#786E8C' },
          600: { value: '#5A516D' },
          700: { value: '#3F3850' },
          800: { value: '#2A2436' },
          900: { value: '#17131F' },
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
        bg: { value: '{colors.violet.300}' },
        bgAlt: { value: '{colors.violet.100}' },
        surface: { value: '{colors.violet.200}' },
        text: { value: '{colors.violet.900}' },
        textMuted: { value: '{colors.violet.800}' },
        textFaint: { value: '{colors.violet.700}' },
        accent: { value: '{colors.violet.600}' },
        accentText: { value: '{colors.violet.50}' },
        accentAlt: { value: '{colors.violet.500}' },
        border: { value: '{colors.violet.800}' },
        borderStrong: { value: '{colors.violet.900}' },
        field: { value: '{colors.violet.800}' },
        fieldInk: { value: '{colors.violet.100}' },
        fieldInkMuted: { value: '{colors.violet.300}' },
        fieldBorder: { value: '{colors.violet.500}' },
      },
    },
  },
})