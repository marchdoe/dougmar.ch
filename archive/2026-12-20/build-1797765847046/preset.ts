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
      textUnderlineOffset: '4px',
      _hover: { color: 'accentAlt' },
    },
    'h1, h2, h3, h4': {
      color: 'inherit',
      fontWeight: '300',
      letterSpacing: '-0.02em',
    },
    '::selection': {
      background: 'accent',
      color: 'accentText',
    },
  },
  conditions: {
    extend: {
      light: '[data-color-mode=light] &',
      dark: '[data-color-mode=dark] &',
      hover: '&:is(:hover, [data-hover])',
    },
  },
  theme: {
    extend: {
      tokens: {
        colors: {
          fir: {
            50: { value: '#eef3ea' },
            100: { value: '#d6e3cd' },
            200: { value: '#8fb27f' },
            300: { value: '#6a9157' },
            400: { value: '#4a7238' },
            500: { value: '#355a27' },
            600: { value: '#2f4f22' },
            700: { value: '#29461d' },
            800: { value: '#1f3716' },
            900: { value: '#172a10' },
          },
          coral: {
            50: { value: '#fff1ed' },
            100: { value: '#ffd9d0' },
            200: { value: '#ffb8a8' },
            300: { value: '#ff9580' },
            400: { value: '#ff7357' },
            500: { value: '#f2553a' },
            600: { value: '#d43f27' },
            700: { value: '#a8301e' },
            800: { value: '#7a2316' },
            900: { value: '#4d160e' },
          },
          frost: {
            50: { value: '#f3f5ee' },
            100: { value: '#e4e9dc' },
            200: { value: '#cdd6c3' },
            300: { value: '#aab7a0' },
            400: { value: '#879779' },
            500: { value: '#65765a' },
            600: { value: '#4a5a40' },
            700: { value: '#36432f' },
            800: { value: '#242d1f' },
            900: { value: '#151b12' },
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
          bg: { value: '{colors.fir.900}' },
          bgAlt: { value: '{colors.fir.800}' },
          surface: { value: '{colors.fir.700}' },
          text: { value: '{colors.frost.50}' },
          textMuted: { value: '{colors.frost.200}' },
          textFaint: { value: '{colors.frost.300}' },
          accent: { value: '{colors.coral.400}' },
          accentText: { value: '{colors.fir.900}' },
          accentAlt: { value: '{colors.coral.300}' },
          border: { value: '{colors.fir.500}' },
          borderStrong: { value: '{colors.frost.300}' },
          field: { value: '{colors.frost.50}' },
          fieldInk: { value: '{colors.fir.900}' },
          fieldInkMuted: { value: '{colors.fir.600}' },
          fieldBorder: { value: '{colors.fir.200}' },
        },
      },
    },
  },
})