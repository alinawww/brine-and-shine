## Brine & Shine design system — conventions

**Router dependency.** `AppHeader`, `LinkCard`, and `NotificationPanel` render react-router-dom's `<Link>` internally (for nav links, the card's click-through, and each notification's "View jar" link). Any app using these three MUST be wrapped in a `<BrowserRouter>` (or `<MemoryRouter>`) — without it they throw immediately. Every other component has no routing dependency and needs no wrapper.

**Styling idiom: Tailwind utility classes for most colors, raw `var(--bs-*)` CSS custom properties for the rest.** Both read from the same palette — don't invent new colors. Which form a given color takes is NOT interchangeable — use exactly what's listed below, since only some colors actually have generated Tailwind utilities:

| Token | Hex | Use | Tailwind classes | 
|---|---|---|---|
| `cosmos` | `#2A1A4E` | primary text, dark panels, primary buttons | `bg-cosmos` `text-cosmos` `border-cosmos` |
| `cosmos-deep` | `#1A0F36` | hover state for cosmos surfaces | `bg-cosmos-deep` |
| `lavender` | `#C4A8E8` | soft borders/accents | `bg-lavender` `border-lavender` |
| `sage` | `#A8D8A8` | success/ready state | `bg-sage` `text-sage` |
| `parchment` | `#FDF4E3` | page background, text-on-dark | `bg-parchment` `text-parchment` |
| `tangerine` | `#F4845A` | warning/action accent | `bg-tangerine` `text-tangerine` |
| `muted` | `#7A5A9E` | secondary text | `bg-muted` `text-muted` |
| `lime` | `#D4E842` | the accent — CTAs, active/success indicators, sticky-note bg | **no Tailwind class** — use `style={{ background: 'var(--bs-lime)' }}` (etc.) only |
| `blush` | `#E8A2C8` | decorative accent | **no Tailwind class** — use `style={{ color: 'var(--bs-blush)' }}` (etc.) only |

Fonts: `font-display` → "Bagel Fat One" (headings, numerals, playful emphasis — never body copy) and the default body font is DM Sans (already global, no class needed). Both load via a remote `@import` in `styles.css` — nothing to configure.

Radius: rounded corners lean large and soft — use `rounded-xl` or `rounded-2xl` on cards/panels (or a literal `borderRadius: 16|20|24` in inline styles), `rounded-full` on badges/chips/buttons. Avoid sharp corners.

**Where the truth lives:** read `styles.css` (and its `@import` closure) for the exact generated utility classes and the `--bs-*` custom properties before styling anything new — it's the real compiled output, not a summary. Each component's `.prompt.md` documents its props with real usage; its `.d.ts` is the type contract.

**Composing a recipe-style panel** (the DS's signature pattern — a dark info panel with labeled sections and a stat pair):
```tsx
import { DarkPanel, PanelSectionLabel, StatBox, Pill } from 'brine-and-shine-design-system';

<DarkPanel>
  <Pill variant="lime">Scaled for 800g</Pill>
  <PanelSectionLabel>🧪 Brine</PanelSectionLabel>
  <p style={{ color: 'rgba(253,244,227,0.9)', fontSize: 13 }}>
    For 1kg cucumbers: 1L cold water, 20g non-iodized salt.
  </p>
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
    <StatBox label="⏳ Ready in">3–7 days at room temperature.</StatBox>
    <StatBox label="💡 Pro Tip">A grape leaf keeps cucumbers crisp.</StatBox>
  </div>
</DarkPanel>
```
`Badge` (static status, e.g. `<Badge variant="success">Ready! 🎉</Badge>` — takes JSX `children`) and `Chip` (toggleable selection, e.g. `<Chip label="Dill Seed" selected />` — takes a string `label`, not children) are the two variant-driven controls; don't swap their prop shapes. `InfoNote`/`CelebrationBanner`/`ProgressMeter` are the three mutually-exclusive states of a single progress concept — pick one per state, don't combine them.
