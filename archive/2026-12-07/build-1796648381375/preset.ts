import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  globalCss: {
    '*, *::before, *::after': {
      boxSizing: 'border-box',
    },
    html: {
      WebkitTextSizeAdjust: '100%',
    },
    body: {
      background: 'bg',
      color: 'text',
      margin: '0',
      fontKerning: 'normal',
      textRendering: 'optimizeLegibility',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      fontOpticalSizing: 'auto',
    },
    'h1, h2, h3, h4, h5, h6': {
      margin: '0',
      fontWeight: 'inherit',
      textWrap: 'balance',
    },
    p: {
      margin: '0',
      textWrap: 'pretty',
    },
    'ul, ol': {
      margin: '0',
      padding: '0',
      listStyle: 'none',
    },
    a: {
      color: 'accent',
      textDecoration: 'none',
      transition: 'color 120ms ease',
    },
    'a:hover': {
      color: 'accentAlt',
    },
    'abbr': {
      fontVariantCaps: 'all-small-caps',
      textDecoration: 'none',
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
        cobalt: {
          50: { value: '#E7F2FB' },
          100: { value: '#C6E2F6' },
          200: { value: '#9CCEEF' },
          300: { value: '#6EB6E6' },
          400: { value: '#49A0DC' },
          500: { value: '#2E8FD6' },
          600: { value: '#2173B2' },
          700: { value: '#1A5B8C' },
          800: { value: '#15466A' },
          900: { value: '#113A58' },
        },
        slate: {
          50: { value: '#EEF2F7' },
          100: { value: '#DCE4EE' },
          200: { value: '#BDC9D9' },
          300: { value: '#9DADC2' },
          400: { value: '#8495AB' },
          500: { value: '#5E7089' },
          600: { value: '#47576E' },
          700: { value: '#313F53' },
          800: { value: '#1B2434' },
          900: { value: '#0B101A' },
        },
      },
      radii: {
        none: { value: '0' },
        sm: { value: '2px' },
        md: { value: '6px' },
        lg: { value: '10px' },
        full: { value: '9999px' },
      },
    },
    semanticTokens: {
      colors: {
        bg: { value: { base: '{colors.slate.900}' } },
        bgAlt: { value: { base: '#121A2A' } },
        surface: { value: { base: '{colors.slate.800}' } },
        text: { value: { base: '{colors.slate.50}' } },
        textMuted: { value: { base: '{colors.slate.300}' } },
        textFaint: { value: { base: '{colors.slate.400}' } },
        accent: { value: { base: '{colors.cobalt.500}' } },
        accentText: { value: { base: '{colors.slate.900}' } },
        accentAlt: { value: { base: '{colors.cobalt.300}' } },
        border: { value: { base: '{colors.slate.700}' } },
        borderStrong: { value: { base: '{colors.slate.500}' } },
        field: { value: { base: '{colors.cobalt.900}' } },
        fieldInk: { value: { base: '{colors.cobalt.50}' } },
        fieldInkMuted: { value: { base: '{colors.cobalt.200}' } },
        fieldBorder: { value: { base: '{colors.cobalt.600}' } },
      },
    },
  },
})