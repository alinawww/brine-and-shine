import type { ReactNode } from 'react';

// ── InfoNote ─────────────────────────────────────────────────
// A neutral informational note, e.g. for a draft/not-yet-started state.

export interface InfoNoteProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
}

/** A neutral informational note, e.g. for a draft/not-started state. @category Progress */
export function InfoNote({ icon, title, subtitle }: InfoNoteProps) {
  return (
    <div style={{
      background: 'rgba(42,26,78,0.06)', borderRadius: 16, padding: '16px 20px',
      display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24,
    }}>
      <span style={{ fontSize: 20 }}>{icon}</span>
      <div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 700, color: 'var(--bs-cosmos)' }}>
          {title}
        </div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--bs-muted)' }}>
          {subtitle}
        </div>
      </div>
    </div>
  );
}

// ── CelebrationBanner ────────────────────────────────────────
// A celebratory banner for a completed/finished state.

export interface CelebrationBannerProps {
  icon: ReactNode;
  label: string;
}

/** A celebratory banner for a completed/finished state. @category Progress */
export function CelebrationBanner({ icon, label }: CelebrationBannerProps) {
  return (
    <div style={{
      background: 'var(--bs-sage)', borderRadius: 16, padding: '16px 20px',
      display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24,
    }}>
      <span style={{ fontSize: 24 }}>{icon}</span>
      <span style={{ fontFamily: '"Bagel Fat One"', fontSize: 20, color: 'var(--bs-cosmos)' }}>
        {label}
      </span>
    </div>
  );
}

// ── ProgressMeter ────────────────────────────────────────────
// The bordered card with the animated progress bar.

export interface ProgressMeterProps {
  isReady: boolean;
  icon: ReactNode;
  title: string;
  badgeLabel: string;
  percent: number;
  footerLeft: string;
  footerRight: string;
  subFooter?: string;
}

/** A bordered card with an animated progress bar and status badge. @category Progress */
export function ProgressMeter({
  isReady, icon, title, badgeLabel, percent, footerLeft, footerRight, subFooter,
}: ProgressMeterProps) {
  const barColor = isReady ? 'var(--bs-sage)' : 'var(--bs-lime)';

  return (
    <div style={{
      background: isReady ? 'rgba(168,216,168,0.15)' : 'rgba(42,26,78,0.04)',
      borderRadius: 20, padding: '20px 24px',
      border: isReady ? '2px solid var(--bs-sage)' : '1.5px solid rgba(42,26,78,0.1)',
      marginBottom: 24,
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: 12,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18 }}>{icon}</span>
          <span style={{
            fontFamily: '"Bagel Fat One"', fontSize: 22,
            color: isReady ? '#2D5016' : 'var(--bs-cosmos)',
          }}>
            {title}
          </span>
        </div>

        <span style={{
          background: isReady ? 'var(--bs-sage)' : 'var(--bs-cosmos)',
          color: isReady ? 'var(--bs-cosmos)' : 'var(--bs-lime)',
          borderRadius: 999, padding: '6px 16px',
          fontFamily: '"Bagel Fat One"', fontSize: 18,
        }}>
          {badgeLabel}
        </span>
      </div>

      <div style={{
        background: 'rgba(42,26,78,0.1)',
        borderRadius: 999, height: 12,
        overflow: 'hidden', marginBottom: 10,
      }}>
        <div style={{
          height: '100%',
          width: `${percent}%`,
          background: barColor,
          borderRadius: 999,
          transition: 'width 600ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          boxShadow: isReady ? 'none' : '0 0 12px rgba(212,232,66,0.4)',
        }} />
      </div>

      <div style={{
        display: 'flex', justifyContent: 'space-between',
        fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--bs-muted)',
      }}>
        <span>{footerLeft}</span>
        <span>{footerRight}</span>
      </div>

      {subFooter && (
        <div style={{
          marginTop: 8,
          fontFamily: 'var(--font-body)', fontSize: 12,
          color: 'var(--bs-muted)', textAlign: 'center',
        }}>
          {subFooter}
        </div>
      )}
    </div>
  );
}
