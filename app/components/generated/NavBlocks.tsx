import { css, cx } from '../../../styled-system/css'

const LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
]

const block = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  bg: 'field',
  color: 'fieldInk',
  fontFamily: 'display',
  fontWeight: 'bold',
  '& svg': { color: 'accent' },
  _hover: { bg: 'accent', color: 'accentText', '& svg': { color: 'accentText' } },
})

const PLACES = {
  lid: {
    nav: css({
      display: 'grid',
      gridTemplateColumns: { base: '1fr 1fr', md: 'minmax(0, 1fr)' },
      alignContent: { md: 'start' },
      gridColumn: { md: '2' },
      gridRow: { md: '2' },
      gap: { base: '12px', xl: '14px' },
      bg: 'bg',
      position: { xl: 'absolute' },
      right: { xl: 'var(--rail)' },
      top: { xl: '544px' },
      width: { xl: 'min(460px, 32vw)' },
    }),
    link: css({
      minHeight: { base: '56px', md: '72px', xl: '112px' },
      paddingInline: { base: '14px', md: '20px', xl: '28px' },
      fontSize: { base: '20px', md: '28px', xl: '48px' },
      letterSpacing: { base: '-0.015em', xl: '-0.035em' },
      '& svg': {
        width: { base: '18px', xl: '34px' },
        height: { base: '18px', xl: '34px' },
      },
    }),
  },
  head: {
    nav: css({
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '12px',
      marginTop: { base: '16px', md: '0px' },
      paddingInline: { base: 'var(--rail)', md: '0px' },
      position: { md: 'absolute' },
      top: { md: '28px', xl: '36px' },
      right: { md: 'var(--rail)' },
      width: { md: '300px' },
    }),
    link: css({
      minHeight: '56px',
      paddingInline: '14px',
      fontSize: '20px',
      letterSpacing: '-0.015em',
      '& svg': { width: '18px', height: '18px' },
    }),
  },
}

export function NavBlocks({ place }: { place: keyof typeof PLACES }) {
  const styles = PLACES[place]
  return (
    <nav aria-label="Main" className={styles.nav}>
      {LINKS.map(({ href, label }) => (
        <a key={href} href={href} className={cx(block, styles.link)}>
          {label}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            aria-hidden="true"
          >
            <path d="M2 12H21M13 4L21 12L13 20" />
          </svg>
        </a>
      ))}
    </nav>
  )
}
