import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { education } from '../../content/timeline'

const lab = css({
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
  marginBottom: '8px',
})

const tag = css({
  display: 'inline-flex',
  alignItems: 'center',
  paddingBlock: '1',
  paddingInline: '10px',
  border: '1px solid',
  borderColor: 'fieldBorder',
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
})

function Education() {
  return (
    <div>
      <div className={lab}>Education</div>
      <div className={css({ fontFamily: 'display', fontWeight: 'bold', fontSize: 'lg' })}>
        {education.school}
      </div>
      <div className={css({ fontSize: 'base', marginTop: '4px' })}>{education.degree}</div>
      <div className={css({ fontSize: 'sm', color: 'fieldInkMuted' })}>
        {education.concentration}
      </div>
      {education.years ? (
        <div className={css({ fontSize: 'sm', color: 'fieldInkMuted' })}>{education.years}</div>
      ) : null}
    </div>
  )
}

export function FactCard() {
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        marginTop: '48px',
        paddingTop: '28px',
        paddingBottom: '26px',
        paddingInline: { base: '20px', md: '32px' },
        display: 'grid',
        gridTemplateColumns: { base: '1fr', md: 'auto 1fr' },
        columnGap: '48px',
        rowGap: '28px',
      })}
    >
      <div>
        <div
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            textStyle: '5xl',
            lineHeight: '0.9',
          })}
        >
          {personal.holesInOne}
        </div>
        <div
          className={css({
            fontSize: '13px',
            fontWeight: 'bold',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'fieldInkMuted',
            marginTop: '8px',
          })}
        >
          Holes in one
        </div>
      </div>
      <div className={css({ display: 'grid', rowGap: '24px' })}>
        <div>
          <div className={lab}>Plays and follows</div>
          <div className={css({ display: 'flex', flexWrap: 'wrap', gap: '8px' })}>
            <span className={tag}>{personal.sport}</span>
            {personal.teams.map((t) => (
              <span key={t} className={tag}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className={lab}>Current focus</div>
          <p className={css({ fontSize: 'base', maxWidth: '46ch' })}>{personal.currentFocus}</p>
        </div>
        <Education />
      </div>
    </section>
  )
}
