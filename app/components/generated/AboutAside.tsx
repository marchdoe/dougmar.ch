import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { capabilities, education } from '../../content/timeline'
import { SignalStamp } from './SignalStamp'

const educationValues = [
  education.school,
  education.degree,
  education.concentration,
  education.years,
].filter((v) => v !== '')

const gapCls = css({ marginBottom: '5' })

export function AboutAside() {
  return (
    <aside className={css({ minWidth: '0', textAlign: { lg: 'right' } })}>
      <SignalStamp label="Holes in one" values={[String(personal.holesInOne)]} className={gapCls} />
      <SignalStamp label="Sport" values={[personal.sport]} className={gapCls} />
      <SignalStamp label="Teams" values={[personal.teams.join(', ')]} className={gapCls} />
      <SignalStamp label="Current focus" values={[personal.currentFocus]} className={gapCls} />
      <SignalStamp label="Education" values={educationValues} className={gapCls} />
      <SignalStamp label="Capabilities" values={[]} />
      <ul
        className={css({
          listStyle: 'none',
          padding: '0',
          margin: '0',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: { lg: 'flex-end' },
          columnGap: '4',
          rowGap: '1',
        })}
      >
        {capabilities.map((c) => (
          <li
            key={c}
            className={css({
              fontWeight: 'bold',
              fontVariant: 'small-caps',
              textTransform: 'lowercase',
              letterSpacing: 'wide',
              textStyle: 'sm',
              color: 'text',
            })}
          >
            {c}
          </li>
        ))}
      </ul>
    </aside>
  )
}
