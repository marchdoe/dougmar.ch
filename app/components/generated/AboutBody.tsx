import { css } from '../../../styled-system/css'
import { identity, personal } from '../../content/about'
import { education } from '../../content/timeline'
import { Capabilities } from './Capabilities'
import { FactList } from './FactList'
import { HolesInOne } from './HolesInOne'
import { Timeline } from './Timeline'

const body = css({
  width: '100%',
  maxWidth: '1536px',
  marginInline: 'auto',
  paddingInline: { base: '20px', sm: '32px', lg: '48px' },
  paddingTop: { base: '28px', lg: '32px' },
  paddingBottom: { base: '64px', lg: '96px' },
})

const statement = css({
  margin: '0',
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: 'clamp(26px, 2.3vw, 32px)',
  lineHeight: '1.35',
  maxWidth: '50ch',
})

const columns = css({
  marginTop: { base: '56px', lg: '72px' },
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', lg: 'minmax(0, 1.4fr) minmax(0, 1fr)' },
  columnGap: '80px',
  rowGap: '56px',
  alignItems: 'start',
})

const side = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', rowGap: '56px' })

export function AboutBody() {
  return (
    <div className={body}>
      <p className={statement}>{identity.statement}</p>
      <div className={columns}>
        <Timeline />
        <div className={side}>
          <Capabilities />
          <FactList
            title="Education"
            facts={[
              { label: 'School', value: education.school },
              { label: 'Degree', value: education.degree },
              { label: 'Focus', value: education.concentration },
              { label: 'Years', value: education.years },
            ]}
          />
          <FactList
            title="Off the clock"
            facts={[
              { label: 'Sport', value: personal.sport },
              { label: 'Teams', value: personal.teams.join(', ') },
              { label: 'Now', value: personal.currentFocus },
            ]}
          />
          <HolesInOne />
        </div>
      </div>
    </div>
  )
}
