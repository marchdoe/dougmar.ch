import { css } from '../../../styled-system/css'

const head = css({
  bg: 'bg',
  color: 'text',
  minWidth: '0px',
  gridColumn: '1 / -1',
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: '12px',
  paddingTop: { base: '34px', xl: '48px' },
  paddingBottom: { base: '12px', xl: '14px' },
  paddingInline: { base: '14px', md: '20px', xl: '28px' },
})

const title = css({
  fontFamily: 'display',
  fontStyle: 'normal',
  fontSize: { base: '2xl', xl: '3xl' },
  lineHeight: '1',
  letterSpacing: 'tight',
  textTransform: 'uppercase',
  color: 'text',
})

const count = css({
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: 'sm',
  color: 'textMuted',
})

export function SectionHead({ title: text, meta }: { title: string; meta?: string }) {
  return (
    <div className={head}>
      <h2 className={title}>{text}</h2>
      {meta ? <span className={count}>{meta}</span> : null}
    </div>
  )
}
