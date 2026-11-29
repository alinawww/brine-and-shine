import { Badge, type BadgeVariant } from '../design-system';
import type { Phase } from '../domain/fermentation';

const CONFIG: Record<Phase, { label: string; variant: BadgeVariant }> = {
  draft:      { label: 'Draft',       variant: 'neutral' },
  fermenting: { label: 'Fermenting',  variant: 'info' },
  ready:      { label: 'Ready! 🎉',   variant: 'success' },
  eaten:      { label: 'Eaten',       variant: 'muted' },
};

export default function StatusBadge({ phase }: { phase: Phase }) {
  const { label, variant } = CONFIG[phase];
  return <Badge variant={variant}>{label}</Badge>;
}
