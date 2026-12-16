import { css } from '../../../styled-system/css'

const nav = css({
  display: 'flex',
  width: '100%',
  marginTop: { base: '16px', md: '22px' },
  gap: '10px',
})

// Mockup ink #A30C25 (wings.700) has no semantic token; field (wings.600) is the nearest.
const link = css({
  flex: '1',
  minHeight: '48px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '20px',
  lineHeight: '1',
  bg: 'fieldInk',
  color: 'field',
  _hover: { bg: 'fieldInkMuted', color: 'field' },
})

const linkInverse = css({
  flex: '1',
  minHeight: '48px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '20px',
  lineHeight: '1',
  bg: 'field',
  color: 'fieldInk',
  _hover: { bg: 'fieldInkMuted', color: 'field' },
})

export function BannerNav({ inverse }: { inverse?: boolean }) {
  const cls = inverse ? linkInverse : link
  return (
    <nav aria-label="Primary" className={nav}>
      <a href="/work" className={cls}>
        Work
      </a>
      <a href="/about" className={cls}>
        About
      </a>
    </nav>
  )
}
