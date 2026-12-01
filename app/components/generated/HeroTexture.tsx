import { css } from '../../../styled-system/css'

const lines = Array.from({ length: 16 }, (_, i) => i)

const lineCls = css({
  display: 'block',
  fontFamily: 'body',
  fontWeight: 'bold',
  textTransform: 'lowercase',
  fontSize: 'xs',
  lineHeight: '1.9',
  letterSpacing: '0.42em',
  color: 'fieldInk',
})

// The words are drawn as generated content so the watermark stays decoration,
// out of the text layer, while still reading as a visible texture on the field.
const evenCls = css({ _before: { content: '"buildable faithful buildable faithful"' } })
const oddCls = css({ _before: { content: '"faithful buildable faithful buildable"' } })

// Type-as-texture behind the hero word. Lines wrap rather than run off the field.
export function HeroTexture() {
  return (
    <div
      aria-hidden="true"
      className={css({
        position: 'absolute',
        inset: '0',
        zIndex: '0',
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        overflow: 'hidden',
        opacity: '0.14',
      })}
    >
      {lines.map((i) => (
        <span key={i} className={`${lineCls} ${i % 2 ? oddCls : evenCls}`} />
      ))}
    </div>
  )
}
