import { describe, expect, it } from 'vitest'
import { INGREDIENTS, READY_MADE } from '../data/ingredients'
import { isoDuration, recipeJsonLd } from './recipe'

describe('recipeJsonLd', () => {
  it.each([...INGREDIENTS, ...READY_MADE].map(i => i.id))('%s has ingredients, steps and a time', slug => {
    const recipe = recipeJsonLd(slug)!
    expect(recipe['@type']).toBe('Recipe')
    expect((recipe.recipeIngredient as string[]).length).toBeGreaterThanOrEqual(2)
    expect((recipe.recipeInstructions as unknown[]).length).toBeGreaterThanOrEqual(3)
    expect(recipe.totalTime).toMatch(/^P(T\d+H|\d+D)$/)
  })

  it('names the main ingredient and lists bullets without markdown', () => {
    const recipe = recipeJsonLd('cucumber')!
    expect(recipe.recipeIngredient).toEqual(expect.arrayContaining(['1kg cucumbers', '1L cold water']))
    expect(JSON.stringify(recipe)).not.toContain('**')
  })

  it('is undefined for unknown slugs', () => {
    expect(recipeJsonLd('nope')).toBeUndefined()
  })
})

describe('isoDuration', () => {
  it('uses hours under a day and days otherwise', () => {
    expect(isoDuration(1 / 24)).toBe('PT1H')
    expect(isoDuration(7)).toBe('P7D')
  })
})
