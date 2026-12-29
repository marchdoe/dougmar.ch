import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',
  globalCss: {
    'html, body': {
      background: 'bg',
      color: 'text',
    },
    body: {
      margin: 0,
      WebkitFontSmoothing: 'antialiased',
      textRendering: 'optimizeLegibility',
    },
    a: {
      color: 'inherit',
      textDecoration: 'none',
      textUnderlineOffset: '0.14em',
      textDecorationThickness: '0.08em',
    },
    'h1, h2, h3, h4': {
      color: 'inherit',
      margin: 0,
      textWrap: 'balance',
    },
    '::selection': {
      background: 'accent',
      color: 'accentText',
    },
    ':focus-visible': {
      outline: '3px solid',
      outlineColor: 'currentColor',
      outlineOffset: '3px',
    },
  },
  // Used in styles as _light, _dark and _hover.
  conditions: {
    light: '[data-theme=light] &, .light &',
    dark: '[data-theme=dark] &, .dark &',
    hover: '&:is(:hover, [data-hover])',
  },
  theme: {
    tokens: {
      colors: {
        lilac: {
          50: { value: '#F5F3FE' },
          100: { value: '#E6E2FB' },
          200: { value: '#D2CDF8' },
          300: { value: '#BDB6F3' },
          400: { value: '#A89FEC' },
          500: { value: '#8A7FDD' },
          600: { value: '#6A5DC4' },
          700: { value: '#4B3F9C' },
          800: { value: '#30256B' },
          900: { value: '#1C1446' },
        },
        slicker: {
          50: { value: '#FFFAE6' },
          100: { value: '#FFF2BF' },
          200: { value: '#FFE994' },
          300: { value: '#FFDF6B' },
          400: { value: '#FFD02B' },
          500: { value: '#E8B500' },
          600: { value: '#B88D00' },
          700: { value: '#876700' },
          800: { value: '#5A4500' },
          900: { value: '#332700' },
        },
        indigo: {
          50: { value: '#F2F1F8' },
          100: { value: '#DEDCEC' },
          200: { value: '#BFBBD8' },
          300: { value: '#9C96C0' },
          400: { value: '#7A73A6' },
          500: { value: '#5D558E' },
          600: { value: '#483F84' },
          700: { value: '#3A2E80' },
          800: { value: '#271D59' },
          900: { value: '#130D33' },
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
        bg: { value: '{colors.lilac.400}' },
        bgAlt: { value: '{colors.lilac.300}' },
        surface: { value: '{colors.lilac.200}' },
        text: { value: '{colors.lilac.900}' },
        textMuted: { value: '{colors.lilac.800}' },
        textFaint: { value: '{colors.indigo.700}' },
        accent: { value: '{colors.slicker.400}' },
        accentText: { value: '{colors.lilac.900}' },
        accentAlt: { value: '{colors.slicker.300}' },
        border: { value: '{colors.lilac.600}' },
        borderStrong: { value: '{colors.lilac.900}' },
        field: { value: '{colors.lilac.900}' },
        fieldInk: { value: '{colors.lilac.50}' },
        fieldInkMuted: { value: '{colors.lilac.200}' },
        fieldBorder: { value: '{colors.lilac.700}' },
      },
    },
  },
})