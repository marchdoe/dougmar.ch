import { css, cx } from '../../../styled-system/css'

const cabins = [
  { id: 'work', href: '/work', label: 'Work' },
  { id: 'about', href: '/about', label: 'About' },
]

const row = css({
  position: 'absolute',
  zIndex: 1,
  display: 'flex',
  gap: { base: '14px', sm: '20px', xl: '28px' },
})

const cabin = css({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: { base: '92px', sm: '128px', xl: '156px' },
  height: { base: '48px', sm: '64px', xl: '72px' },
  borderRadius: 'md',
  color: 'fieldInk',
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '20px', sm: '28px', xl: '32px' },
  lineHeight: '1',
  borderBottomStyle: 'solid',
  borderBottomWidth: { base: '5px', xl: '7px' },
  _before: {
    content: '""',
    position: 'absolute',
    left: '50%',
    bottom: '100%',
    width: '3px',
    height: { base: '12px', sm: '24px' },
    marginLeft: '-1.5px',
    marginBottom: '0',
    bg: 'borderStrong',
  },
})

const waiting = css({
  bg: 'field',
  borderBottomColor: 'accent',
  _hover: { bg: 'accent' },
})

const boarded = css({ bg: 'accent', borderBottomColor: 'field' })

type CabinsProps = { className: string; current?: 'work' | 'about' }

export function Cabins({ className, current }: CabinsProps) {
  return (
    <nav aria-label="Main" className={cx(row, className)}>
      {cabins.map(({ id, href, label }) => (
        <a
          key={id}
          href={href}
          aria-current={current === id}
          className={cx(cabin, current === id ? boarded : waiting)}
        >
          {label}
        </a>
      ))}
    </nav>
  )
}
