import { css } from '../../../styled-system/css'

/* Paper and ribbon colours for each project, shared by its box on the home
   page and the title band of its case study. */
export type Skin = { paper: string; ribbon: string }

export const EMERALD: Skin = {
  paper: css({ bg: 'surface', color: 'text' }),
  ribbon: css({ bg: 'accent', color: 'accentText', borderColor: 'borderStrong' }),
}

const SKINS: Record<string, Skin> = {
  spaceman: {
    paper: css({ bg: 'field', color: 'fieldInk' }),
    ribbon: css({ bg: 'accent', color: 'accentText', borderColor: 'field' }),
  },
  fishsticks: {
    paper: css({ bg: 'accent', color: 'accentText' }),
    ribbon: css({ bg: 'field', color: 'accent', borderColor: 'accentAlt' }),
  },
  '15th-club': {
    paper: css({ bg: 'bgAlt', color: 'text' }),
    ribbon: css({ bg: 'accent', color: 'accentText', borderColor: 'field' }),
  },
  'dougmar-ch': {
    paper: css({ bg: 'textMuted', color: 'fieldInk' }),
    ribbon: css({ bg: 'bgAlt', color: 'text', borderColor: 'field' }),
  },
  teeturn: {
    paper: css({ bg: 'accentAlt', color: 'accentText' }),
    ribbon: css({ bg: 'field', color: 'accentAlt', borderColor: 'accent' }),
  },
  politweets: {
    paper: css({ bg: 'field', color: 'fieldInk' }),
    ribbon: css({ bg: 'accentAlt', color: 'accentText', borderColor: 'accent' }),
  },
  twittertale: {
    paper: css({ bg: 'accent', color: 'accentText' }),
    ribbon: css({ bg: 'bgAlt', color: 'text', borderColor: 'field' }),
  },
}

export function skinFor(slug: string): Skin {
  return SKINS[slug] ?? EMERALD
}
