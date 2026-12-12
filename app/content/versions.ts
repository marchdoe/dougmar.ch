import { liveRail } from './rail'

/**
 * How the site names each pipeline version, and which white paper explains it.
 * The start dates live in scripts/utils/archive-record.js (PIPELINE_VERSIONS).
 * Version 1's paper is its last night's sealed copy of /work/dougmar-ch
 * (Spec 14 item 25); version 2's is the live one.
 */
const pipelineVersions: Record<string, { label: string; paper: string }> = {
  v1: { label: 'Version 1', paper: '/archive/2026-12-11/work/dougmar-ch.html' },
  v2: { label: 'Version 2', paper: liveRail.whitePaper.href },
}

/** The versions in order, for pages that list them all. */
export const pipelineVersionIds = ['v1', 'v2'] as const

export function pipelineVersionInfo(id: string | null | undefined) {
  return id ? (pipelineVersions[id] ?? null) : null
}
