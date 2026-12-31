import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  globalCss: {
    body: {
      background: 'bg',
      color: 'text',
    },
    a: {
      color: 'inherit',
      textDecoration: 'none',
    },
    'h1, h2, h3, h4': {
      color: 'inherit',
      textWrap: 'balance',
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
        lime: {
          50: { value: '#F6FCDF' },
          100: { value: '#EDF9BF' },
          200: { value: '#E3F69A' },
          300: { value: '#D5F266' },
          400: { value: '#C4EC35' },
          500: { value: '#ABD125' },
          600: { value: '#8FB31C' },
          700: { value: '#6B8716' },
          800: { value: '#485B10' },
          900: { value: '#29340A' },
        },
        cobalt: {
          50: { value: '#EEF1FC' },
          100: { value: '#DCE3F5' },
          200: { value: '#B5C2EE' },
          300: { value: '#8499E2' },
          400: { value: '#5570D4' },
          500: { value: '#3150C6' },
          600: { value: '#1B37AE' },
          700: { value: '#142A8A' },
          800: { value: '#101F66' },
          900: { value: '#0B1544' },
        },
        ink: {
          50: { value: '#F2F4F8' },
          100: { value: '#DDE1EA' },
          200: { value: '#B9C0D0' },
          300: { value: '#8C96AE' },
          400: { value: '#626E89' },
          500: { value: '#3F4A5E' },
          600: { value: '#3A4570' },
          700: { value: '#2B3554' },
          800: { value: '#1B2443' },
          900: { value: '#0E1433' },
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
        bg: { value: '{colors.lime.400}' },
        bgAlt: { value: '{colors.lime.200}' },
        surface: { value: '{colors.lime.50}' },
        text: { value: '{colors.ink.900}' },
        textMuted: { value: '{colors.ink.700}' },
        textFaint: { value: '{colors.ink.500}' },
        accent: { value: '{colors.cobalt.600}' },
        accentText: { value: '{colors.lime.50}' },
        accentAlt: { value: '{colors.cobalt.700}' },
        border: { value: '{colors.lime.600}' },
        borderStrong: { value: '{colors.ink.900}' },
        field: { value: '{colors.ink.900}' },
        fieldInk: { value: '{colors.lime.400}' },
        fieldInkMuted: { value: '{colors.cobalt.100}' },
        fieldBorder: { value: '{colors.ink.600}' },
      },
    },
  },
})