import { css } from '../../../styled-system/css'
import { capabilities } from '../../content/timeline'
import { Head } from './Head'

const list = css({
  listStyle: 'none',
  margin: '0',
  padding: '0',
  borderTop: '3px solid',
  borderTopColor: 'borderStrong',
})

const row = css({
  paddingBlock: '10px',
  fontSize: '17px',
  lineHeight: '1.45',
  fontWeight: '500',
  borderBottom: '1px solid',
  borderBottomColor: 'border',
})

export function Capabilities() {
  return (
    <section>
      <Head>Capabilities</Head>
      <ul className={list}>
        {capabilities.map((capability) => (
          <li key={capability} className={row}>
            {capability}
          </li>
        ))}
      </ul>
    </section>
  )
}
