import { css } from '../../../styled-system/css'
import { BarPage } from './BarPage'
import { BarTitle } from './BarTitle'

const cell = css({
  gridColumn: '2',
  gridRow: '1 / span 2',
  minWidth: '0px',
  paddingTop: '32px',
  paddingBottom: '64px',
  paddingLeft: { base: '18px', md: '28px', xl: '72px' },
  paddingRight: { base: '16px', md: '32px', xl: '48px' },
  fontSize: '18px',
  lineHeight: '28px',
})

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  fontWeight: 'bold',
  textDecoration: 'underline',
  textUnderlineOffset: '4px',
})

export function MissingProject() {
  return (
    <BarPage figure="404" heading={<BarTitle title="Not found" />}>
      <div className={cell}>
        <p>There is no project at this address.</p>
        <a href="/work" className={link}>
          See all projects
        </a>
      </div>
    </BarPage>
  )
}
