import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { InkBand } from './InkBand'

const grid = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: 'repeat(2, minmax(0, 1fr))',
    xl: 'repeat(3, minmax(0, 1fr))',
  },
  columnGap: '24px',
  rowGap: '32px',
})

const figure = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '96px', md: '128px' },
  lineHeight: { base: '80px', md: '104px' },
  letterSpacing: '-0.02em',
  color: 'fieldInk',
})

const label = css({
  fontSize: '15px',
  lineHeight: '22px',
  fontWeight: 'bold',
  color: 'fieldInkMuted',
})

const team = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '20px', md: '24px' },
  lineHeight: { base: '28px', md: '32px' },
  color: 'fieldInk',
})

const value = css({ fontSize: '16px', lineHeight: '25px', maxWidth: '45ch', color: 'fieldInk' })

export function AboutPersonal() {
  return (
    <InkBand title="Personal" cut>
      <div className={grid}>
        <div>
          <div className={figure}>{personal.holesInOne}</div>
          <div className={css({ marginTop: '12px' })}>
            <span className={label}>holes in one</span>
          </div>
        </div>
        <div>
          <div className={label}>Teams</div>
          <ul className={css({ listStyle: 'none' })}>
            {personal.teams.map((name) => (
              <li key={name} className={team}>
                {name}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className={label}>Sport</div>
          <div className={value}>{personal.sport}</div>
          <div className={css({ marginTop: '16px' })}>
            <div className={label}>Current focus</div>
            <div className={value}>{personal.currentFocus}</div>
          </div>
        </div>
      </div>
    </InkBand>
  )
}
