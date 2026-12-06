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
      fontKerning: 'normal',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      textRendering: 'optimizeLegibility',
    },
    'h1, h2, h3, h4, h5, h6': {
      margin: '0',
      fontWeight: 'inherit',
      textWrap: 'balance',
    },
    'p, li, blockquote': {
      textWrap: 'pretty',
    },
    a: {
      color: 'accent',
      textDecoration: 'none',
    },
    'a:hover': {
      color: 'accentAlt',
    },
    'svg': {
      display: 'block',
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
        primary: {
          50: { value: '#F7FAE8' },
          100: { value: '#EEF4CF' },
          200: { value: '#DDE9A2' },
          300: { value: '#CCDE73' },
          400: { value: '#C0D650' },
          500: { value: '#AEC638' },
          600: { value: '#90A72B' },
          700: { value: '#6C7F20' },
          800: { value: '#495619' },
          900: { value: '#2B3210' },
        },
        neutral: {
          50: { value: '#EEF4F3' },
          100: { value: '#DBE6E4' },
          200: { value: '#BACBCA' },
          300: { value: '#92AAA9' },
          400: { value: '#688483' },
          500: { value: '#4B6665' },
          600: { value: '#395150' },
          700: { value: '#2A3E3D' },
          800: { value: '#182B2B' },
          900: { value: '#0C2022' },
        },
        accent: {
          50: { value: '#F7FAE8' },
          100: { value: '#EEF4CF' },
          200: { value: '#DDE9A2' },
          300: { value: '#CCDE73' },
          400: { value: '#C0D650' },
          500: { value: '#AEC638' },
          600: { value: '#90A72B' },
          700: { value: '#6C7F20' },
          800: { value: '#495619' },
          900: { value: '#2B3210' },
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
        bg: { value: { base: '{colors.neutral.900}', _light: '{colors.primary.50}' } },
        bgAlt: { value: { base: '{colors.neutral.800}', _light: '{colors.primary.100}' } },
        surface: { value: { base: '{colors.neutral.700}', _light: '{colors.neutral.50}' } },
        text: { value: { base: '{colors.neutral.50}', _light: '{colors.neutral.900}' } },
        textMuted: { value: { base: '{colors.neutral.200}', _light: '{colors.neutral.600}' } },
        textFaint: { value: { base: '{colors.neutral.400}', _light: '{colors.neutral.500}' } },
        accent: { value: { base: '{colors.primary.500}', _light: '{colors.primary.700}' } },
        accentText: { value: { base: '{colors.neutral.900}', _light: '{colors.primary.50}' } },
        accentAlt: { value: { base: '{colors.primary.400}', _light: '{colors.primary.800}' } },
        border: { value: { base: '{colors.neutral.700}', _light: '{colors.primary.200}' } },
        borderStrong: { value: { base: '{colors.neutral.500}', _light: '{colors.neutral.400}' } },
        field: { value: { base: '{colors.primary.400}', _light: '{colors.primary.400}' } },
        fieldInk: { value: { base: '{colors.neutral.900}', _light: '{colors.neutral.900}' } },
        fieldInkMuted: { value: { base: '{colors.neutral.700}', _light: '{colors.neutral.700}' } },
        fieldBorder: { value: { base: '{colors.primary.700}', _light: '{colors.primary.700}' } },
      },
    },
  },
})