import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { capabilities, education } from '../../content/timeline'

const stack = css({ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: '0' })

const panel = css({
  bg: 'surface',
  border: '2px solid',
  borderColor: 'border',
  paddingTop: { base: '18px', xl: '22px' },
  paddingInline: { base: '20px', xl: '28px' },
  paddingBottom: { base: '20px', xl: '22px' },
})

const hd = css({
  fontFamily: 'body',
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'textFaint',
  lineHeight: '1.2',
  paddingBottom: '12px',
  marginBottom: '16px',
  borderBottom: '2px solid',
  borderBottomColor: 'border',
})

const caps = css({
  listStyle: 'none',
  display: 'grid',
  gridTemplateColumns: { base: '1fr', sm: '1fr 1fr' },
  columnGap: '20px',
  rowGap: '10px',
})
const cap = css({ fontFamily: 'display', fontWeight: 'bold', fontSize: '17px', lineHeight: '1.3' })
const big = css({ fontFamily: 'display', fontWeight: 'bold', fontSize: '22px', lineHeight: '1.2' })
const plain = css({ fontSize: '16px', lineHeight: '1.5', marginTop: '6px' })
const muted = css({ fontSize: '16px', lineHeight: '1.5', color: 'textMuted' })
const label = css({
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: 'wide',
  textTransform: 'uppercase',
  color: 'textFaint',
  marginTop: '14px',
})
const figureRow = css({ display: 'flex', alignItems: 'center', gap: '16px' })
const figure = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '64px',
  lineHeight: '1',
  color: 'accent',
  fontVariantNumeric: 'lining-nums',
})
const focus = css({ fontSize: '16px', lineHeight: '1.6', maxWidth: '46ch', marginTop: '6px' })

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={panel}>
      <h2 className={hd}>{title}</h2>
      {children}
    </section>
  )
}

export function AboutPanels() {
  return (
    <div className={stack}>
      <Panel title="Capabilities">
        <ul className={caps}>
          {capabilities.map((c) => (
            <li key={c} className={cap}>
              {c}
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title="Education">
        <div className={big}>{education.school}</div>
        <div className={plain}>{education.degree}</div>
        <div className={muted}>{education.concentration}</div>
        {education.years ? <div className={label}>{education.years}</div> : null}
      </Panel>
      <Panel title="Off the clock">
        <div className={figureRow}>
          <span className={figure}>{personal.holesInOne}</span>
          <span>
            <span
              className={css({
                display: 'block',
                fontSize: '13px',
                fontWeight: 'bold',
                letterSpacing: 'wide',
                textTransform: 'uppercase',
                color: 'textFaint',
              })}
            >
              Holes in one
            </span>
            <span
              className={css({ display: 'block', fontSize: '16px', textTransform: 'capitalize' })}
            >
              {personal.sport}
            </span>
          </span>
        </div>
        <div className={label}>Teams</div>
        <div className={big}>{personal.teams.join(', ')}</div>
        <div className={label}>Current focus</div>
        <p className={focus}>{personal.currentFocus}</p>
      </Panel>
    </div>
  )
}
