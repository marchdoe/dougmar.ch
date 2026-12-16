import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'
import { BannerNav } from './BannerNav'
import { WideHang } from './Hang'

const cloth = css({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  flex: '1',
  alignItems: 'center',
  textAlign: 'center',
  bg: 'field',
  color: 'fieldInk',
  paddingTop: { base: '20px', md: '28px', xl: '34px' },
  paddingInline: { base: '22px', xl: '34px' },
  paddingBottom: { base: '54px', md: '70px', xl: '86px' },
  minHeight: { xl: '640px' },
  justifyContent: { xl: 'center' },
  clipPath: {
    base: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 34px), 0 100%)',
    md: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 40px), 0 100%)',
    xl: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 52px), 0 100%)',
  },
})

const eyebrow = css({
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: 'widest',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '80ms',
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: 'clamp(64px, calc(5.93vw + 42.7px), 128px)',
  lineHeight: '0.92',
  letterSpacing: '-0.015em',
  textTransform: 'none',
  textAlign: 'center',
  color: 'fieldInk',
  marginTop: { base: '10px', md: '14px' },
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})

const line = css({ display: 'block' })

const role = css({
  marginTop: { base: '16px', md: '22px' },
  width: '100%',
  fontSize: { base: '14px', xl: '15px' },
  fontWeight: 'bold',
  letterSpacing: 'wide',
  textTransform: 'uppercase',
  paddingBlock: { base: '8px', md: '10px' },
  borderTop: '2px solid',
  borderTopColor: 'fieldBorder',
  borderBottom: '2px solid',
  borderBottomColor: 'fieldBorder',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '160ms',
})

const mark = css({ flex: 'none', marginTop: { base: '18px', md: '26px', xl: '34px' } })

type Props = { eyebrow: string; lines: string[]; role: string }

export function NameBanner({ eyebrow: label, lines, role: roleLine }: Props) {
  return (
    <WideHang>
      <div className={cloth}>
        <div className={eyebrow}>{label}</div>
        <h1 className={heading}>
          {lines.map((word) => (
            <span key={word} className={line}>
              {word}
            </span>
          ))}
        </h1>
        <div className={role}>{roleLine}</div>
        <BannerNav />
        <BrandLockup variant="mark-only-md" mode="original" className={mark} />
      </div>
    </WideHang>
  )
}
