import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { BrandLockup } from '../BrandLockup'

export function PageMark() {
  return (
    <div className={css({ marginBottom: '20px' })}>
      <a
        href="/"
        aria-label={`${identity.name}, home`}
        className={css({ display: 'inline-block' })}
      >
        <BrandLockup variant="mark-only-md" mode="original" />
      </a>
    </div>
  )
}
