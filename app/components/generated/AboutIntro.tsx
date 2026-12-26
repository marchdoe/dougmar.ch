import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Snow } from './Snow'

const layout = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'minmax(0, 5fr) minmax(0, 7fr)' },
  columnGap: '64px',
  rowGap: '24px',
  alignItems: 'start',
})

const title = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  textStyle: '4xl',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})

const standfirst = css({
  margin: '0',
  maxWidth: '50ch',
  fontSize: { base: '20px', xl: '24px' },
  lineHeight: '1.5',
})

export function AboutIntro() {
  return (
    <Snow>
      <div className={layout}>
        <h1 className={title}>{identity.name}</h1>
        <p className={standfirst}>{identity.statement}</p>
      </div>
    </Snow>
  )
}
