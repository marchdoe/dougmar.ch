import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  globalCss: {
    '*': {
      boxSizing: 'border-box',
    },
    html: {
      WebkitTextSizeAdjust: '100%',
    },
    body: {
      background: 'bg',
      color: 'text',
      margin: '0',
      padding: '0',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      textRendering: 'optimizeLegibility',
      fontKerning: 'normal',
      fontVariantNumeric: 'tabular-nums',
    },
    'h1, h2, h3, h4, h5, h6': {
      margin: '0',
      fontWeight: 'inherit',
      textWrap: 'balance',
    },
    h1: {
      textWrap: 'balance',
    },
    'p, li, blockquote': {
      textWrap: 'pretty',
    },
    a: {
      color: 'inherit',
      textDecoration: 'none',
    },
    'a:hover': {
      color: 'accent',
    },
    ':focus-visible': {
      outline: '2px solid',
      outlineColor: 'accent',
      outlineOffset: '2px',
    },
  },
  conditions: {
    _light: '@media (prefers-color-scheme: light)',
    _dark: '@media (prefers-color-scheme: dark)',
    _hover: '&:hover',
  },
  theme: {
    tokens: {
      colors: {
        magenta: {
          50: { value: '#FDEBF4' },
          100: { value: '#FBD3E6' },
          200: { value: '#F5A6C9' },
          300: { value: '#EC6FA8' },
          400: { value: '#DC3B86' },
          500: { value: '#C11C72' },
          600: { value: '#A81862' },
          700: { value: '#880E4F' },
          800: { value: '#6A0A3D' },
          900: { value: '#4A0629' },
        },
        neutral: {
          50: { value: '#FBF7FA' },
          100: { value: '#F4ECF1' },
          200: { value: '#E7D9E2' },
          300: { value: '#D2BECB' },
          400: { value: '#AC95A3' },
          500: { value: '#7A6771' },
          600: { value: '#574650' },
          700: { value: '#3D2E37' },
          800: { value: '#281C24' },
          900: { value: '#180F15' },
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
          value: { base: '{colors.neutral.50}', _dark: '{colors.neutral.900}' },
        },
        bgAlt: {
          value: { base: '{colors.neutral.100}', _dark: '{colors.neutral.800}' },
        },
        surface: {
          value: { base: '#FFFFFF', _dark: '{colors.neutral.800}' },
        },
        text: {
          value: { base: '{colors.neutral.900}', _dark: '{colors.neutral.50}' },
        },
        textMuted: {
          value: { base: '{colors.neutral.600}', _dark: '{colors.neutral.300}' },
        },
        textFaint: {
          value: { base: '{colors.neutral.500}', _dark: '{colors.neutral.400}' },
        },
        accent: {
          value: { base: '{colors.magenta.500}', _dark: '{colors.magenta.400}' },
        },
        accentText: {
          value: { base: '#FFFFFF', _dark: '#FFFFFF' },
        },
        accentAlt: {
          value: { base: '{colors.magenta.300}', _dark: '{colors.magenta.200}' },
        },
        border: {
          value: { base: '{colors.neutral.200}', _dark: '{colors.neutral.700}' },
        },
        borderStrong: {
          value: { base: '{colors.neutral.400}', _dark: '{colors.neutral.600}' },
        },
        field: {
          value: { base: '{colors.magenta.600}', _dark: '{colors.magenta.600}' },
        },
        fieldInk: {
          value: { base: '#FFFFFF', _dark: '#FFFFFF' },
        },
        fieldInkMuted: {
          value: { base: '{colors.magenta.50}', _dark: '{colors.magenta.50}' },
        },
        fieldBorder: {
          value: { base: '{colors.magenta.300}', _dark: '{colors.magenta.300}' },
        },
      },
    },
  },
})