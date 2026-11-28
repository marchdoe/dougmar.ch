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
      fontKerning: 'normal',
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
      textWrap: 'pretty',
    },
    a: {
      color: 'inherit',
      textDecoration: 'none',
      transition: 'color 120ms ease',
      _hover: {
        color: 'accent',
      },
    },
    '::selection': {
      background: 'accent',
      color: 'accentText',
    },
  },
  conditions: {
    light: '[data-theme="light"] &',
    dark: '[data-theme="dark"] &',
    hover: '&:hover',
  },
  theme: {
    tokens: {
      colors: {
        olive: {
          50: { value: '#f6f7ea' },
          100: { value: '#e9edc6' },
          200: { value: '#d4dc94' },
          300: { value: '#bcc862' },
          400: { value: '#a0b03c' },
          500: { value: '#83922d' },
          600: { value: '#677524' },
          700: { value: '#4e591c' },
          800: { value: '#373f15' },
          900: { value: '#23280d' },
        },
        saffron: {
          50: { value: '#fdf6e3' },
          100: { value: '#fbe9bb' },
          200: { value: '#f6dd95' },
          300: { value: '#f4ce6b' },
          400: { value: '#ecba3f' },
          500: { value: '#e3a81f' },
          600: { value: '#b2800f' },
          700: { value: '#946a0a' },
          800: { value: '#6f4f08' },
          900: { value: '#4a3505' },
        },
        neutral: {
          50: { value: '#f8f8f2' },
          100: { value: '#eeeee4' },
          200: { value: '#dcdccf' },
          300: { value: '#c0c0b0' },
          400: { value: '#9b9c88' },
          500: { value: '#767664' },
          600: { value: '#5a5a4c' },
          700: { value: '#42423a' },
          800: { value: '#2d2d27' },
          900: { value: '#1a1a15' },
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
          value: { base: '{colors.olive.800}', _light: '{colors.olive.100}' },
        },
        bgAlt: {
          value: { base: '{colors.olive.900}', _light: '{colors.olive.200}' },
        },
        surface: {
          value: { base: '{colors.olive.700}', _light: '{colors.olive.50}' },
        },
        text: {
          value: { base: '{colors.olive.50}', _light: '{colors.olive.900}' },
        },
        textMuted: {
          value: { base: '{colors.olive.200}', _light: '{colors.olive.800}' },
        },
        textFaint: {
          value: { base: '{colors.olive.300}', _light: '{colors.olive.700}' },
        },
        accent: {
          value: { base: '{colors.saffron.500}', _light: '{colors.saffron.700}' },
        },
        accentText: {
          value: { base: '{colors.olive.900}', _light: '{colors.olive.900}' },
        },
        accentAlt: {
          value: { base: '{colors.saffron.200}', _light: '{colors.saffron.500}' },
        },
        border: {
          value: { base: '{colors.olive.600}', _light: '{colors.olive.300}' },
        },
        borderStrong: {
          value: { base: '{colors.olive.400}', _light: '{colors.olive.500}' },
        },
        field: {
          value: { base: '{colors.saffron.500}', _light: '{colors.saffron.500}' },
        },
        fieldInk: {
          value: { base: '{colors.olive.900}', _light: '{colors.olive.900}' },
        },
        fieldInkMuted: {
          value: { base: '{colors.olive.700}', _light: '{colors.olive.700}' },
        },
        fieldBorder: {
          value: { base: '{colors.olive.800}', _light: '{colors.olive.800}' },
        },
      },
    },
  },
})