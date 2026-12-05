import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

export function PersonalStrip() {
  const items = [
    { label: 'Holes in one', value: String(personal.holesInOne) },
    { label: 'Sport', value: personal.sport },
    { label: 'Teams', value: personal.teams.join(', ') },
    { label: 'Current focus', value: personal.currentFocus },
  ]
  return (
    <Reveal label="Off the clock">
      <div
        className={css({
          paddingTop: { base: '48px', md: '64px' },
          paddingBottom: { base: '52px', md: '72px' },
          paddingInline: { base: '24px', md: '5vw' },
        })}
      >
        <SectionLabel>Off the clock</SectionLabel>
        <div
          className={css({
            display: 'grid',
            gridTemplateColumns: { base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
            columnGap: '40px',
            borderTopWidth: '1px',
            borderTopStyle: 'solid',
            borderTopColor: 'border',
          })}
        >
          {items.map((item) => (
            <div
              key={item.label}
              className={css({
                paddingBlock: '18px',
                borderBottomWidth: '1px',
                borderBottomStyle: 'solid',
                borderBottomColor: 'border',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              })}
            >
              <span
                className={css({
                  fontSize: '12px',
                  fontWeight: 'bold',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'textFaint',
                })}
              >
                {item.label}
              </span>
              <span className={css({ fontSize: '16px', fontWeight: 'bold', color: 'text' })}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
