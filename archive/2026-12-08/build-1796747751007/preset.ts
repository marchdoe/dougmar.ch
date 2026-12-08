import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',

  globalCss: {
    body: {
      background: 'bg',
      color: 'text',
      margin: 0,
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      textRendering: 'optimizeLegibility',
      fontKerning: 'normal',
    },
    '*, *::before, *::after': {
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
      transition: 'color 120ms ease',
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
    _light: '[data-theme=light] &',
    _dark: '[data-theme=dark] &',
    _hover: '&:hover',
  },

  theme: {
    tokens: {
      colors: {
        gold: {
          50: { value: '#FAF8DC' },
          100: { value: '#F4EFAC' },
          200: { value: '#EADF68' },
          300: { value: '#DCCF34' },
          400: { value: '#C9BD24' },
          500: { value: '#AFA41C' },
          600: { value: '#8C8316' },
          700: { value: '#686210' },
          800: { value: '#46420B' },
          900: { value: '#292705' },
        },
        cobalt: {
          50: { value: '#EAF1FA' },
          100: { value: '#CBDCF0' },
          200: { value: '#9DBDE0' },
          300: { value: '#6E9ACF' },
          400: { value: '#3B6FB4' },
          500: { value: '#1B4C8C' },
          600: { value: '#163E72' },
          700: { value: '#112F58' },
          800: { value: '#0C213E' },
          900: { value: '#081627' },
        },
        sand: {
          50: { value: '#FAF8F0' },
          100: { value: '#F0EDE0' },
          200: { value: '#DED9C4' },
          300: { value: '#C3BCA0' },
          400: { value: '#9E987C' },
          500: { value: '#77725A' },
          600: { value: '#585440' },
          700: { value: '#3E3B2C' },
          800: { value: '#28261C' },
          900: { value: '#16150F' },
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
        bg: { value: '{colors.gold.300}' },
        bgAlt: { value: '{colors.gold.400}' },
        surface: { value: '{colors.gold.200}' },
        text: { value: '{colors.gold.900}' },
        textMuted: { value: '{colors.gold.800}' },
        textFaint: { value: '{colors.gold.700}' },
        accent: { value: '{colors.cobalt.500}' },
        accentText: { value: '{colors.gold.50}' },
        accentAlt: { value: '{colors.cobalt.400}' },
        border: { value: '#B4A81C' },
        borderStrong: { value: '{colors.gold.600}' },
        field: { value: '{colors.gold.300}' },
        fieldInk: { value: '{colors.gold.900}' },
        fieldInkMuted: { value: '{colors.gold.800}' },
        fieldBorder: { value: '{colors.gold.600}' },
      },
    },
  },
})