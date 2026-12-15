import { css } from '../../../styled-system/css'
import { InteriorCourt } from './InteriorCourt'

const body = css({
  paddingBlock: { base: '40px', md: '64px' },
  paddingInline: { base: '20px', md: '48px', xl: 'calc(4.3 * var(--ft))' },
  fontSize: '18px',
  lineHeight: '1.5',
})

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  fontWeight: '600',
  color: 'accent',
  textDecoration: 'underline',
  textUnderlineOffset: '5px',
})

export function MissingProject() {
  return (
    <>
      <InteriorCourt title="No basket" page="work" />
      <div className={body}>
        <p>There is no project at this address.</p>
        <a href="/work" className={link}>
          See all work
        </a>
      </div>
    </>
  )
}
