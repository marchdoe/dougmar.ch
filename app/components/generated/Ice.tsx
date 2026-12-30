import type { ReactNode } from 'react'
import { css, cx } from '../../../styled-system/css'

// OPEN: the mockup's kick plate is yellow (kick.400). No semantic colour points at it, and
// the token gate rejects a palette name here, so the plate stays on `border`, the nearest
// light plate in the closed set. Turning it yellow needs a semantic token in the preset.
// The white boards are `accentText`, an exact match.
const boards = css({
  boxSizing: 'border-box',
  position: 'relative',
  bg: 'bg',
  color: 'text',
  borderWidth: { base: '4px', xl: '6px' },
  borderStyle: 'solid',
  borderColor: 'border',
  borderRadius: { base: 'sm', sm: 'md', xl: 'lg' },
  outlineWidth: { base: '5px', xl: '8px' },
  outlineStyle: 'solid',
  outlineColor: 'accentText',
})

// The sheet every route sits on. When a page brings its own rink, this one keeps its
// geometry and takes the colour of the dark ground, so the callout can sit off the ice.
const pageSheet = css({
  width: { base: 'calc(100% - 16px)', xl: 'calc(100% - 32px)' },
  maxWidth: '1408px',
  minHeight: { base: '420px', xl: '700px' },
  marginInline: 'auto',
  marginTop: { base: '12px', xl: '16px' },
  marginBottom: { base: '12px', xl: '16px' },
  paddingBottom: { base: '48px', sm: '72px', xl: '120px' },
  '&:has([data-rink])': {
    bg: 'field',
    borderColor: 'field',
    outlineStyle: 'none',
    borderRadius: 'none',
    borderBottomWidth: '0px',
    paddingBottom: '0px',
    marginBottom: '0px',
    minHeight: '0px',
  },
})

// Pulled up under the in-flow header (176px, 298px) plus the sheet's border.
const homeSheet = css({
  marginTop: { base: '-180px', xl: '-304px' },
  marginInline: { base: '-4px', xl: '-6px' },
  paddingTop: { base: '84px', xl: '150px' },
})

export function Ice({ children, home = false }: { children: ReactNode; home?: boolean }) {
  if (home) {
    return (
      <div data-rink="" className={cx(boards, homeSheet)}>
        {children}
      </div>
    )
  }
  return (
    <div data-ice="" className={cx(boards, pageSheet)}>
      {children}
    </div>
  )
}
