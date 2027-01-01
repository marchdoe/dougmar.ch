import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'

const sheet = css({
  bg: 'accent',
  color: 'accentText',
  borderTop: '3px solid',
  borderTopColor: 'borderStrong',
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: 'minmax(0, 4fr) minmax(0, 8fr)',
    xl: 'minmax(0, 4fr) minmax(0, 4fr) minmax(0, 4fr)',
  },
  columnGap: '32px',
  rowGap: '28px',
  paddingTop: { base: '32px', xl: '40px' },
  paddingBottom: { base: '36px', xl: '44px' },
  paddingInline: { base: '16px', md: '28px', xl: '32px' },
})

const count = css({
  display: 'block',
  fontFamily: 'display',
  fontSize: '160px',
  lineHeight: '0.82',
  paddingTop: '8px',
  marginLeft: '-4px',
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  textTransform: 'uppercase',
  fontSize: '40px',
  lineHeight: '1',
})

const team = css({
  fontFamily: 'display',
  textTransform: 'uppercase',
  fontSize: '40px',
  lineHeight: '1.1',
})

const label = css({ fontSize: '14px', fontWeight: '600', marginBottom: '4px' })
const value = css({ fontSize: '18px', lineHeight: '1.55', maxWidth: '45ch' })

export function PersonalSheet() {
  return (
    <section className={sheet}>
      <div>
        <span className={count}>{personal.holesInOne}</span>
        <h2 className={heading}>Holes in one</h2>
      </div>
      <div>
        <div className={label}>Teams</div>
        <ul>
          {personal.teams.map((name) => (
            <li key={name} className={team}>
              {name}
            </li>
          ))}
        </ul>
      </div>
      <dl
        className={css({
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          gridColumn: { base: 'auto', md: '2', xl: '3' },
        })}
      >
        <div>
          <dt className={label}>Sport</dt>
          <dd className={value}>{personal.sport}</dd>
        </div>
        <div>
          <dt className={label}>Current focus</dt>
          <dd className={value}>{personal.currentFocus}</dd>
        </div>
      </dl>
    </section>
  )
}
