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
      _hover: { color: 'accent' },
    },
    'h1, h2, h3': {
      color: 'text',
      lineHeight: '1',
      letterSpacing: '-0.015em',
    },
    '::selection': {
      background: 'accent',
      color: 'accentText',
    },
  },
  conditions: {
    extend: {
      _light: '[data-theme=light] &, .light &',
      _dark: '[data-theme=dark] &, .dark &',
      _hover: '&:is(:hover, [data-hover])',
    },
  },
  theme: {
    tokens: {
      colors: {
        rose: {
          50: { value: '#FFF1F4' },
          100: { value: '#FCC6D3' },
          200: { value: '#F6A3B8' },
          300: { value: '#EE7F9C' },
          400: { value: '#DD5A80' },
          500: { value: '#C23E66' },
          600: { value: '#9A2A4E' },
          700: { value: '#6E1D38' },
          800: { value: '#3D0C1F' },
          900: { value: '#26070F' },
        },
        ink: {
          50: { value: '#EEF0FB' },
          100: { value: '#CDD3F3' },
          200: { value: '#A3AEE8' },
          300: { value: '#7484D6' },
          400: { value: '#4A5CC2' },
          500: { value: '#3346AE' },
          600: { value: '#213296' },
          700: { value: '#1A2777' },
          800: { value: '#131C57' },
          900: { value: '#0C1238' },
        },
        plum: {
          50: { value: '#FAF6F7' },
          100: { value: '#EDE4E7' },
          200: { value: '#D6C8CD' },
          300: { value: '#B5A2A9' },
          400: { value: '#8F7880' },
          500: { value: '#6B555D' },
          600: { value: '#4D3A41' },
          700: { value: '#33242A' },
          800: { value: '#241A1D' },
          900: { value: '#1A1013' },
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
        bg: { value: '{colors.rose.200}' },
        bgAlt: { value: '{colors.rose.100}' },
        surface: { value: '{colors.rose.50}' },
        text: { value: '{colors.plum.900}' },
        textMuted: { value: '{colors.rose.800}' },
        textFaint: { value: '{colors.rose.700}' },
        accent: { value: '{colors.ink.600}' },
        accentText: { value: '{colors.rose.50}' },
        accentAlt: { value: '{colors.ink.800}' },
        border: { value: '{colors.rose.600}' },
        borderStrong: { value: '{colors.plum.900}' },
        field: { value: '{colors.rose.50}' },
        fieldInk: { value: '{colors.plum.900}' },
        fieldInkMuted: { value: '{colors.rose.700}' },
        fieldBorder: { value: '{colors.plum.900}' },
      },
    },
  },
})