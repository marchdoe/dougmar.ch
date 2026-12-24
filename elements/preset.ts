import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  globalCss: {
    'html, body': {
      background: 'bg',
      color: 'text',
    },
    body: {
      lineHeight: '1.55',
      WebkitFontSmoothing: 'antialiased',
    },
    a: {
      color: 'inherit',
      textDecorationColor: 'accent',
      textUnderlineOffset: '0.18em',
      _hover: { color: 'accent' },
    },
    'h1, h2, h3, h4': {
      color: 'text',
      margin: '0',
    },
    '::selection': {
      background: 'accent',
      color: 'accentText',
    },
  },
  conditions: {
    light: '[data-theme=light] &, .light &',
    dark: '[data-theme=dark] &, .dark &',
    hover: '&:is(:hover, [data-hover])',
  },
  theme: {
    tokens: {
      colors: {
        white: { value: '#FFFFFF' },
        sage: {
          50: { value: '#F1F3E8' },
          100: { value: '#E6EBD6' },
          200: { value: '#D2D9BF' },
          300: { value: '#C3CAAA' },
          400: { value: '#9CA484' },
          500: { value: '#7E8766' },
          600: { value: '#636B4E' },
          700: { value: '#4A513A' },
          800: { value: '#353B29' },
          900: { value: '#23281B' },
        },
        olive: {
          50: { value: '#F4F4EE' },
          100: { value: '#E6EAD8' },
          200: { value: '#C9CCB6' },
          300: { value: '#B7BC9F' },
          400: { value: '#8A8E72' },
          500: { value: '#6A6E4F' },
          600: { value: '#565B47' },
          700: { value: '#45493A' },
          800: { value: '#2F3320' },
          900: { value: '#1F2216' },
        },
        pencil: {
          50: { value: '#FBEDEB' },
          100: { value: '#F4D2CE' },
          200: { value: '#E8A69E' },
          300: { value: '#D9766B' },
          400: { value: '#C84B3E' },
          500: { value: '#B83427' },
          600: { value: '#A8261B' },
          700: { value: '#8A1F16' },
          800: { value: '#6B1811' },
          900: { value: '#4D110C' },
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
        bg: { value: '{colors.sage.200}' },
        bgAlt: { value: '{colors.sage.100}' },
        surface: { value: '{colors.sage.50}' },
        text: { value: '{colors.olive.900}' },
        textMuted: { value: '{colors.olive.700}' },
        textFaint: { value: '{colors.olive.600}' },
        accent: { value: '{colors.pencil.600}' },
        accentText: { value: '{colors.white}' },
        accentAlt: { value: '{colors.pencil.800}' },
        border: { value: '{colors.sage.400}' },
        borderStrong: { value: '{colors.olive.900}' },
        field: { value: '{colors.olive.800}' },
        fieldInk: { value: '{colors.olive.100}' },
        fieldInkMuted: { value: '{colors.olive.300}' },
        fieldBorder: { value: '{colors.olive.500}' },
      },
    },
  },
})