import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { CardBack } from './CardBack'
import { CardFront, Statement } from './CardFront'
import { NameHeading } from './Headings'

const table = css({
  paddingTop: { base: '20px', sm: '40px', xl: '44px' },
  paddingInline: { base: '12px', sm: '32px', xl: '48px' },
  paddingBottom: { base: '40px', sm: '56px', xl: '60px' },
})

const set = css({
  display: 'grid',
  gridTemplateColumns: { base: '1fr', xl: '1fr 1fr' },
  gap: { base: '26px', xl: '64px' },
  alignItems: { xl: 'stretch' },
  maxWidth: { base: '600px', xl: '1200px' },
  marginInline: 'auto',
})

const front = css({
  margin: '0',
  display: { xl: 'flex' },
  flexDirection: { xl: 'column' },
  transform: { xl: 'rotate(-1deg)' },
})

const back = css({
  margin: '0',
  display: { xl: 'flex' },
  flexDirection: { xl: 'column' },
  transform: { xl: 'rotate(0.8deg)' },
})

// #26323C has no token; textMuted is the nearest ink.
const caption = css({
  marginTop: '10px',
  fontSize: '2xs',
  fontWeight: 'bold',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'textMuted',
  display: 'flex',
  justifyContent: 'space-between',
})

export function HomeSet() {
  return (
    <main className={table}>
      <div className={set}>
        <figure className={front}>
          <CardFront
            badge="2026"
            title={<NameHeading name={identity.name} />}
            role={identity.role}
            tall
          >
            <Statement>{identity.statement}</Statement>
          </CardFront>
          <figcaption className={caption}>
            <span>Front</span>
            <span>Ashburn, Va.</span>
          </figcaption>
        </figure>
        <figure className={back}>
          <CardBack />
          <figcaption className={caption}>
            <span>Back</span>
            <span>Card 1 of 1</span>
          </figcaption>
        </figure>
      </div>
    </main>
  )
}
