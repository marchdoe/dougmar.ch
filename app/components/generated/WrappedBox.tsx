import { css, cx } from '../../../styled-system/css'
import { skinFor } from './skins'
import type { Wrap } from './wraps'

const box = css({
  position: 'relative',
  isolation: 'isolate',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gridTemplateRows: '1fr auto 1fr',
  _hover: { '& h3': { textDecorationLine: 'underline' } },
})

const upright = css({
  position: 'absolute',
  zIndex: '-1',
  top: '0px',
  bottom: '0px',
  width: 'var(--w)',
  marginLeft: 'calc(var(--w) / -2)',
  borderInlineWidth: '3px',
  borderInlineStyle: 'solid',
})

const firstSeat = css({ left: 'var(--x)' })
const secondSeat = css({ left: 'calc(var(--x) + var(--w) + 14px)' })

const printed = css({
  gridRow: '2',
  display: 'flex',
  alignItems: 'center',
  height: 'var(--h)',
  paddingInline: { base: '16px', md: '20px', xl: '28px' },
  borderBlockWidth: '3px',
  borderBlockStyle: 'solid',
  fontFamily: 'display',
  fontWeight: 'bold',
  lineHeight: '1',
  whiteSpace: 'nowrap',
  textDecorationThickness: '4px',
  textUnderlineOffset: '0.2em',
})

const noteType = css({
  paddingInline: { base: '16px', md: '20px', xl: '28px' },
  fontSize: { base: '15px', xl: '18px' },
  fontWeight: '600',
  lineHeight: '1.3',
})

type WrappedBoxProps = { wrap: Wrap; title: string; type: string; year: number }

export function WrappedBox({ wrap, title, type, year }: WrappedBoxProps) {
  const skin = skinFor(wrap.slug)
  return (
    <a href={`/work/${wrap.slug}`} className={cx(box, wrap.box, skin.paper)}>
      <span aria-hidden="true" className={cx(upright, firstSeat, skin.ribbon)} />
      {wrap.secondRibbon ? (
        <span aria-hidden="true" className={cx(upright, secondSeat, skin.ribbon)} />
      ) : null}
      <h3 className={cx(printed, wrap.title, skin.ribbon)}>{title}</h3>
      <p className={cx(noteType, wrap.note)}>{`${type}, ${year}`}</p>
      {wrap.trim}
    </a>
  )
}
