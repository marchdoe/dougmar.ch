import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const wrap = css({
  paddingTop: { base: '40px', md: '56px', xl: '72px' },
  paddingBottom: { base: '48px', md: '64px', xl: '88px' },
  paddingInline: { base: '16px', md: '32px', xl: '48px' },
  xl: { display: 'grid', gridTemplateColumns: '120px 1fr', columnGap: '40px' },
})

const lab = css({
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'textMuted',
  marginBottom: '10px',
  xl: { paddingTop: '8px' },
})

const body = css({
  fontSize: { base: '19px', md: '22px', xl: '28px' },
  lineHeight: { base: '1.5', xl: '1.45' },
  maxWidth: { base: '34em', xl: '30em' },
  color: 'text',
})

export function NotesSection() {
  return (
    <section className={wrap}>
      <div className={lab}>Notes</div>
      <p className={body}>{identity.statement}</p>
    </section>
  )
}
