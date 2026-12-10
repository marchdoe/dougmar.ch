import { css } from '../../../styled-system/css'
import { featuredProject } from '../../content/projects'
import { FeaturedClients } from './FeaturedClients'

function hostOf(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

export function FeaturedPanel() {
  if (!featuredProject) return null
  const p = featuredProject
  const url = p.externalUrl ?? p.liveUrl
  return (
    <section
      id={p.slug}
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: '28px',
        paddingInline: '24px',
        paddingBottom: '30px',
        marginBottom: '8px',
        display: 'flex',
        flexDirection: 'column',
        lg: { paddingTop: '34px', paddingInline: '40px', paddingBottom: '38px' },
      })}
    >
      <div
        className={css({
          fontSize: '12px',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          letterSpacing: '0.14em',
          color: 'fieldInkMuted',
          marginBottom: '8px',
        })}
      >
        Featured
      </div>
      <div
        className={css({
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: '16px',
          flexWrap: 'wrap',
        })}
      >
        <h2
          className={css({
            fontFamily: 'display',
            fontWeight: 'normal',
            textTransform: 'uppercase',
            fontSize: 'clamp(48px, 6vw, 96px)',
            lineHeight: '0.84',
            letterSpacing: '0.005em',
            color: 'fieldInk',
          })}
        >
          {p.title}
        </h2>
        <div
          className={css({
            fontSize: '14px',
            color: 'fieldInkMuted',
            textAlign: 'right',
            lineHeight: '1.4',
          })}
        >
          <div>{p.role}</div>
          <div className={css({ fontVariantNumeric: 'tabular-nums', color: 'fieldInk' })}>
            {p.year} →
          </div>
        </div>
      </div>
      <p
        className={css({
          marginTop: '16px',
          maxWidth: '50ch',
          fontSize: '15px',
          lineHeight: '1.6',
          color: 'fieldInk',
        })}
      >
        {p.problem ?? p.description}
      </p>
      <FeaturedClients clients={p.clients ?? []} />
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={css({
            marginTop: '18px',
            display: 'inline-flex',
            alignItems: 'center',
            alignSelf: 'flex-start',
            gap: '8px',
            minHeight: '44px',
            fontSize: '13px',
            fontWeight: 'bold',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            color: 'fieldInk',
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'fieldInkMuted',
            _hover: { color: 'fieldInkMuted' },
          })}
        >
          {hostOf(url)} ↗
        </a>
      )}
    </section>
  )
}
