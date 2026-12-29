import { css } from '../../../styled-system/css'
import { identity, personal } from '../../content/about'
import { Readings } from './Readings'

const facts = [
  { label: 'Sport', value: personal.sport },
  { label: 'Teams', value: personal.teams.join(', ') },
  { label: 'Focus', value: personal.currentFocus },
]

function HolesInOne() {
  return (
    <div className={css({ marginBottom: '20px' })}>
      <span
        className={css({
          display: 'block',
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: '80px',
          lineHeight: '0.9',
          letterSpacing: '-0.05em',
        })}
      >
        {personal.holesInOne}
      </span>
      <span
        className={css({
          display: 'block',
          fontWeight: '600',
          fontSize: { base: '14px', xl: '18px' },
          lineHeight: '1.2',
          marginTop: '8px',
        })}
      >
        Holes in one
      </span>
    </div>
  )
}

export function AboutStatement() {
  return (
    <section
      className={css({
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: '1600px',
        marginInline: 'auto',
        paddingTop: { base: '24px', md: '40px', xl: '48px' },
        paddingBottom: { base: '56px', md: '80px', xl: '112px' },
        paddingInline: { base: '16px', md: '32px', xl: '48px' },
        display: 'grid',
        gridTemplateColumns: {
          base: 'minmax(0, 1fr)',
          md: 'minmax(0, 1fr) 240px',
          xl: 'minmax(0, 760px) 280px',
        },
        justifyContent: { xl: 'space-between' },
        columnGap: { md: '56px' },
        rowGap: '40px',
      })}
    >
      <p
        className={css({
          fontWeight: '600',
          fontSize: { base: '18px', md: '20px', xl: '28px' },
          lineHeight: { base: '1.5', md: '1.45', xl: '1.36' },
          letterSpacing: { base: '-0.005em', xl: '-0.015em' },
        })}
      >
        {identity.statement}
      </p>
      <div>
        <HolesInOne />
        <Readings rows={facts} />
      </div>
    </section>
  )
}
