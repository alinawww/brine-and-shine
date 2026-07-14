import { DarkPanel, PanelSectionLabel, StatBox, Pill, StickyNote } from '../design-system'
import { type ReadyMade } from '../data/ingredients'
import { getScaledReadyMadeRecipe } from '../utils/scaleRecipe'
import { renderLines } from './RecipeCard'

interface Props {
  recipe: ReadyMade
  grams: number
}

export default function ReadyMadeRecipeCard({ recipe, grams }: Props) {
  const scaled = getScaledReadyMadeRecipe(recipe.id, grams)

  return (
    <DarkPanel radius={20} padding="24px 28px">
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: '#FDF4E3', margin: 0 }}>
            {recipe.name}
          </h3>
          <Pill variant="lime" size="sm">{recipe.region}</Pill>
        </div>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'rgba(253,244,227,0.55)', margin: '0 0 10px' }}>
          Classic recipe
        </p>
        <Pill variant="lime">Scaled for {grams}g</Pill>
      </div>

      {scaled ? (
        <>
          {/* Ingredients */}
          <div style={{ marginBottom: 24 }}>
            <PanelSectionLabel>🥬 Ingredients</PanelSectionLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {renderLines(scaled.ingredients, 'ri')}
            </div>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', marginBottom: 24 }} />

          {/* Spices */}
          <div style={{ marginBottom: 24 }}>
            <PanelSectionLabel>🌿 Spices</PanelSectionLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {renderLines(scaled.spices, 'rs')}
            </div>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: 12, fontStyle: 'italic',
              color: 'rgba(253,244,227,0.32)', marginTop: 10,
            }}>
              Quantities scale automatically with your weight
            </p>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', marginBottom: 24 }} />

          {/* Method */}
          <div style={{ marginBottom: 24 }}>
            <PanelSectionLabel>📋 Method</PanelSectionLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {renderLines(scaled.method, 'rm')}
            </div>
          </div>
        </>
      ) : (
        // Fallback for a ready-made recipe without authored quantities/method yet
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
          <div>
            <PanelSectionLabel>🥬 Ingredients</PanelSectionLabel>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 5 }}>
              {recipe.ingredients.map((ing, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  <span style={{ color: '#D4E842', flexShrink: 0, marginTop: 2, fontSize: 10 }}>•</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'rgba(253,244,227,0.85)', lineHeight: 1.4 }}>
                    {ing}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <PanelSectionLabel>🌿 Spices</PanelSectionLabel>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 5 }}>
              {recipe.spices.map((spice, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  <span style={{ color: '#D4E842', flexShrink: 0, marginTop: 2, fontSize: 10 }}>•</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'rgba(253,244,227,0.85)', lineHeight: 1.4 }}>
                    {spice}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Timeline */}
      <StatBox label="⏳ Timeline">{recipe.timeline}</StatBox>

      {/* Pro Tip */}
      <StickyNote text={recipe.proTip} margin="8px 4px 0" />
    </DarkPanel>
  )
}
