import { projects } from '../../content/projects'
import { CatalogSection } from './CatalogSection'

export function MoreWork({ slug }: { slug: string }) {
  const rows = projects
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      key: p.slug,
      title: p.title,
      type: p.type,
      year: p.year,
      href: p.depth === 'full' ? `/work/${p.slug}` : (p.externalUrl ?? `/work/${p.slug}`),
    }))
  return <CatalogSection label="More work" rows={rows} />
}
