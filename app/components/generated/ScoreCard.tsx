import { css } from '../../../styled-system/css'

const card = css({
  order: -1,
  bg: 'field',
  color: 'fieldInk',
  paddingTop: '20px',
  paddingBottom: '22px',
  paddingLeft: '20px',
  paddingRight: '20px',
  marginLeft: { base: '-16px', md: '0' },
  marginRight: { base: '-16px', md: '0' },
  md: {
    gridColumn: '1 / -1',
    display: 'grid',
    gridTemplateColumns: 'auto 1fr',
    columnGap: '32px',
    alignItems: 'end',
    paddingTop: '24px',
    paddingBottom: '24px',
    paddingLeft: '28px',
    paddingRight: '28px',
  },
  xl: {
    gridColumn: '3 / 5',
    gridRow: '3 / 5',
    marginTop: '14px',
    marginBottom: '14px',
    paddingTop: '28px',
    paddingBottom: '26px',
    paddingLeft: '32px',
    paddingRight: '32px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    minHeight: '0',
  },
})

const lab = css({
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
  md: { gridColumn: '1 / -1' },
})

const team = css({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  marginTop: '14px',
  md: { gridRow: '2', flexDirection: 'column', alignItems: 'flex-start' },
  xl: { flexDirection: 'row', alignItems: 'center', marginTop: '18px' },
})

const win = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '36px',
  height: '36px',
  bg: 'bg',
  color: 'text',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '22px',
  lineHeight: '1',
})

const score = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '88px', md: '120px', xl: 'clamp(80px, 7.6vw, 112px)' },
  lineHeight: '0.9',
  letterSpacing: '-0.03em',
  marginTop: { base: '10px', xl: 'auto' },
  paddingTop: { xl: '12px' },
  whiteSpace: 'nowrap',
  md: { gridRow: '2', justifySelf: 'end' },
  xl: { justifySelf: 'auto' },
})

const foot = css({
  marginTop: { base: '14px', xl: '16px' },
  paddingTop: '10px',
  borderTopStyle: 'solid',
  borderTopWidth: '1px',
  borderTopColor: 'fieldBorder',
  fontSize: '14px',
  color: 'fieldInkMuted',
  md: { gridColumn: '1 / -1' },
  xl: { alignSelf: 'stretch' },
})

export function ScoreCard() {
  return (
    <div className={card}>
      <div className={lab}>Last game · Sun 20 Dec · Final</div>
      <div className={team}>
        <span className={win}>W</span>
        <span
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: { base: '28px', xl: '32px' },
            lineHeight: '1',
          })}
        >
          Lions
        </span>
      </div>
      <p className={score}>27–24</p>
      <p className={foot}>Aldie, 34.7°F, partly cloudy</p>
    </div>
  )
}
