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
      textDecoration: 'none',
      transition: 'color 120ms ease',
    },
    'a:hover': {
      color: 'accentText',
    },
    'h1, h2, h3, h4': {
      color: 'inherit',
      lineHeight: '1',
      letterSpacing: '-0.02em',
    },
    '::selection': {
      background: 'accent',
      color: 'accentText',
    },
  },
  conditions: {
    extend: {
      light: '[data-theme=light] &, .light &',
      dark: '[data-theme=dark] &, .dark &',
      hover: '&:is(:hover, [data-hover])',
    },
  },
  theme: {
    tokens: {
      colors: {
        orange: {
          50: { value: '#FFF3EA' },
          100: { value: '#FFE2CC' },
          200: { value: '#FFC49C' },
          300: { value: '#FFA36B' },
          400: { value: '#F8853F' },
          500: { value: '#F26A21' },
          600: { value: '#D45210' },
          700: { value: '#A83E0C' },
          800: { value: '#7A2D0B' },
          900: { value: '#3F1B0A' },
        },
        blue: {
          50: { value: '#EEF1FC' },
          100: { value: '#D7DEF8' },
          200: { value: '#B9C5F5' },
          300: { value: '#8C9FEB' },
          400: { value: '#5C76DC' },
          500: { value: '#1F3FB8' },
          600: { value: '#1A35A0' },
          700: { value: '#142A80' },
          800: { value: '#0F2060' },
          900: { value: '#0A1540' },
        },
        vinyl: {
          50: { value: '#FBF5EC' },
          100: { value: '#F8EEDF' },
          200: { value: '#E9DCCB' },
          300: { value: '#CDBBA6' },
          400: { value: '#A08B76' },
          500: { value: '#74624F' },
          600: { value: '#4F4136' },
          700: { value: '#342A23' },
          800: { value: '#221B17' },
          900: { value: '#161210' },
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
        bg: { value: '{colors.orange.500}' },
        bgAlt: { value: '{colors.vinyl.100}' },
        surface: { value: '{colors.vinyl.200}' },
        text: { value: '{colors.vinyl.900}' },
        textMuted: { value: '{colors.orange.900}' },
        textFaint: { value: '{colors.vinyl.700}' },
        accent: { value: '{colors.blue.500}' },
        accentText: { value: '{colors.vinyl.50}' },
        accentAlt: { value: '{colors.blue.200}' },
        border: { value: '{colors.vinyl.700}' },
        borderStrong: { value: '{colors.vinyl.900}' },
        field: { value: '{colors.vinyl.900}' },
        fieldInk: { value: '{colors.vinyl.100}' },
        fieldInkMuted: { value: '{colors.vinyl.300}' },
        fieldBorder: { value: '{colors.vinyl.700}' },
      },
    },
  },
})