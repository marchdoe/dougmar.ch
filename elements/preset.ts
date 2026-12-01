import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',

  globalCss: {
    '*': {
      boxSizing: 'border-box',
    },
    body: {
      background: 'bg',
      color: 'text',
      margin: 0,
      fontKerning: 'normal',
      fontFeatureSettings: '"kern", "liga"',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      textRendering: 'optimizeLegibility',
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
  },

  conditions: {
    _light: '[data-theme="light"] &',
    _dark: '[data-theme="dark"] &',
    _hover: '&:hover',
  },

  theme: {
    tokens: {
      colors: {
        terracotta: {
          50: { value: '#FCEADF' },
          100: { value: '#F8D3BD' },
          200: { value: '#F1B08C' },
          300: { value: '#E78C5E' },
          400: { value: '#DA6F3D' },
          500: { value: '#C95B2C' },
          600: { value: '#B04E24' },
          700: { value: '#8A3C1A' },
          800: { value: '#642B13' },
          900: { value: '#431C0C' },
        },
        indigo: {
          50: { value: '#ECEBF7' },
          100: { value: '#D7D5EF' },
          200: { value: '#B0AEE0' },
          300: { value: '#8886CD' },
          400: { value: '#615FB6' },
          500: { value: '#47459C' },
          600: { value: '#393781' },
          700: { value: '#2D2B65' },
          800: { value: '#211F49' },
          900: { value: '#15142F' },
        },
        bone: {
          50: { value: '#FAF4EC' },
          100: { value: '#F3E8DA' },
          200: { value: '#E7D5C1' },
          300: { value: '#D2BA9F' },
          400: { value: '#B1967A' },
          500: { value: '#8A7057' },
          600: { value: '#68513E' },
          700: { value: '#4B3A2B' },
          800: { value: '#31251B' },
          900: { value: '#1C140D' },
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
          value: { base: '{colors.bone.900}', _light: '{colors.bone.50}' },
        },
        bgAlt: {
          value: { base: '{colors.bone.800}', _light: '{colors.bone.100}' },
        },
        surface: {
          value: { base: '#31251B', _light: '#FFFCF6' },
        },
        text: {
          value: { base: '#FAF0E3', _light: '#2A1E14' },
        },
        textMuted: {
          value: { base: '{colors.bone.300}', _light: '{colors.bone.600}' },
        },
        textFaint: {
          value: { base: '{colors.bone.400}', _light: '{colors.bone.500}' },
        },
        accent: {
          value: { base: '{colors.indigo.300}', _light: '{colors.indigo.500}' },
        },
        accentText: {
          value: { base: '{colors.indigo.900}', _light: '#FDF3EC' },
        },
        accentAlt: {
          value: { base: '{colors.indigo.400}', _light: '{colors.indigo.400}' },
        },
        border: {
          value: { base: '#3C2C1F', _light: '{colors.bone.200}' },
        },
        borderStrong: {
          value: { base: '{colors.bone.600}', _light: '{colors.terracotta.700}' },
        },
        field: {
          value: { base: '{colors.terracotta.600}', _light: '{colors.terracotta.600}' },
        },
        fieldInk: {
          value: { base: '#FDF3EC', _light: '#FDF3EC' },
        },
        fieldInkMuted: {
          value: { base: '#F4CEB8', _light: '#F4CEB8' },
        },
        fieldBorder: {
          value: { base: '#D97A52', _light: '#D97A52' },
        },
      },
    },
  },
})