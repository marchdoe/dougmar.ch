import { css } from '../../../styled-system/css'

const row = css({
  display: 'flex',
  flexWrap: 'wrap',
  columnGap: '28px',
  rowGap: '4px',
  marginTop: '32px',
  paddingLeft: { base: '18px', md: '28px', xl: '72px' },
  paddingRight: { base: '16px', md: '32px', xl: '48px' },
})

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  fontSize: '16px',
  fontWeight: 'bold',
  color: 'text',
})

const underline = css({ borderBottom: '2px solid', borderBottomColor: 'accent' })

export function CaseLinks({ liveUrl, githubUrl }: { liveUrl?: string; githubUrl?: string }) {
  const links = [
    { label: 'Visit the live site', href: liveUrl },
    { label: 'Source on GitHub', href: githubUrl },
  ]
  return (
    <div className={row}>
      {links.map(({ label, href }) =>
        href ? (
          <a key={label} href={href} className={link}>
            <span className={underline}>{label}</span>
          </a>
        ) : null
      )}
    </div>
  )
}
