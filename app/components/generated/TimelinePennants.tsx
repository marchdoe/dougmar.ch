import { css } from '../../../styled-system/css'
import type { timeline as timelineList } from '../../content/timeline'
import { timeline } from '../../content/timeline'

type Entry = (typeof timelineList)[number]

const row = css({
  display: 'flex',
  flexDirection: { base: 'column', md: 'row' },
  gap: { base: '10px', md: '4px', xl: '8px' },
  flex: { md: '1' },
  minWidth: '0',
})

const item = css({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  flex: { md: '1' },
  minWidth: { md: '0' },
  paddingTop: { md: '22px', xl: '34px' },
  _before: {
    content: '""',
    display: { base: 'none', md: 'block' },
    position: 'absolute',
    top: '0',
    left: '22%',
    width: '2px',
    height: { md: '22px', xl: '34px' },
    bg: 'borderStrong',
  },
  _after: {
    content: '""',
    display: { base: 'none', md: 'block' },
    position: 'absolute',
    top: '0',
    right: '22%',
    width: '2px',
    height: { md: '22px', xl: '34px' },
    bg: 'borderStrong',
  },
  '&:hover [data-cloth]': { transform: 'translateY(6px)' },
})

// Pole #968A86 (ash.400) maps to textFaint, the nearest semantic token.
const pole = css({
  display: { base: 'none', md: 'block' },
  height: '5px',
  bg: 'textFaint',
  marginInline: '-2px',
  borderRadius: 'sm',
  flex: 'none',
})

const cloth = css({
  display: 'flex',
  flexDirection: 'column',
  flex: '1',
  alignItems: { base: 'flex-start', md: 'center' },
  bg: 'field',
  color: 'fieldInk',
  paddingTop: { base: '12px', xl: '20px' },
  paddingInline: { base: '16px', md: '0' },
  paddingBottom: { base: '26px', md: '28px', xl: '40px' },
  transition: 'transform 0.2s',
  clipPath: {
    base: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 12px), 0 100%)',
    md: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 14px), 0 100%)',
    xl: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 20px), 0 100%)',
  },
})

const v = css({
  writingMode: { base: 'horizontal-tb', md: 'vertical-rl' },
  display: 'flex',
  flexDirection: { base: 'column', md: 'row' },
  gap: '4px',
  flex: { md: '1' },
  alignItems: 'flex-start',
})

// In vertical-rl the line box is the column width; 1.2 leading gives the glyphs room.
const company = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '16px', xl: '20px' },
  lineHeight: { base: '1.3', md: '1.2' },
  whiteSpace: { md: 'nowrap' },
})
const role = css({
  fontSize: '14px',
  lineHeight: { base: '1.4', md: '1.2' },
  color: 'fieldInkMuted',
  whiteSpace: { md: 'nowrap' },
})
const year = css({
  order: { base: -1, md: 0 },
  writingMode: { md: 'vertical-rl' },
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: 'wide',
  textTransform: 'uppercase',
  lineHeight: '1.2',
  color: 'fieldInkMuted',
  whiteSpace: 'nowrap',
  marginBottom: { base: '6px', md: '0' },
  marginTop: { md: '10px' },
})

function TimelinePennant({ entry }: { entry: Entry }) {
  return (
    <div className={item}>
      <div className={pole} />
      <div data-cloth="" className={cloth}>
        <div className={v}>
          <div className={company}>{entry.company}</div>
          <div className={role}>{entry.role}</div>
        </div>
        <div className={year}>{entry.year}</div>
      </div>
    </div>
  )
}

export function TimelinePennants() {
  return (
    <div className={row}>
      {timeline.map((entry) => (
        <TimelinePennant key={`${entry.year}-${entry.role}-${entry.company}`} entry={entry} />
      ))}
    </div>
  )
}
