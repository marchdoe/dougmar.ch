import { css } from '../../../styled-system/css'

const eyebrowCls = css({
  fontSize: { base: '12px', xl: '13px' },
  fontWeight: '600',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '80ms',
})

const titleCls = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '40px', xl: 'clamp(64px, 6vw, 112px)' },
  lineHeight: '0.95',
  letterSpacing: '0.01em',
  textTransform: 'uppercase',
  marginBlock: '12px',
  color: 'fieldInk',
  maxWidth: '100%',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})

const deckCls = css({
  fontSize: { base: '14px', xl: '16px' },
  fontWeight: '600',
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  lineHeight: '1.35',
  color: 'fieldInkMuted',
  maxWidth: { base: '15em', xl: 'none' },
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '160ms',
})

export function BallTitle({
  eyebrow,
  title,
  deck,
}: {
  eyebrow: string
  title: string
  deck?: string
}) {
  return (
    <>
      <div className={eyebrowCls}>{eyebrow}</div>
      <h1 className={titleCls}>{title}</h1>
      {deck ? <p className={deckCls}>{deck}</p> : null}
    </>
  )
}
