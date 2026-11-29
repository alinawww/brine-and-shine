import { describe, expect, it } from 'vitest'
import { normalizeStartedAt, toDateInputValue, toStartedAt } from './startDate'

// Local-time dates so the tests hold in any timezone.
const now = new Date(2026, 10, 29, 14, 30, 15) // 29 Nov 2026, 14:30:15 local

describe('toStartedAt', () => {
  it('is exactly now when today is picked', () => {
    expect(toStartedAt(toDateInputValue(now), now)).toBe(now.toISOString())
  })

  it('keeps the time of day for a back-dated jar', () => {
    const started = new Date(toStartedAt('2026-11-20', now))
    expect(started.getDate()).toBe(20)
    expect(started.getHours()).toBe(14)
    expect(started.getMinutes()).toBe(30)
  })

  it('falls back to now for an empty or malformed value', () => {
    expect(toStartedAt('', now)).toBe(now.toISOString())
  })
})

describe('normalizeStartedAt', () => {
  it('reads a legacy date-only value as local midnight', () => {
    const d = new Date(normalizeStartedAt('2026-03-01'))
    expect([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()]).toEqual([2026, 2, 1, 0])
  })

  it('leaves full timestamps alone', () => {
    expect(normalizeStartedAt(now.toISOString())).toBe(now.toISOString())
  })
})

describe('toDateInputValue', () => {
  it('uses the local calendar date', () => {
    expect(toDateInputValue(now)).toBe('2026-11-29')
  })
})
