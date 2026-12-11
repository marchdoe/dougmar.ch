import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { RevealSection } from './RevealSection'
import { SectionHead } from './SectionHead'

const rows = [
  { label: 'Sport', value: personal.sport },
  { label: 'Teams', value: personal.teams.filter(Boolean).join(' · ') },
  { label: 'Current focus', value: personal.currentFocus },
].filter((r) => r.value !== '')

// fieldInkMuted measured under 4.5:1 on field, so labels take fieldInk
const labelClass = css({
  fontSize: 'xs',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  letterSpacing: 'widest',
  color: 'fieldInk',
})

export function PersonalPlate() {
  return (
    <RevealSection tone="alt" label="Off the clock">
      <SectionHead title="Off the clock" sub="Golf and the rest" />
      <div
        className={css({
          boxSizing: 'border-box',
          maxWidth: '520px',
          bg: 'field',
          border: '2px solid',
          borderColor: 'fieldBorder',
          borderRadius: 'md',
          paddingTop: '22px',
          paddingInline: { base: '18px', sm: '24px' },
          paddingBottom: '20px',
          color: 'fieldInk',
        })}
      >
        <div className={labelClass}>Holes in one</div>
        <div
          className={css({
            fontFamily: 'display',
            fontSize: 'clamp(52px, 9vw, 72px)',
            lineHeight: '0.92',
            color: 'fieldInk',
          })}
        >
          {personal.holesInOne}
        </div>
        <div
          className={css({
            height: '2px',
            bg: 'fieldBorder',
            marginTop: '14px',
            marginBottom: '12px',
          })}
        />
        <dl className={css({ margin: '0', display: 'flex', flexDirection: 'column', gap: '10px' })}>
          {rows.map((r) => (
            <div key={r.label}>
              <dt className={labelClass}>{r.label}</dt>
              <dd
                className={css({
                  margin: '0',
                  fontSize: 'sm',
                  color: 'fieldInk',
                  maxWidth: '48ch',
                })}
              >
                {r.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </RevealSection>
  )
}
