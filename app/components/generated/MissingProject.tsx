import { css } from '../../../styled-system/css'
import { PageHead } from './PageHead'

export function MissingProject() {
  return (
    <>
      <PageHead title="No such project" />
      <div
        className={css({
          maxWidth: '1440px',
          marginInline: 'auto',
          paddingInline: { base: '20px', sm: '48px' },
          paddingTop: '48px',
          paddingBottom: '96px',
        })}
      >
        <a
          href="/work"
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: '44px',
            textStyle: 'lg',
            fontWeight: 'bold',
            textDecoration: 'underline',
            textUnderlineOffset: '0.2em',
          })}
        >
          See all the work
        </a>
      </div>
    </>
  )
}
