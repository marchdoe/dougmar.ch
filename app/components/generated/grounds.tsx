import { css } from '../../../styled-system/css'

export type Ground = 'bg' | 'bgAlt' | 'surface' | 'field' | 'accent'

export const groundClass: Record<Ground, string> = {
  bg: css({ bg: 'bg', color: 'text' }),
  bgAlt: css({ bg: 'bgAlt', color: 'text' }),
  surface: css({ bg: 'surface', color: 'text' }),
  field: css({ bg: 'field', color: 'fieldInk' }),
  accent: css({ bg: 'accent', color: 'accentText' }),
}
