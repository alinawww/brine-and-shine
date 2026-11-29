import type { Jar } from '../hooks/useJars'
import { BRINE_VARIANTS } from '../data/brineVariants'
import { INGREDIENTS, READY_MADE, type BrineType } from '../data/ingredients'
import { DRINKS } from '../data/drinks'
import { MILESTONES, type Milestone } from '../data/milestones'
import type { FermentDays } from './fermentDays'

export type { FermentDays } from './fermentDays'

/** Where a Jar is in its ferment. `ready` is worked out from the dates, never stored. */
export type Phase = 'draft' | 'fermenting' | 'ready' | 'eaten'

export interface MilestoneState extends Milestone {
  reached: boolean
  reachedDate: Date
}

export interface JarState {
  phase: Phase
  days: FermentDays
  /** Fractional, never negative. Zero for drafts. */
  daysElapsed: number
  /** Fractional, never negative. */
  daysRemaining: number
  /** 0–100 */
  percent: number
  /** Start date + days.max */
  readyDate: Date
  milestones: MilestoneState[]
}

const MS_PER_DAY = 1000 * 60 * 60 * 24
const FALLBACK_DAYS: FermentDays = { min: 7, max: 7 }

/**
 * Ferment days for anything that can be fermented: a custom ingredient
 * (in the given brine, or its default), a ready-made recipe, or a drink.
 * Unknown ids fall back to 7 days.
 */
export function getFermentDays(id: string, brineType?: BrineType): FermentDays {
  const custom = INGREDIENTS.find(i => i.id === id)
  if (custom) return BRINE_VARIANTS[id][brineType ?? custom.brineDefault].days
  return (
    READY_MADE.find(r => r.id === id)?.days ??
    DRINKS.find(d => d.id === id)?.days ??
    FALLBACK_DAYS
  )
}

/** Brine-specific milestones (`cucumber:vinegar`) win over ingredient-wide ones. */
function getMilestones(id: string, brineType: BrineType): Milestone[] {
  return MILESTONES[`${id}:${brineType}`] ?? MILESTONES[id] ?? []
}

function getPhase(jar: Jar, daysElapsed: number, days: FermentDays): Phase {
  if (jar.status === 'draft') return 'draft'
  if (jar.status === 'eaten') return 'eaten'
  return daysElapsed >= days.max ? 'ready' : 'fermenting'
}

/** Everything about where a Jar is in its ferment, as of `now`. */
export function getJarState(jar: Jar, now: Date): JarState {
  const days = getFermentDays(jar.ingredient, jar.brineType)
  const start = new Date(jar.dateStarted).getTime()
  const daysElapsed =
    jar.status === 'draft' ? 0 : Math.max(0, (now.getTime() - start) / MS_PER_DAY)

  return {
    phase: getPhase(jar, daysElapsed, days),
    days,
    daysElapsed,
    daysRemaining: Math.max(0, days.max - daysElapsed),
    percent: Math.min(100, (daysElapsed / days.max) * 100),
    readyDate: new Date(start + days.max * MS_PER_DAY),
    milestones: getMilestones(jar.ingredient, jar.brineType).map(m => ({
      ...m,
      reached: daysElapsed >= m.day,
      reachedDate: new Date(start + m.day * MS_PER_DAY),
    })),
  }
}
