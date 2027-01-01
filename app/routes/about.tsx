import { createFileRoute } from '@tanstack/react-router'
import { CapabilitiesSheet } from '../components/generated/CapabilitiesSheet'
import { EducationSheet } from '../components/generated/EducationSheet'
import { march } from '../components/generated/months'
import { PersonalSheet } from '../components/generated/PersonalSheet'
import { Prose } from '../components/generated/Prose'
import { SheetRow } from '../components/generated/SheetRow'
import { TimelineSheet } from '../components/generated/TimelineSheet'
import { TitleSheet } from '../components/generated/TitleSheet'
import { identity } from '../content/about'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <TitleSheet
        month={march}
        ground="surface"
        title={identity.name}
        meta="2027"
        note={identity.role}
      />
      <SheetRow head="What I do">
        <Prose text={identity.statement} lead />
      </SheetRow>
      <TimelineSheet />
      <CapabilitiesSheet />
      <EducationSheet />
      <PersonalSheet />
    </>
  )
}
