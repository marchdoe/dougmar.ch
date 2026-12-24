import { css } from '../../styled-system/css'
import { BrandLockup } from './BrandLockup'

const labCls = css({
  display: 'block',
  fontFamily: 'display',
  fontSize: '13px',
  lineHeight: '1.35',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: 'textMuted',
})

const dateCls = css({
  display: 'block',
  fontFamily: 'display',
  fontSize: '13px',
  lineHeight: '1.35',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: 'textFaint',
})

const cellCls = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  minHeight: '52px',
  paddingInline: '14px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '20px',
  textDecoration: 'none',
  color: 'text',
  _hover: { bg: 'accent', color: 'accentText', '& span': { color: 'accentText' } },
})

const cellRuleCls = css({ borderLeft: '1px solid', borderLeftColor: 'borderStrong' })

const arrowCls = css({ fontWeight: 'normal', fontSize: '16px', color: 'accent' })

export function Sidebar() {
  return (
    <header
      className={css({
        bg: 'surface',
        border: '1px solid',
        borderColor: 'borderStrong',
        display: 'grid',
        gridTemplateColumns: 'auto 1fr',
        columnGap: '14px',
        rowGap: '12px',
        padding: '14px',
        width: { base: '100%', md: 'calc(50% - 20px)', xl: 'calc((100% - 264px) / 3 + 72px)' },
      })}
    >
      <BrandLockup variant="mark-only-md" mode="original" />
      <div className={css({ alignSelf: 'center' })}>
        <span className={labCls}>Proof 1, for review</span>
        <span className={dateCls}>Thu 24 Dec 2026</span>
      </div>
      <nav
        aria-label="Primary"
        className={css({
          gridColumn: '1 / -1',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          borderTop: '1px solid',
          borderTopColor: 'borderStrong',
          marginInline: '-14px',
          marginBottom: '-14px',
        })}
      >
        <a href="/work" className={cellCls}>
          Work <span className={arrowCls}>→</span>
        </a>
        <a href="/about" className={`${cellCls} ${cellRuleCls}`}>
          About <span className={arrowCls}>→</span>
        </a>
      </nav>
    </header>
  )
}
