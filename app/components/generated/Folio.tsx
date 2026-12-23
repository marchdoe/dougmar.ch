import { css } from '../../../styled-system/css'
import { Label } from './Label'

const link = css({
  display: 'flex',
  alignItems: 'center',
  minHeight: '48px',
  paddingTop: '8px',
  paddingBottom: '6px',
  paddingRight: '18px',
  fontFamily: 'display',
  fontWeight: 'bold',
  textStyle: 'md',
  '& + a': {
    paddingLeft: '18px',
    borderLeft: '1px solid',
    borderLeftColor: 'border',
  },
})

export function Folio() {
  return (
    <nav
      aria-label="Sections"
      className={css({
        display: 'flex',
        alignItems: 'stretch',
        borderTop: '4px solid',
        borderTopColor: 'borderStrong',
        borderBottom: '1px solid',
        borderBottomColor: 'borderStrong',
        marginTop: '2px',
        position: 'relative',
        _before: {
          content: '""',
          position: 'absolute',
          left: '0',
          right: '0',
          top: '3px',
          borderTop: '1px solid',
          borderTopColor: 'borderStrong',
        },
      })}
    >
      <a href="/work" className={link}>
        Work
      </a>
      <a href="/about" className={link}>
        About
      </a>
      <Label
        className={css({
          display: { base: 'none', md: 'flex' },
          alignItems: 'center',
          marginLeft: 'auto',
        })}
      >
        Christmas in 2 days
      </Label>
    </nav>
  )
}
