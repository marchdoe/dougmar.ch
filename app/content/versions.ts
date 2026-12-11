import { liveRail } from './rail'

/**
 * How the site names each pipeline version, and which white paper explains it.
 * The start dates live in scripts/utils/archive-record.js (PIPELINE_VERSIONS).
 * When version 2 ships (Spec 14 items 24-25), v1's paper moves to its frozen copy.
 */
const pipelineVersions: Record<string, { label: string; paper: string }> = {
  v1: { label: 'Version 1', paper: liveRail.whitePaper.href },
  v2: { label: 'Version 2', paper: liveRail.whitePaper.href },
}

export function pipelineVersionInfo(id: string | null | undefined) {
  return id ? (pipelineVersions[id] ?? null) : null
}
