import { definePreset } from '@pandacss/dev'

export const elementsPreset = definePreset({
  name: 'elements',

  globalCss: {
    '*, *::before, *::after': {
      boxSizing: 'border-box',
    },
    '*': {
      margin: 0,
    },
    html: {
      WebkitTextSizeAdjust: '100%',
      textSizeAdjust: '100%',
    },
    body: {
      background: 'bg',
      color: 'text',
      minHeight: '100vh',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      fontKerning: 'normal',
      fontOpticalSizing: 'auto',
      textRendering: 'optimizeLegibility',
    },
    'h1, h2, h3, h4, h5, h6': {
      fontWeight: 'inherit',
      lineHeight: 1.05,
      textWrap: 'balance',
    },
    'p': {
      textWrap: 'pretty',
    },
    'a': {
      color: 'inherit',
      textDecoration: 'none',
    },
    '::selection': {
      background: 'accent',
      color: 'accentText',
    },
  },

  conditions: {
    _light: '[data-theme=light] &',
    _dark: '[data-theme=dark] &',
    _hover: '&:hover',
  },

  theme: {
    tokens: {
      colors: {
        primary: {
          50: { value: '#EDF1FC' },
          100: { value: '#D8E0F8' },
          200: { value: '#B2C2F0' },
          300: { value: '#8098E3' },
          400: { value: '#5370D2' },
          500: { value: '#3451BE' },
          600: { value: '#2A41A0' },
          700: { value: '#1F3178' },
          800: { value: '#152350' },
          900: { value: '#0F1A40' },
        },
        amber: {
          50: { value: '#FBF2E4' },
          100: { value: '#F6E0BE' },
          200: { value: '#EFC585' },
          300: { value: '#E8A94E' },
          400: { value: '#D98C28' },
          500: { value: '#B5700F' },
          600: { value: '#A85A14' },
          700: { value: '#8A4A12' },
          800: { value: '#6B380F' },
          900: { value: '#4A270B' },
        },
        bone: {
          50: { value: '#FAF7F0' },
          100: { value: '#F0EADD' },
          200: { value: '#E3DAC6' },
          300: { value: '#D0C4A9' },
          400: { value: '#AEA488' },
          500: { value: '#837A64' },
          600: { value: '#6E6552' },
          700: { value: '#4D4739' },
          800: { value: '#2A2620' },
          900: { value: '#16130D' },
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
        bg: {
          value: { base: '{colors.bone.900}', _light: '{colors.bone.50}' },
        },
        bgAlt: {
          value: { base: '#1E1A12', _light: '{colors.bone.100}' },
        },
        surface: {
          value: { base: '#262118', _light: '#FFFFFF' },
        },
        text: {
          value: { base: '#F3EFE4', _light: '{colors.bone.900}' },
        },
        textMuted: {
          value: { base: '#C3BBA8', _light: '{colors.bone.700}' },
        },
        textFaint: {
          value: { base: '#938A76', _light: '{colors.bone.600}' },
        },
        accent: {
          value: { base: '{colors.amber.400}', _light: '{colors.amber.600}' },
        },
        accentText: {
          value: { base: '{colors.bone.900}', _light: '#FBF4E8' },
        },
        accentAlt: {
          value: { base: '{colors.amber.500}', _light: '{colors.amber.400}' },
        },
        border: {
          value: { base: '#332D22', _light: '{colors.bone.200}' },
        },
        borderStrong: {
          value: { base: '#F3EFE4', _light: '{colors.bone.900}' },
        },
        field: {
          value: { base: '{colors.primary.900}', _light: '{colors.primary.900}' },
        },
        fieldInk: {
          value: { base: '#F3EFE4', _light: '#F3EFE4' },
        },
        fieldInkMuted: {
          value: { base: '#AEB9DC', _light: '#AEB9DC' },
        },
        fieldBorder: {
          value: { base: '#33448C', _light: '#33448C' },
        },
      },
    },
  },
})