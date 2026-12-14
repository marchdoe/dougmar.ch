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
      textUnderlineOffset: '4px',
    },
    'a:hover': {
      color: 'accent',
    },
    'h1, h2, h3, h4': {
      color: 'text',
      margin: 0,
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
          white: { value: '#FFFFFF' },
          silver: {
            50: { value: '#F5F7F8' },
            100: { value: '#EEF1F3' },
            200: { value: '#E4E8EB' },
            300: { value: '#DCE3E8' },
            400: { value: '#C9D3DA' },
            500: { value: '#B0B7BC' },
            600: { value: '#8D969D' },
            700: { value: '#5E6973' },
            800: { value: '#36434E' },
            900: { value: '#26323C' },
          },
          ink: {
            50: { value: '#A9B2B9' },
            100: { value: '#8A949C' },
            200: { value: '#6C7781' },
            300: { value: '#535F69' },
            400: { value: '#36434E' },
            500: { value: '#2C3944' },
            600: { value: '#26323C' },
            700: { value: '#1A2630' },
            800: { value: '#121E28' },
            900: { value: '#0B1620' },
          },
          honolulu: {
            50: { value: '#DCE8F1' },
            100: { value: '#9FC6E2' },
            200: { value: '#7DB2D9' },
            300: { value: '#4C96CB' },
            400: { value: '#1F7FBF' },
            500: { value: '#0076B6' },
            600: { value: '#0069A8' },
            700: { value: '#005A8E' },
            800: { value: '#004E7E' },
            900: { value: '#003456' },
          },
          brand: {
            white: { value: '#FFFFFF' },
            green: { value: '#7AC042' },
            blue: { value: '#008ED3' },
            grey: { value: '#BBBDBF' },
            rule: { value: '#DADADA' },
          },
        },
        radii: {
          none: { value: '0' },
          sm: { value: '2px' },
          md: { value: '6px' },
          lg: { value: '10px' },
          full: { value: '9999px' },
        },
      },
      semanticTokens: {
        colors: {
          bg: { value: '{colors.silver.500}' },
          bgAlt: { value: '{colors.silver.200}' },
          surface: { value: '{colors.silver.100}' },
          text: { value: '{colors.ink.900}' },
          textMuted: { value: '{colors.ink.500}' },
          textFaint: { value: '{colors.ink.400}' },
          accent: { value: '{colors.honolulu.600}' },
          accentText: { value: '{colors.white}' },
          accentAlt: { value: '{colors.honolulu.800}' },
          border: { value: '{colors.ink.50}' },
          borderStrong: { value: '{colors.ink.900}' },
          field: { value: '{colors.honolulu.600}' },
          fieldInk: { value: '{colors.white}' },
          fieldInkMuted: { value: '{colors.honolulu.50}' },
          fieldBorder: { value: '{colors.honolulu.50}' },
        },
      },
    },
  },
})