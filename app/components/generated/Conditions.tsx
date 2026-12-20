import { css, cx } from '../../../styled-system/css'

const ITEMS = [
  { k: 'Sky', v: 'Partly cloudy' },
  { k: 'Feels like', v: '22.8°F' },
  { k: 'Humidity', v: '77%' },
  { k: 'Wind', v: 'SW 3.8 mph' },
  { k: 'Sunrise', v: '07:30' },
  { k: 'Sunset', v: '16:46' },
]

const dt = css({
  fontSize: '12px',
  lineHeight: '1.55',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'textFaint',
  fontWeight: '600',
})
const dd = css({ fontSize: '15px', lineHeight: '1.3', color: 'text' })

export function Conditions({ full, className }: { full: boolean; className: string }) {
  const rows = full ? ITEMS : ITEMS.slice(0, 4)
  return (
    <dl className={cx(css({ display: 'grid' }), className)}>
      {rows.map((r) => (
        <div key={r.k}>
          <dt className={dt}>{r.k}</dt>
          <dd className={dd}>{r.v}</dd>
        </div>
      ))}
    </dl>
  )
}
