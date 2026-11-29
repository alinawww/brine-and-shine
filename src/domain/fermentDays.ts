/**
 * How long a ferment takes to become ready, in days (fractions allowed:
 * 1/24 is one hour). A jar is ready at `max`.
 *
 * Kept free of imports so the data files can use it without a cycle.
 */
export interface FermentDays {
  min: number
  max: number
}

const HOUR = 1 / 24

export const hours = (n: number) => n * HOUR

function range(min: number, max: number, unit: string): string {
  const plural = max === 1 ? unit : `${unit}s`
  return min === max ? `${max} ${plural}` : `${min}–${max} ${plural}`
}

/** Short label for card tags, e.g. "3–7 days", "18–24 hours", "2–4 weeks". */
export function formatFermentDays({ min, max }: FermentDays): string {
  if (min < 1 && max <= 1) return range(Math.round(min * 24), Math.round(max * 24), 'hour')
  if (max >= 28 && min % 7 === 0 && max % 7 === 0) return range(min / 7, max / 7, 'week')
  return range(min, max, 'day')
}
