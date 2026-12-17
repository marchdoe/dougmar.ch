import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  globalCss: {
    'html, body': {
      background: 'bg',
      color: 'text',
      lineHeight: '1.55',
      WebkitFontSmoothing: 'antialiased',
    },
    a: {
      color: 'inherit',
      textDecoration: 'none',
      transition: 'color 120ms ease, background-color 120ms ease',
    },
    'a:hover': {
      color: 'accent',
    },
    'h1, h2, h3, h4': {
      color: 'text',
      fontStyle: 'italic',
      textWrap: 'balance',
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
    extend: {
      tokens: {
        colors: {
          teal: {
            50: { value: '#E6F3F2' },
            100: { value: '#C2E2DE' },
            200: { value: '#A3CFCB' },
            300: { value: '#6FAFAD' },
            400: { value: '#2E7A7F' },
            500: { value: '#157078' },
            600: { value: '#0E5A60' },
            700: { value: '#0A4449' },
            800: { value: '#0A2E31' },
            900: { value: '#061C1E' },
          },
          gold: {
            50: { value: '#FEF8E7' },
            100: { value: '#FDEDC2' },
            200: { value: '#FBE09A' },
            300: { value: '#FAD77F' },
            400: { value: '#F7C548' },
            500: { value: '#E0A52A' },
            600: { value: '#B9841C' },
            700: { value: '#8E6314' },
            800: { value: '#63450E' },
            900: { value: '#3A2808' },
          },
          paper: {
            50: { value: '#FBF8F2' },
            100: { value: '#F2EBDD' },
            200: { value: '#E3D8C4' },
            300: { value: '#CBBDA4' },
            400: { value: '#A8997F' },
            500: { value: '#85775F' },
            600: { value: '#66594A' },
            700: { value: '#4A4036' },
            800: { value: '#2F2923' },
            900: { value: '#1A1612' },
          },
          sea: {
            50: { value: '#F5F8F8' },
            100: { value: '#E1E9E9' },
            200: { value: '#C3D2D2' },
            300: { value: '#9DB4B5' },
            400: { value: '#6F8F91' },
            500: { value: '#4F7375' },
            600: { value: '#3D6266' },
            700: { value: '#2C4A4D' },
            800: { value: '#1C3335' },
            900: { value: '#0F1E20' },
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
          bg: { value: '{colors.teal.600}' },
          bgAlt: { value: '{colors.teal.700}' },
          surface: { value: '{colors.teal.800}' },
          text: { value: '{colors.paper.100}' },
          textMuted: { value: '{colors.teal.100}' },
          textFaint: { value: '{colors.teal.200}' },
          accent: { value: '{colors.gold.400}' },
          accentText: { value: '{colors.teal.800}' },
          accentAlt: { value: '{colors.gold.300}' },
          border: { value: '{colors.teal.400}' },
          borderStrong: { value: '{colors.paper.100}' },
          field: { value: '{colors.paper.100}' },
          fieldInk: { value: '{colors.teal.800}' },
          fieldInkMuted: { value: '{colors.sea.600}' },
          fieldBorder: { value: '{colors.teal.600}' },
        },
      },
    },
  },
})