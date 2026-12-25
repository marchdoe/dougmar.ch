import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  globalCss: {
    body: {
      background: 'bg',
      color: 'text',
      margin: '0',
    },
    a: {
      color: 'inherit',
      textDecoration: 'none',
      _focusVisible: {
        outline: '3px solid',
        outlineColor: 'borderStrong',
        outlineOffset: '4px',
      },
    },
    'h1, h2, h3, h4': {
      color: 'inherit',
      margin: '0',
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
        green: {
          50: { value: '#eef8f2' },
          100: { value: '#d3eddf' },
          200: { value: '#b8e4cd' },
          300: { value: '#74c299' },
          400: { value: '#3da470' },
          500: { value: '#12854f' },
          600: { value: '#006a3d' },
          700: { value: '#00542f' },
          800: { value: '#003d22' },
          900: { value: '#022718' },
        },
        red: {
          50: { value: '#fef0f0' },
          100: { value: '#fcd9da' },
          200: { value: '#f7aeb2' },
          300: { value: '#ef7a82' },
          400: { value: '#e34455' },
          500: { value: '#cf1230' },
          600: { value: '#b10d28' },
          700: { value: '#930a20' },
          800: { value: '#700718' },
          900: { value: '#480410' },
        },
        tissue: {
          50: { value: '#fdfbf6' },
          100: { value: '#f7f3ea' },
          200: { value: '#eae5d8' },
          300: { value: '#d3cdbe' },
          400: { value: '#ada897' },
          500: { value: '#857f70' },
          600: { value: '#625e52' },
          700: { value: '#48453c' },
          800: { value: '#302e28' },
          900: { value: '#1c1b17' },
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
        bg: { value: '{colors.green.600}' },
        bgAlt: { value: '{colors.green.800}' },
        surface: { value: '{colors.green.700}' },
        text: { value: '{colors.tissue.50}' },
        textMuted: { value: '{colors.green.100}' },
        textFaint: { value: '{colors.green.200}' },
        accent: { value: '{colors.red.500}' },
        accentText: { value: '{colors.tissue.50}' },
        accentAlt: { value: '{colors.red.700}' },
        border: { value: '{colors.green.400}' },
        borderStrong: { value: '{colors.tissue.50}' },
        field: { value: '{colors.tissue.100}' },
        fieldInk: { value: '{colors.green.900}' },
        fieldInkMuted: { value: '{colors.tissue.700}' },
        fieldBorder: { value: '{colors.tissue.300}' },
      },
    },
  },
})