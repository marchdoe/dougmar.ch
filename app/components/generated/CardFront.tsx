import type { ReactNode } from 'react'
import { css, cx } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'
import { CardShell } from './Stock'

const panel = css({
  bg: 'field',
  color: 'fieldInk',
  borderRadius: 'sm',
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  overflow: 'clip',
  flex: '1',
})

const tallPanel = css({ minHeight: { xl: '736px' } })

const top = css({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '12px',
  paddingTop: { base: '14px', sm: '18px', xl: '22px' },
  paddingInline: { base: '14px', sm: '18px', xl: '24px' },
})

const markLink = css({
  display: 'block',
  padding: '2px',
  color: 'fieldInk',
  _hover: { color: 'fieldInk' },
})

const badgeCls = css({
  fontSize: '2xs',
  fontWeight: 'bold',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
  border: '1.5px solid',
  borderColor: 'fieldBorder',
  paddingTop: '6px',
  paddingInline: '8px',
  paddingBottom: '5px',
  lineHeight: '1',
  marginTop: '4px',
  textAlign: 'right',
})

const windowCls = css({
  flex: '1',
  paddingTop: { base: '20px', sm: '30px' },
  paddingInline: { base: '16px', sm: '22px', xl: '26px' },
  paddingBottom: { base: '30px', sm: '40px', xl: '34px' },
})

const statement = css({
  margin: '0',
  fontWeight: 'normal',
  fontSize: { base: '16px', sm: '20px', xl: '24px' },
  lineHeight: { base: '1.5', sm: '1.46', xl: '1.42' },
  color: 'fieldInk',
  maxWidth: '34em',
})

const banner = css({
  bg: 'text',
  color: 'fieldInk',
  marginTop: 'auto',
  paddingTop: { base: '28px', sm: '36px', xl: '42px' },
  paddingInline: { base: '14px', sm: '20px', xl: '26px' },
  paddingBottom: { base: '16px', sm: '20px', xl: '22px' },
  clipPath: {
    base: 'polygon(0 18px,100% 0,100% 100%,0 100%)',
    sm: 'polygon(0 24px,100% 0,100% 100%,0 100%)',
  },
})

// #C9D3DA has no token; fieldInkMuted is the nearest light ink.
const roleCls = css({
  marginTop: '14px',
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '80ms',
  _before: { content: '""', width: '22px', height: '4px', bg: 'accent', flex: 'none' },
})

// At 360 the tab bar holds to the foot of the screen while the card is in view,
// so Work and About sit inside the first fold. From md it rests at the card's foot.
const tabs = css({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  bg: 'text',
  borderTop: '1px solid',
  borderTopColor: 'textMuted',
  position: { base: 'sticky', md: 'static' },
  bottom: '0',
  zIndex: 2,
})

const tab = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  minHeight: '52px',
  paddingInline: { base: '14px', sm: '20px', xl: '26px' },
  fontFamily: 'display',
  fontStyle: 'italic',
  fontWeight: 'bold',
  fontSize: '20px',
  textTransform: 'uppercase',
  textDecoration: 'none',
  color: 'fieldInk',
  _hover: { bg: 'accent', color: 'fieldInk' },
  '&:hover span': { color: 'fieldInk' },
})

const tabRule = css({ borderLeft: '1px solid', borderLeftColor: 'textMuted' })

// #9FC6E2 has no token; fieldInkMuted is the nearest light blue ink.
const arrow = css({ fontStyle: 'normal', color: 'fieldInkMuted' })

function NavTabs() {
  return (
    <nav aria-label="Primary" className={tabs}>
      <a href="/work" className={tab}>
        Work <span className={arrow}>→</span>
      </a>
      <a href="/about" className={cx(tab, tabRule)}>
        About <span className={arrow}>→</span>
      </a>
    </nav>
  )
}

export function Statement({ children }: { children: ReactNode }) {
  return <p className={statement}>{children}</p>
}

type Props = {
  badge: string
  title: ReactNode
  role?: string
  tall?: boolean
  children: ReactNode
}

export function CardFront({ badge, title, role, tall, children }: Props) {
  return (
    <CardShell>
      <div className={cx(panel, tall ? tallPanel : undefined)}>
        <div className={top}>
          <a href="/" aria-label="Doug March, home" className={markLink}>
            <BrandLockup variant="mark-only-md" mode="original" roleLine />
          </a>
          <span className={badgeCls}>{badge}</span>
        </div>
        <div className={windowCls}>{children}</div>
        <div className={banner}>
          {title}
          {role ? <div className={roleCls}>{role}</div> : null}
        </div>
        <NavTabs />
      </div>
    </CardShell>
  )
}
