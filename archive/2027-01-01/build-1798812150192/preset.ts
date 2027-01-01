import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  globalCss: {
    body: {
      background: 'bg',
      color: 'text',
      WebkitFontSmoothing: 'antialiased',
    },
    a: {
      color: 'inherit',
      textDecoration: 'none',
    },
    'a:focus-visible': {
      outline: '3px solid currentColor',
      outlineOffset: '-6px',
    },
    'h1, h2, h3, h4': {
      color: 'inherit',
      fontWeight: '400',
    },
    p: {
      textWrap: 'pretty',
    },
  },
  conditions: {
    light: '[data-color-mode=light] &, .light &',
    dark: '[data-color-mode=dark] &, .dark &',
    hover: '&:is(:hover, [data-hover])',
  },
  theme: {
    tokens: {
      colors: {
        white: { value: '#FFFFFF' },
        teal: {
          50: { value: '#E8FBF9' },
          100: { value: '#C9F6F1' },
          200: { value: '#9DEDE6' },
          300: { value: '#66DED5' },
          400: { value: '#2FCFC5' },
          500: { value: '#1FB0A7' },
          600: { value: '#158A83' },
          700: { value: '#0F6A65' },
          800: { value: '#0A4B49' },
          900: { value: '#073634' },
        },
        red: {
          50: { value: '#FDECEF' },
          100: { value: '#FACDD4' },
          200: { value: '#F39BA8' },
          300: { value: '#EA6678' },
          400: { value: '#DC354D' },
          500: { value: '#D11E39' },
          600: { value: '#C4122F' },
          700: { value: '#9E0D25' },
          800: { value: '#760A1C' },
          900: { value: '#4D0612' },
        },
        ink: {
          50: { value: '#F1F6F6' },
          100: { value: '#DCE7E7' },
          200: { value: '#B8CCCC' },
          300: { value: '#8CA9A9' },
          400: { value: '#628484' },
          500: { value: '#456666' },
          600: { value: '#2F4D4D' },
          700: { value: '#1D3B3B' },
          800: { value: '#0E2A2B' },
          900: { value: '#04191A' },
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
        bg: { value: '{colors.teal.400}' },
        bgAlt: { value: '{colors.teal.100}' },
        surface: { value: '{colors.white}' },
        text: { value: '{colors.ink.900}' },
        textMuted: { value: '{colors.teal.900}' },
        textFaint: { value: '{colors.teal.800}' },
        accent: { value: '{colors.red.600}' },
        accentText: { value: '{colors.white}' },
        accentAlt: { value: '{colors.red.700}' },
        border: { value: '{colors.teal.700}' },
        borderStrong: { value: '{colors.ink.900}' },
        field: { value: '{colors.ink.900}' },
        fieldInk: { value: '{colors.teal.300}' },
        fieldInkMuted: { value: '{colors.teal.200}' },
        fieldBorder: { value: '{colors.ink.600}' },
      },
    },
  },
})