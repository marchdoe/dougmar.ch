import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { capabilities, education } from '../../content/timeline'
import { Label } from './Label'
import { SignalRow } from './SignalRow'

const educationRows = [
  { k: 'School', v: education.school },
  { k: 'Degree', v: [education.degree, education.concentration].filter(Boolean).join(', ') },
  { k: 'Years', v: education.years },
].filter((row) => row.v !== '')

const personalRows = [
  { k: 'Holes in one', v: String(personal.holesInOne) },
  { k: 'Sport', v: personal.sport },
  { k: 'Teams', v: personal.teams.join(', ') },
  { k: 'Current focus', v: personal.currentFocus },
].filter((row) => row.v !== '')

export function AboutStratum() {
  return (
    <>
      <div className={css({ display: 'flex', flexDirection: 'column', gap: '3' })}>
        <Label className={css({ color: 'fieldInkMuted' })}>Capabilities</Label>
        <ul>
          {capabilities.map((c) => (
            <li
              key={c}
              className={css({
                textStyle: 'base',
                color: 'fieldInk',
                fontVariantCaps: 'all-small-caps',
                textTransform: 'lowercase',
                letterSpacing: 'wide',
                paddingBlock: '6px',
                borderBottomWidth: '1px',
                borderBottomStyle: 'solid',
                borderBottomColor: 'fieldBorder',
              })}
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className={css({ display: 'flex', flexDirection: 'column', gap: '22px' })}>
        <Label className={css({ color: 'fieldInkMuted' })}>Education</Label>
        {educationRows.map((row) => (
          <SignalRow key={row.k} k={row.k} v={row.v} />
        ))}
      </div>
      <div className={css({ display: 'flex', flexDirection: 'column', gap: '22px' })}>
        <Label className={css({ color: 'fieldInkMuted' })}>Off the course and on it</Label>
        {personalRows.map((row) => (
          <SignalRow key={row.k} k={row.k} v={row.v} />
        ))}
      </div>
    </>
  )
}
