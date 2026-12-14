import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { CardFront, Statement } from './CardFront'
import { NameHeading } from './Headings'

const pageTitle = css({
  marginBottom: '3',
  fontSize: '2xs',
  fontWeight: 'bold',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
})

export function AboutFront() {
  return (
    <CardFront badge="2026" title={<NameHeading name={identity.name} />} role={identity.role}>
      <h2 className={pageTitle}>About</h2>
      <Statement>{identity.statement}</Statement>
    </CardFront>
  )
}
