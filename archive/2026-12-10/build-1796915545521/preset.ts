import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  globalCss: {
    '*': { boxSizing: 'border-box' },
    html: { WebkitTextSizeAdjust: '100%' },
    body: {
      background: 'bg',
      color: 'text',
      fontKerning: 'normal',
      fontFeatureSettings: '"kern" 1',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      textRendering: 'optimizeLegibility',
    },
    a: {
      color: 'accent',
      textDecoration: 'none',
    },
    'a:hover': {
      color: 'accentAlt',
      textDecoration: 'underline',
      textUnderlineOffset: '0.18em',
    },
    'h1, h2, h3, h4, h5, h6': {
      margin: 0,
      fontWeight: 'inherit',
      textWrap: 'balance',
    },
    'p': {
      textWrap: 'pretty',
    },
    'p, li, blockquote': {
      maxWidth: '66ch',
    },
    'figure': { margin: 0 },
    'blockquote': { margin: 0 },
  },
  conditions: {
    _light: '[data-theme="light"] &',
    _dark: '[data-theme="dark"] &',
    _hover: '&:is(:hover, [data-hover])',
  },
  theme: {
    tokens: {
      colors: {
        neutral: {
          50: { value: '#F4F8F7' },
          100: { value: '#E7EFEE' },
          200: { value: '#CFDDDB' },
          300: { value: '#AEC1BF' },
          400: { value: '#809996' },
          500: { value: '#5E7876' },
          600: { value: '#47605E' },
          700: { value: '#35504E' },
          800: { value: '#223A39' },
          900: { value: '#122524' },
        },
        teal: {
          50: { value: '#E6FAF7' },
          100: { value: '#C3F3EC' },
          200: { value: '#96E9DF' },
          300: { value: '#5FDACD' },
          400: { value: '#2FC4B7' },
          500: { value: '#14A79B' },
          600: { value: '#0C8880' },
          700: { value: '#0B6D67' },
          800: { value: '#0C5551' },
          900: { value: '#0A3E3B' },
        },
      },
      radii: {
        none: { value: '0' },
        sm: { value: '2px' },
        md: { value: '6px' },
        lg: { value: '12px' },
        full: { value: '9999px' },
      },
    },
    semanticTokens: {
      colors: {
        bg: { value: '{colors.neutral.50}' },
        bgAlt: { value: '{colors.teal.50}' },
        surface: { value: '#FFFFFF' },
        text: { value: '{colors.neutral.900}' },
        textMuted: { value: '{colors.neutral.700}' },
        textFaint: { value: '{colors.neutral.600}' },
        accent: { value: '{colors.teal.700}' },
        accentText: { value: '{colors.teal.50}' },
        accentAlt: { value: '{colors.teal.500}' },
        border: { value: '{colors.neutral.200}' },
        borderStrong: { value: '{colors.neutral.500}' },
        field: { value: '{colors.teal.900}' },
        fieldInk: { value: '{colors.teal.50}' },
        fieldInkMuted: { value: '{colors.teal.200}' },
        fieldBorder: { value: '{colors.teal.500}' },
      },
    },
  },
})