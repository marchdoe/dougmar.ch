import { css, cx } from '../../../styled-system/css'

const head = css({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: '12px',
})

const monthName = css({
  fontFamily: 'display',
  fontSize: { base: '28px', md: '40px' },
  lineHeight: '1',
  letterSpacing: '0.01em',
  textTransform: 'uppercase',
})

const metaText = css({
  fontSize: { base: '15px', xl: '17px' },
  fontWeight: '600',
  lineHeight: '1.5',
})

const onField = css({ color: 'fieldInkMuted' })

export function MonthName({ children }: { children: string }) {
  return <span className={monthName}>{children}</span>
}

export function YearHead({ name, year }: { name: string; year: string }) {
  return (
    <span className={head}>
      <MonthName>{name}</MonthName>
      <MonthName>{year}</MonthName>
    </span>
  )
}

type MonthHeadProps = { name: string; meta: string; field: boolean }

export function MonthHead({ name, meta, field }: MonthHeadProps) {
  return (
    <span className={head}>
      <MonthName>{name}</MonthName>
      <span className={cx(metaText, field ? onField : '')}>{meta}</span>
    </span>
  )
}
