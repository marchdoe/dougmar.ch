import { css } from '../../../styled-system/css'
import { InnerSky } from './InnerSky'
import { Snow } from './Snow'

const title = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '40px', sm: '56px', xl: '4xl' },
  lineHeight: '1',
})

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  marginTop: '24px',
  fontSize: '18px',
  fontWeight: '500',
  textDecoration: 'underline',
  textUnderlineOffset: '5px',
})

export function MissingRun() {
  return (
    <>
      <InnerSky current="work" />
      <Snow>
        <h1 className={title}>No run by that name</h1>
        <a href="/work" className={link}>
          See all the work
        </a>
      </Snow>
    </>
  )
}
