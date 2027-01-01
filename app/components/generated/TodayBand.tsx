import { css } from '../../../styled-system/css'

const band = css({
  bg: 'accent',
  color: 'accentText',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
  gap: '16px',
  alignContent: { base: 'normal', xl: 'end' },
  paddingTop: { base: '18px', md: '24px', xl: '16px' },
  paddingBottom: { base: '18px', md: '24px', xl: '28px' },
  paddingInline: { base: '16px', md: '28px', xl: '32px' },
  gridColumn: { base: '1 / -1', xl: '1 / 4' },
  gridRow: { base: 'auto', xl: '2' },
})

const figure = css({
  display: 'block',
  fontFamily: 'display',
  fontSize: '40px',
  lineHeight: '1',
})

const caption = css({
  display: 'block',
  fontSize: '14px',
  lineHeight: '1.35',
  marginTop: '4px',
})

const FACTS = [
  { value: '31.6°F', line: 'Smoky haze', detail: 'Aldie, Virginia' },
  { value: '3–5', line: 'Red Wings lost', detail: 'Thu 31 Dec' },
]

export function TodayBand() {
  return (
    <div className={band}>
      {FACTS.map((fact) => (
        <div key={fact.line}>
          <span className={figure}>{fact.value}</span>
          <span className={caption}>
            {fact.line}
            <br />
            {fact.detail}
          </span>
        </div>
      ))}
    </div>
  )
}
