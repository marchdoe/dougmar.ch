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
      transition: 'color 120ms ease, border-color 120ms ease',
    },
    'h1, h2, h3, h4': {
      color: 'inherit',
      textTransform: 'uppercase',
      fontWeight: '400',
      lineHeight: '0.95',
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
          leather: {
            50: { value: '#F7EDE4' },
            100: { value: '#E9CDB0' },
            200: { value: '#D9AE8C' },
            300: { value: '#C08661' },
            400: { value: '#A35F3E' },
            500: { value: '#8A4729' },
            600: { value: '#6E3520' },
            700: { value: '#4A2214' },
            800: { value: '#3A2216' },
            900: { value: '#26140C' },
          },
          honolulu: {
            50: { value: '#EAF2F8' },
            100: { value: '#D6E6F2' },
            200: { value: '#A9CCE6' },
            300: { value: '#6AA9D4' },
            400: { value: '#2F8CC6' },
            500: { value: '#0076B6' },
            600: { value: '#005B8F' },
            700: { value: '#00476F' },
            800: { value: '#003452' },
            900: { value: '#002236' },
          },
          cream: {
            50: { value: '#FBF7F0' },
            100: { value: '#F0EBE1' },
            200: { value: '#E9E1D2' },
            300: { value: '#E3DACA' },
            400: { value: '#D6CCBA' },
            500: { value: '#A8998A' },
            600: { value: '#6B594A' },
            700: { value: '#4F3D30' },
            800: { value: '#3A2E25' },
            900: { value: '#21170F' },
          },
          white: { value: '#FFFFFF' },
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
          bg: { value: '{colors.cream.100}' },
          bgAlt: { value: '{colors.cream.300}' },
          surface: { value: '{colors.cream.200}' },
          text: { value: '{colors.cream.900}' },
          textMuted: { value: '{colors.cream.700}' },
          textFaint: { value: '{colors.cream.600}' },
          accent: { value: '{colors.honolulu.600}' },
          accentText: { value: '{colors.white}' },
          accentAlt: { value: '{colors.honolulu.500}' },
          border: { value: '{colors.cream.400}' },
          borderStrong: { value: '{colors.leather.800}' },
          field: { value: '{colors.leather.600}' },
          fieldInk: { value: '{colors.cream.50}' },
          fieldInkMuted: { value: '{colors.leather.100}' },
          fieldBorder: { value: '{colors.leather.700}' },
        },
      },
    },
  },
})