import type { ReactNode } from 'react';

export type BadgeVariant = 'neutral' | 'info' | 'success' | 'muted';

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-muted/15 text-muted',
  info:    'bg-tangerine/20 text-tangerine',
  success: 'bg-sage/30 text-cosmos',
  muted:   'bg-cosmos/10 text-muted line-through',
};

export interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

/** A small rounded status pill. @category Feedback */
export function Badge({ variant = 'neutral', children, className }: BadgeProps) {
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${VARIANT_CLASSES[variant]}${className ? ` ${className}` : ''}`}>
      {children}
    </span>
  );
}
