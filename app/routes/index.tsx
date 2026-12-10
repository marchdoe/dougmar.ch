import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { SiteCallout } from '../components/SiteCallout'
import { CatalogSection } from '../components/generated/CatalogSection'
import { FeaturedPanel } from '../components/generated/FeaturedPanel'
import { HeroPhrase } from '../components/generated/HeroPhrase'
import { PaperField } from '../components/generated/PaperField'
import { Reveal } from '../components/generated/Reveal'
import { experiments, selectedWork } from '../content/projects'

export const Route = createFileRoute('/')({ component: HomePage })

const selectedRows = selectedWork.map((p) => ({
  key: p.slug,
  title: p.title,
  type: p.type,
  year: p.year,
  href: `/work/${p.slug}`,
}))

const experimentRows = experiments.map((p) => ({
  key: p.slug,
  title: p.title,
  type: p.type,
  year: p.year,
  href: p.externalUrl ?? `/work/${p.slug}`,
}))

function HomePage() {
  return (
    <>
      {/* The phrase is painted in the pine rail; this h1 carries it for the outline,
          wrapped to the column's full width and clipped from view. */}
      <h1
        className={css({
          position: 'absolute',
          top: '0',
          left: '0',
          width: '100%',
          margin: '0',
          whiteSpace: 'normal',
          bg: 'bg',
          color: 'text',
          clipPath: 'inset(50%)',
          pointerEvents: 'none',
        })}
      >
        <HeroPhrase />
      </h1>
      <PaperField>
        <Reveal>
          <FeaturedPanel />
        </Reveal>
        <Reveal>
          <CatalogSection label="Selected Work" rows={selectedRows} />
        </Reveal>
        <Reveal>
          <CatalogSection label="Experiments" rows={experimentRows} />
        </Reveal>
      </PaperField>
      <SiteCallout />
    </>
  )
}
