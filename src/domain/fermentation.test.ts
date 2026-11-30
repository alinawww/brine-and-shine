import { describe, expect, it } from 'vitest'
import type { Jar } from '../hooks/useJars'
import { getFermentDays, getJarState } from './fermentation'
import { formatFermentDays, hours } from './fermentDays'

const START = '2026-03-01'
const daysAfterStart = (d: number) => new Date(Date.parse(START) + d * 24 * 60 * 60 * 1000)

function jar(overrides: Partial<Jar> = {}): Jar {
  return {
    id: 'j1',
    name: 'Test jar',
    ingredient: 'cucumber', // salt: 3–7 days, vinegar: 1–2 days
    additionalIngredients: [],
    brineType: 'salt',
    spices: [],
    dateStarted: START,
    status: 'fermenting',
    grams: 800,
    jarSize: 'medium',
    ...overrides,
  }
}

describe('getJarState: phase and progress', () => {
  it('is fermenting part-way through', () => {
    const s = getJarState(jar(), daysAfterStart(3.5))
    expect(s.phase).toBe('fermenting')
    expect(s.daysElapsed).toBeCloseTo(3.5)
    expect(s.daysRemaining).toBeCloseTo(3.5)
    expect(s.percent).toBeCloseTo(50)
  })

  it('becomes ready exactly at days.max', () => {
    const s = getJarState(jar(), daysAfterStart(7))
    expect(s.phase).toBe('ready')
    expect(s.percent).toBe(100)
    expect(s.daysRemaining).toBe(0)
  })

  it('stays ready and caps percent past days.max', () => {
    const s = getJarState(jar(), daysAfterStart(30))
    expect(s.phase).toBe('ready')
    expect(s.percent).toBe(100)
  })

  it('reports the ready date as start + days.max', () => {
    expect(getJarState(jar(), daysAfterStart(1)).readyDate).toEqual(daysAfterStart(7))
  })

  it('never reports negative elapsed time for a future start date', () => {
    const s = getJarState(jar(), daysAfterStart(-2))
    expect(s.daysElapsed).toBe(0)
    expect(s.percent).toBe(0)
    expect(s.phase).toBe('fermenting')
  })

  it('does not start the clock for a draft', () => {
    const s = getJarState(jar({ status: 'draft' }), daysAfterStart(10))
    expect(s.phase).toBe('draft')
    expect(s.daysElapsed).toBe(0)
    expect(s.percent).toBe(0)
    expect(s.milestones.every(m => !m.reached)).toBe(true)
  })

  it('keeps an eaten jar eaten even after it would be ready', () => {
    expect(getJarState(jar({ status: 'eaten' }), daysAfterStart(30)).phase).toBe('eaten')
  })

  it('uses the jar brine, not the ingredient default', () => {
    const vinegar = jar({ brineType: 'vinegar' })
    expect(getJarState(vinegar, daysAfterStart(1.5)).phase).toBe('fermenting')
    expect(getJarState(vinegar, daysAfterStart(2)).phase).toBe('ready')
  })

  it('handles hour-scale ferments', () => {
    const onion = jar({ ingredient: 'red-onion', brineType: 'vinegar' }) // 1 hour
    expect(getJarState(onion, daysAfterStart(hours(0.5))).phase).toBe('fermenting')
    expect(getJarState(onion, daysAfterStart(hours(0.5))).percent).toBeCloseTo(50)
    expect(getJarState(onion, daysAfterStart(hours(1))).phase).toBe('ready')
  })

  it('uses the recipe duration for a ready-made jar', () => {
    const kraut = jar({ ingredient: 'sauerkraut' }) // 2–4 weeks
    expect(getJarState(kraut, daysAfterStart(27)).phase).toBe('fermenting')
    expect(getJarState(kraut, daysAfterStart(28)).phase).toBe('ready')
  })

  it('falls back to 7 days and no milestones for an unknown ingredient', () => {
    const s = getJarState(jar({ ingredient: 'pickled-unicorn' }), daysAfterStart(3))
    expect(s.days).toEqual({ min: 7, max: 7 })
    expect(s.milestones).toEqual([])
  })
})

describe('getJarState: milestones', () => {
  it('marks milestones reached once elapsed days pass their day', () => {
    const s = getJarState(jar(), daysAfterStart(1.5))
    const day1 = s.milestones.find(m => m.day === 1)!
    const day2 = s.milestones.find(m => m.day === 2)!
    expect(day1.reached).toBe(true)
    expect(day2.reached).toBe(false)
  })

  it('dates each milestone from the start date, not from now', () => {
    const s = getJarState(jar(), daysAfterStart(20))
    const day2 = s.milestones.find(m => m.day === 2)!
    expect(day2.reachedDate).toEqual(daysAfterStart(2))
  })
})

describe('getFermentDays', () => {
  it('uses the default brine for a custom ingredient when none is given', () => {
    expect(getFermentDays('carrot')).toEqual({ min: 1, max: 1 }) // vinegar default
    expect(getFermentDays('carrot', 'salt')).toEqual({ min: 5, max: 10 })
  })

  it('covers drinks', () => {
    expect(getFermentDays('kombucha')).toEqual({ min: 7, max: 14 })
  })
})

describe('formatFermentDays', () => {
  it.each([
    [{ min: 3, max: 7 }, '3–7 days'],
    [{ min: 1, max: 1 }, '1 day'],
    [{ min: hours(1), max: hours(1) }, '1 hour'],
    [{ min: hours(18), max: 1 }, '18–24 hours'],
    [{ min: 14, max: 28 }, '2–4 weeks'],
    [{ min: 7, max: 14 }, '7–14 days'],
  ])('%o → %s', (days, label) => {
    expect(formatFermentDays(days)).toBe(label)
  })
})
