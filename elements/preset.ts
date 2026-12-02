import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  globalCss: {
    body: {
      background: 'bg',
      color: 'text',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      textRendering: 'optimizeLegibility',
    },
    '*': {
      boxSizing: 'border-box',
    },
    'h1, h2, h3, h4, h5, h6': {
      margin: 0,
      fontWeight: 'inherit',
      textWrap: 'balance',
    },
    p: {
      margin: 0,
      textWrap: 'pretty',
    },
    a: {
      color: 'accent',
      textDecoration: 'none',
      transition: 'color 160ms ease',
    },
    'a:hover': {
      color: 'accentAlt',
    },
    '::selection': {
      background: 'accent',
      color: 'accentText',
    },
  },
  conditions: {
    _light: '[data-theme="light"] &',
    _dark: '[data-theme="dark"] &',
    _hover: '&:hover',
  },
  theme: {
    tokens: {
      colors: {
        indigo: {
          50: { value: '#ECEAF4' },
          100: { value: '#D7D3E8' },
          200: { value: '#B6AFD2' },
          300: { value: '#928AB4' },
          400: { value: '#726A96' },
          500: { value: '#585078' },
          600: { value: '#433C5E' },
          700: { value: '#2E2846' },
          800: { value: '#1C1733' },
          900: { value: '#100C1E' },
        },
        iris: {
          50: { value: '#EEEBFF' },
          100: { value: '#DAD3FF' },
          200: { value: '#BDB0FF' },
          300: { value: '#A192FF' },
          400: { value: '#8878FF' },
          500: { value: '#6E5CE6' },
          600: { value: '#5846C4' },
          700: { value: '#43349B' },
          800: { value: '#2F246E' },
          900: { value: '#1C1545' },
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
        bg: { value: '{colors.indigo.900}' },
        bgAlt: { value: '{colors.indigo.800}' },
        surface: { value: '{colors.indigo.700}' },
        text: { value: '{colors.indigo.50}' },
        textMuted: { value: '{colors.indigo.200}' },
        textFaint: { value: '{colors.indigo.300}' },
        accent: { value: '{colors.iris.400}' },
        accentText: { value: '{colors.indigo.900}' },
        accentAlt: { value: '{colors.iris.200}' },
        border: { value: '{colors.indigo.700}' },
        borderStrong: { value: '{colors.indigo.500}' },
        field: { value: '{colors.iris.800}' },
        fieldInk: { value: '{colors.indigo.50}' },
        fieldInkMuted: { value: '{colors.iris.100}' },
        fieldBorder: { value: '{colors.iris.600}' },
      },
    },
  },
})