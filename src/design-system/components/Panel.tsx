import { useState, type ReactNode } from 'react';

// ── DarkPanel ────────────────────────────────────────────────
// The dark cosmos-background rounded container used for recipe cards.

export interface DarkPanelProps {
  radius?: number;
  padding?: string | number;
  children: ReactNode;
}

/** The dark cosmos-background rounded container used for recipe cards. @category Panel */
export function DarkPanel({ radius = 24, padding = 32, children }: DarkPanelProps) {
  return (
    <div style={{ background: 'var(--bs-cosmos)', borderRadius: radius, padding }}>
      {children}
    </div>
  );
}

// ── PanelSectionLabel ────────────────────────────────────────
// The uppercase lime label used inside a DarkPanel, e.g. "🧪 Brine".

/** An uppercase lime section label used inside a DarkPanel. @category Panel */
export function PanelSectionLabel({ children }: { children: ReactNode }) {
  return (
    <p style={{
      fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 700,
      textTransform: 'uppercase', color: 'var(--bs-lime)',
      letterSpacing: '0.08em', marginBottom: 12,
    }}>
      {children}
    </p>
  );
}

// ── StatBox ──────────────────────────────────────────────────
// The small translucent box used for "⏳ Ready in" / "💡 Pro Tip" pairs.

/** A small translucent labeled box for a stat pair inside a DarkPanel. @category Panel */
export function StatBox({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: 16 }}>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 700, color: 'var(--bs-lime)', marginBottom: 6 }}>
        {label}
      </p>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--bs-parchment)', lineHeight: 1.55 }}>
        {children}
      </p>
    </div>
  );
}

// ── Pill ─────────────────────────────────────────────────────
// Small rounded badge used for "Scaled for Xg", "Classic Recipe · Region", etc.

export type PillVariant = 'lime' | 'cosmos';

export interface PillProps {
  variant?: PillVariant;
  size?: 'sm' | 'md';
  children: ReactNode;
}

/** A small rounded badge, e.g. "Scaled for 800g". @category Panel */
export function Pill({ variant = 'lime', size = 'md', children }: PillProps) {
  const colors = variant === 'lime'
    ? { background: 'var(--bs-lime)', color: 'var(--bs-cosmos)' }
    : { background: 'var(--bs-cosmos)', color: 'var(--bs-parchment)' };
  return (
    <span style={{
      ...colors,
      fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700,
      textTransform: 'uppercase', letterSpacing: '0.08em',
      padding: size === 'sm' ? '3px 10px' : '4px 12px',
      borderRadius: 999, display: 'inline-block',
    }}>
      {children}
    </span>
  );
}

// ── StickyNote ───────────────────────────────────────────────
// The rotated lime pro-tip note with a pin, used to replace two
// verbatim-duplicated ProTipCard implementations.

export interface StickyNoteProps {
  text: string;
  margin?: string;
}

/** A rotated lime sticky-note callout with a pin, for a pro-tip. @category Panel */
export function StickyNote({ text, margin = '8px 12px 24px' }: StickyNoteProps) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        transform: hover ? 'rotate(-0.5deg)' : 'rotate(-1.5deg)',
        background: 'var(--bs-lime)',
        borderRadius: 16,
        padding: '20px 24px',
        boxShadow: '3px 4px 0 var(--bs-cosmos)',
        margin,
        transition: 'transform 200ms ease',
      }}
    >
      <svg
        width="20" height="28" viewBox="0 0 20 28" fill="none"
        style={{ position: 'absolute', top: -10, right: 16 }}
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="7" fill="var(--bs-cosmos)" />
        <circle cx="10" cy="10" r="4" fill="var(--bs-parchment)" />
        <line x1="10" y1="17" x2="10" y2="28" stroke="var(--bs-cosmos)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <p style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--bs-cosmos)', marginBottom: 8 }}>
        💡 Pro Tip
      </p>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600, color: 'var(--bs-cosmos)', lineHeight: 1.5 }}>
        {text}
      </p>
    </div>
  );
}
