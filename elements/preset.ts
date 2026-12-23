import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  conditions: {
    extend: {
      _light: '[data-theme=light] &, .light &',
      _dark: '[data-theme=dark] &, .dark &',
      _hover: '&:is(:hover, [data-hover])',
    },
  },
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
      textDecoration: 'none',
      _hover: { color: 'accent' },
    },
    'h1, h2, h3, h4': {
      color: 'text',
      lineHeight: '1',
    },
    '::selection': {
      background: 'accent',
      color: 'accentText',
    },
  },
  theme: {
    tokens: {
      colors: {
        canary: {
          50: { value: '#FFFBE0' },
          100: { value: '#FDF4B8' },
          200: { value: '#F9EA8F' },
          300: { value: '#F4E06A' },
          400: { value: '#E9CF3F' },
          500: { value: '#D9BC1E' },
          600: { value: '#B39812' },
          700: { value: '#87720E' },
          800: { value: '#5C4E0B' },
          900: { value: '#3A3107' },
        },
        press: {
          50: { value: '#FCE9E9' },
          100: { value: '#F6C4C6' },
          200: { value: '#EC8D92' },
          300: { value: '#DD5A62' },
          400: { value: '#C9303A' },
          500: { value: '#A8151F' },
          600: { value: '#8C1119' },
          700: { value: '#6A0D13' },
          800: { value: '#4C090E' },
          900: { value: '#300609' },
        },
        ink: {
          50: { value: '#F5F2E6' },
          100: { value: '#E2DDC8' },
          200: { value: '#C4BC9C' },
          300: { value: '#A39A76' },
          400: { value: '#857B57' },
          500: { value: '#6A6244' },
          600: { value: '#4F4930' },
          700: { value: '#3A3522' },
          800: { value: '#26231A' },
          900: { value: '#17150F' },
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
        bg: { value: '{colors.canary.300}' },
        bgAlt: { value: '{colors.canary.100}' },
        surface: { value: '{colors.canary.50}' },
        text: { value: '{colors.ink.900}' },
        textMuted: { value: '{colors.ink.700}' },
        textFaint: { value: '{colors.ink.600}' },
        accent: { value: '{colors.press.500}' },
        accentText: { value: '{colors.canary.50}' },
        accentAlt: { value: '{colors.press.700}' },
        border: { value: '{colors.ink.500}' },
        borderStrong: { value: '{colors.ink.900}' },
        field: { value: '{colors.ink.900}' },
        fieldInk: { value: '{colors.canary.300}' },
        fieldInkMuted: { value: '{colors.canary.500}' },
        fieldBorder: { value: '{colors.ink.500}' },
      },
    },
  },
})