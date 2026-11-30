import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { drinksBySlug } from '../data/drinks';
import { IngredientIcon } from '../design-system/icons/VeggieIcons';
import type { MetaFunction } from 'react-router';
import { pageMeta } from '../seo/meta';

function ProTipCard({ text }: { text: string }) {
  const [hover, setHover] = useState(false);
  return (
    <section
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        transform: hover ? 'rotate(-0.5deg)' : 'rotate(-1.5deg)',
        background: '#D4E842',
        borderRadius: 16,
        padding: '20px 24px',
        boxShadow: '3px 4px 0 #2A1A4E',
        margin: '8px 12px 24px',
        transition: 'transform 200ms ease',
      }}
    >
      <svg
        width="20" height="28" viewBox="0 0 20 28" fill="none"
        style={{ position: 'absolute', top: -10, right: 16 }}
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="7" fill="#2A1A4E" />
        <circle cx="10" cy="10" r="4" fill="#FDF4E3" />
        <line x1="10" y1="17" x2="10" y2="28" stroke="#2A1A4E" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <p style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: '#2A1A4E', marginBottom: 8 }}>
        💡 Pro Tip
      </p>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600, color: '#2A1A4E', lineHeight: 1.5, margin: 0 }}>
        {text}
      </p>
    </section>
  );
}

export const meta: MetaFunction = ({ params }) => {
  const drink = params.slug ? drinksBySlug[params.slug] : undefined;
  if (!drink) return pageMeta({ title: 'Drink not found', noindex: true });
  return pageMeta({
    title: `How to make ${drink.name.toLowerCase()} at home`,
    description: drink.desc,
    path: `/drink/${drink.id}`,
  });
};

export default function DrinkDetail() {
  const { slug } = useParams<{ slug: string }>();
  const drink = slug ? drinksBySlug[slug] : undefined;

  if (!drink) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-10">
        <Link to="/" className="text-sm text-muted hover:text-cosmos transition-colors">← Back home</Link>
        <p className="mt-8 text-muted">Drink not found.</p>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <Link to="/" className="text-sm text-muted hover:text-cosmos transition-colors">
        ← All ferments
      </Link>

      <div className="mt-6 mb-8">
        {/* Ingredient icon */}
        <div style={{
          width: 160, height: 160, borderRadius: 24,
          background: '#FDF4E3',
          border: '1.5px solid rgba(42,26,78,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 24,
        }}>
          <IngredientIcon name={drink.id} color="#2A1A4E" size={112} />
        </div>

        {/* Origin eyebrow */}
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 700,
          textTransform: 'uppercase', letterSpacing: '0.12em',
          color: '#7A5A9E', margin: '0 0 8px',
        }}>
          {drink.origin}
        </p>

        {/* Name + badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
          <h1 className="text-4xl text-cosmos" style={{ fontFamily: 'var(--font-display)', margin: 0 }}>
            {drink.name}
          </h1>
          <span style={{
            background: '#F4845A', color: '#FDF4E3',
            fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.08em',
            padding: '4px 12px', borderRadius: 999,
          }}>
            Fermented Drink
          </span>
        </div>

        <p className="text-lg text-muted leading-relaxed">{drink.desc}</p>
      </div>

      {/* Fermentation method */}
      <section className="bg-white/60 border border-lavender/30 rounded-2xl p-6 mb-6">
        <h2 className="text-xl text-cosmos mb-4" style={{ fontFamily: 'var(--font-display)' }}>
          {drink.fermentationMethod.name}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.10em', color: '#7A5A9E', marginBottom: 4 }}>
              Starter Culture
            </p>
            <p className="text-sm text-cosmos">{drink.fermentationMethod.starterCulture}</p>
          </div>
          <div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.10em', color: '#7A5A9E', marginBottom: 4 }}>
              Base
            </p>
            <p className="text-sm text-cosmos">{drink.fermentationMethod.base}</p>
          </div>
          <div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.10em', color: '#7A5A9E', marginBottom: 4 }}>
              Sugar / Sweetener
            </p>
            <p className="text-sm text-cosmos">{drink.fermentationMethod.sugarAmount}</p>
          </div>
        </div>
        <div style={{
          background: 'rgba(42,26,78,0.04)', borderRadius: 12,
          padding: '12px 16px',
        }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#2A1A4E', lineHeight: 1.5, margin: 0 }}>
            {drink.fermentationMethod.notes}
          </p>
        </div>
      </section>

      {/* Why it ferments */}
      <section className="mb-6">
        <h2 className="text-xl text-cosmos mb-2" style={{ fontFamily: 'var(--font-display)' }}>
          Why it ferments
        </h2>
        <p className="text-muted leading-relaxed">{drink.fermentReason}</p>
      </section>

      {/* Suggested flavoring */}
      <section className="bg-white/60 border border-lavender/30 rounded-2xl p-6 mb-6">
        <h2 className="text-lg text-cosmos mb-3" style={{ fontFamily: 'var(--font-display)' }}>
          Suggested Flavorings
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {drink.suggestedFlavoring.map(f => (
            <span key={f} style={{
              fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: '0.08em',
              padding: '5px 12px', borderRadius: 999,
              background: 'rgba(122,90,158,0.10)', color: '#7A5A9E',
            }}>
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mb-6">
        <h2 className="text-xl text-cosmos mb-2" style={{ fontFamily: 'var(--font-display)' }}>
          Timeline
        </h2>
        <p className="text-muted leading-relaxed">{drink.timeline}</p>
      </section>

      {/* Pro tip */}
      <ProTipCard text={drink.proTip} />

      {/* Health benefits */}
      <section className="mb-10">
        <h2 className="text-xl text-cosmos mb-3" style={{ fontFamily: 'var(--font-display)' }}>
          Health Benefits
        </h2>
        <ul className="space-y-2">
          {drink.healthBenefits.map(benefit => (
            <li key={benefit} className="flex items-start gap-2 text-sm text-muted">
              <span className="text-sage shrink-0 mt-0.5">✓</span>
              {benefit}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
