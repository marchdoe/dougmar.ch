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
    'h1, h2, h3, h4': {
      color: 'text',
      letterSpacing: '-0.015em',
      lineHeight: '1',
    },
    '::selection': {
      background: 'field',
      color: 'fieldInk',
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
          white: { value: '#FFFFFF' },
          wings: {
            50: { value: '#FFE6E8' },
            100: { value: '#FFC7CC' },
            200: { value: '#FFA3AB' },
            300: { value: '#FF8A94' },
            400: { value: '#F0485A' },
            500: { value: '#DE1F3A' },
            600: { value: '#C8102E' },
            700: { value: '#A30C25' },
            800: { value: '#7D091C' },
            900: { value: '#520612' },
          },
          ash: {
            50: { value: '#F6F3F2' },
            100: { value: '#E5DFDD' },
            200: { value: '#B9AEAA' },
            300: { value: '#9E928E' },
            400: { value: '#968A86' },
            500: { value: '#756A67' },
            600: { value: '#594F4D' },
            700: { value: '#3E3634' },
            800: { value: '#272120' },
            900: { value: '#161212' },
            950: { value: '#0B0909' },
          },
        },
        radii: {
          none: { value: '0' },
          sm: { value: '3px' },
          md: { value: '3px' },
          lg: { value: '3px' },
          full: { value: '9999px' },
        },
      },
      semanticTokens: {
        colors: {
          bg: { value: '{colors.ash.900}' },
          bgAlt: { value: '{colors.ash.800}' },
          surface: { value: '{colors.ash.950}' },
          text: { value: '{colors.ash.50}' },
          textMuted: { value: '{colors.ash.200}' },
          textFaint: { value: '{colors.ash.300}' },
          accent: { value: '{colors.wings.300}' },
          accentText: { value: '{colors.ash.900}' },
          accentAlt: { value: '{colors.wings.200}' },
          border: { value: '{colors.ash.700}' },
          borderStrong: { value: '{colors.ash.500}' },
          field: { value: '{colors.wings.600}' },
          fieldInk: { value: '{colors.white}' },
          fieldInkMuted: { value: '{colors.wings.50}' },
          fieldBorder: { value: '{colors.white}' },
        },
      },
    },
  },
})