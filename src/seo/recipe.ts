import { INGREDIENTS, READY_MADE, type GridItem } from '../data/ingredients'
import { BRINE_VARIANTS } from '../data/brineVariants'
import { READY_MADE_RECIPES } from '../data/readyMadeRecipes'
import type { FermentDays } from '../domain/fermentDays'
import { SITE_NAME, SITE_URL } from './meta'

/** schema.org Recipe for a guide page, or undefined if the guide has no recipe text. */
export function recipeJsonLd(slug: string): Record<string, unknown> | undefined {
  const item: GridItem | undefined = [...INGREDIENTS, ...READY_MADE].find(i => i.id === slug)
  if (!item) return undefined

  let ingredientText: string, methodText: string, days: FermentDays
  if (item.cardType === 'readymade') {
    const recipe = READY_MADE_RECIPES[item.id]
    if (!recipe) return undefined
    ingredientText = `${recipe.ingredients}\n${recipe.spices}`
    methodText = recipe.method
    days = item.days
  } else {
    const variant = BRINE_VARIANTS[item.id]?.[item.brineDefault]
    if (!variant) return undefined
    ingredientText = `${variant.brine}\n${variant.aromatics}`
    methodText = variant.method
    days = variant.days
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: item.cardType === 'readymade' ? item.name : `Pickled ${item.name.toLowerCase()}`,
    description: item.desc,
    url: `${SITE_URL}/ingredient/${item.id}`,
    image: [`${SITE_URL}/og-image.png`],
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    recipeCategory: 'Pickles',
    ...(item.cardType === 'readymade' && { recipeCuisine: item.region }),
    keywords: [...item.tags, 'pickling', 'fermentation'].join(', '),
    recipeYield: '1 jar',
    totalTime: isoDuration(days.max),
    recipeIngredient: ingredients(ingredientText),
    recipeInstructions: steps(methodText).map(text => ({ '@type': 'HowToStep', text })),
  }
}

const stripMarkdown = (s: string) => s.replace(/\*\*/g, '').trim()

/** "**For 1kg cucumbers:**" headers name the main ingredient; "•" lines are the rest. */
export function ingredients(text: string): string[] {
  const main = [...text.matchAll(/For ([^:\n]+):/g)].map(m => stripMarkdown(m[1]))
  const bullets = text
    .split('\n')
    .filter(l => l.trim().startsWith('•'))
    .map(l => stripMarkdown(l.trim().slice(1)))
  return [...new Set([...main.slice(0, 1), ...bullets])]
}

/** Numbered lines ("1. Wash…") of a method. */
export function steps(text: string): string[] {
  return text
    .split('\n')
    .map(l => l.trim().match(/^\d+\.\s+(.+)$/)?.[1])
    .filter((s): s is string => !!s)
    .map(stripMarkdown)
}

/** ISO 8601 duration for a ferment time in days (fractions are hours). */
export function isoDuration(days: number): string {
  return days < 1 ? `PT${Math.round(days * 24)}H` : `P${Math.round(days)}D`
}
