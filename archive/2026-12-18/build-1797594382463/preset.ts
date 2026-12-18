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
    'h1, h2, h3, h4': {
      fontWeight: '400',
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
    extend: {
      tokens: {
        colors: {
          plum: {
            50: { value: '#F4ECF6' },
            100: { value: '#E9D9EE' },
            200: { value: '#D9C2E0' },
            300: { value: '#C3A0CD' },
            400: { value: '#9C6FAA' },
            500: { value: '#7A4F8A' },
            600: { value: '#5E3A6E' },
            700: { value: '#452352' },
            800: { value: '#2E1638' },
            900: { value: '#1D0C24' },
          },
          paper: {
            50: { value: '#F6F0E6' },
            100: { value: '#EAE1D2' },
            200: { value: '#D3C6B3' },
            300: { value: '#A8998A' },
            400: { value: '#8A7B6E' },
            500: { value: '#6F6157' },
            600: { value: '#5E5048' },
            700: { value: '#43383A' },
            800: { value: '#2D2326' },
            900: { value: '#1C1214' },
          },
          red: {
            50: { value: '#FDECEE' },
            100: { value: '#FAD0D5' },
            200: { value: '#F5A3AE' },
            300: { value: '#FF8394' },
            400: { value: '#FF5C72' },
            500: { value: '#E8253F' },
            600: { value: '#C8102E' },
            700: { value: '#A00D25' },
            800: { value: '#780A1C' },
            900: { value: '#500613' },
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
          bg: { value: { base: '{colors.plum.800}', _light: '{colors.plum.800}' } },
          bgAlt: { value: { base: '{colors.plum.900}', _light: '{colors.plum.900}' } },
          surface: { value: { base: '{colors.plum.700}', _light: '{colors.plum.700}' } },
          text: { value: { base: '{colors.paper.50}', _light: '{colors.paper.50}' } },
          textMuted: { value: { base: '{colors.plum.200}', _light: '{colors.plum.200}' } },
          textFaint: { value: { base: '{colors.plum.300}', _light: '{colors.plum.300}' } },
          accent: { value: { base: '{colors.red.400}', _light: '{colors.red.400}' } },
          accentText: { value: { base: '{colors.paper.900}', _light: '{colors.paper.900}' } },
          accentAlt: { value: { base: '{colors.red.600}', _light: '{colors.red.600}' } },
          border: { value: { base: '{colors.plum.600}', _light: '{colors.plum.600}' } },
          borderStrong: { value: { base: '{colors.plum.300}', _light: '{colors.plum.300}' } },
          field: { value: { base: '{colors.paper.50}', _light: '{colors.paper.50}' } },
          fieldInk: { value: { base: '{colors.paper.900}', _light: '{colors.paper.900}' } },
          fieldInkMuted: { value: { base: '{colors.paper.600}', _light: '{colors.paper.600}' } },
          fieldBorder: { value: { base: '{colors.paper.300}', _light: '{colors.paper.300}' } },
        },
      },
    },
  },
})