import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  globalCss: {
    'html, body': {
      margin: 0,
      padding: 0,
    },
    body: {
      background: 'bg',
      color: 'text',
      lineHeight: '1.55',
      fontFeatureSettings: '"kern", "liga", "tnum" 0',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      textRendering: 'optimizeLegibility',
    },
    'h1, h2, h3, h4, h5, h6': {
      margin: 0,
      fontWeight: 'inherit',
      textWrap: 'balance',
    },
    'h1': {
      textWrap: 'balance',
    },
    'p': {
      textWrap: 'pretty',
      margin: 0,
    },
    'a': {
      color: 'inherit',
      textDecoration: 'none',
    },
    'a:hover': {
      color: 'accent',
    },
    '::selection': {
      background: 'accent',
      color: 'accentText',
    },
    'ul, ol': {
      margin: 0,
      padding: 0,
      listStyle: 'none',
    },
  },
  conditions: {
    light: '[data-theme=light] &',
    dark: '[data-theme=dark] &',
    hover: '&:hover',
  },
  theme: {
    tokens: {
      colors: {
        green: {
          50: { value: '#E8F6F0' },
          100: { value: '#CDEEE1' },
          200: { value: '#9FDEC8' },
          300: { value: '#66C9A9' },
          400: { value: '#2FB389' },
          500: { value: '#0E9B74' },
          600: { value: '#0B7D5F' },
          700: { value: '#0A604A' },
          800: { value: '#0C4A3C' },
          900: { value: '#08322A' },
        },
        neutral: {
          0: { value: '#FFFFFF' },
          25: { value: '#FBFDFC' },
          50: { value: '#F5F8F6' },
          100: { value: '#EBF0ED' },
          200: { value: '#DBE4E0' },
          300: { value: '#C2CECA' },
          400: { value: '#94A39D' },
          500: { value: '#697771' },
          600: { value: '#4D5A55' },
          700: { value: '#39443F' },
          800: { value: '#28312D' },
          900: { value: '#161D1A' },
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
        bg: {
          value: { base: '{colors.neutral.900}', _light: '{colors.neutral.25}' },
        },
        bgAlt: {
          value: { base: '{colors.green.900}', _light: '{colors.neutral.100}' },
        },
        surface: {
          value: { base: '{colors.neutral.800}', _light: '{colors.neutral.0}' },
        },
        text: {
          value: { base: '{colors.neutral.50}', _light: '{colors.neutral.900}' },
        },
        textMuted: {
          value: { base: '{colors.neutral.300}', _light: '{colors.neutral.600}' },
        },
        textFaint: {
          value: { base: '{colors.neutral.400}', _light: '{colors.neutral.500}' },
        },
        accent: {
          value: { base: '{colors.green.400}', _light: '{colors.green.700}' },
        },
        accentText: {
          value: { base: '{colors.neutral.900}', _light: '{colors.neutral.0}' },
        },
        accentAlt: {
          value: { base: '{colors.green.300}', _light: '{colors.green.400}' },
        },
        border: {
          value: { base: '{colors.neutral.700}', _light: '{colors.neutral.200}' },
        },
        borderStrong: {
          value: { base: '{colors.neutral.500}', _light: '{colors.neutral.500}' },
        },
        field: {
          value: { base: '{colors.green.800}', _light: '{colors.green.800}' },
        },
        fieldInk: {
          value: { base: '{colors.neutral.50}', _light: '{colors.neutral.50}' },
        },
        fieldInkMuted: {
          value: { base: '{colors.green.200}', _light: '{colors.green.200}' },
        },
        fieldBorder: {
          value: { base: '{colors.green.600}', _light: '{colors.green.600}' },
        },
      },
    },
  },
})