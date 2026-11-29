/**
 * A Jar's `dateStarted` is a full ISO timestamp, so hour-scale ferments
 * (red onion in vinegar: 1 hour) start their clock when the jar was
 * actually started, not at midnight.
 */

const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/

const pad = (n: number) => String(n).padStart(2, '0')

/** Local calendar date as an <input type="date"> value, e.g. "2026-11-29". */
export function toDateInputValue(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/**
 * The picked calendar day at the current local time of day. For today that
 * is exactly `now`; for a back-dated jar it is the best guess available.
 */
export function toStartedAt(pickedDate: string, now: Date): string {
  const m = DATE_ONLY.exec(pickedDate)
  if (!m) return now.toISOString()
  const started = new Date(now)
  started.setFullYear(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  return started.toISOString()
}

/**
 * Older jars stored a bare "YYYY-MM-DD", which `new Date()` reads as UTC
 * midnight (the previous day west of UTC). Read it as local midnight instead.
 */
export function normalizeStartedAt(stored: string): string {
  const m = DATE_ONLY.exec(stored)
  if (!m) return stored
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).toISOString()
}

/** "29 Nov 2026" */
export function formatStartDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}
