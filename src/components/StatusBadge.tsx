import { Badge, type BadgeVariant } from '../design-system';
import type { Jar } from '../hooks/useJars';

const CONFIG: Record<Jar['status'], { label: string; variant: BadgeVariant }> = {
  draft:      { label: 'Draft',       variant: 'neutral' },
  fermenting: { label: 'Fermenting',  variant: 'info' },
  ready:      { label: 'Ready! 🎉',   variant: 'success' },
  eaten:      { label: 'Eaten',       variant: 'muted' },
};

export default function StatusBadge({ status }: { status: Jar['status'] }) {
  const { label, variant } = CONFIG[status];
  return <Badge variant={variant}>{label}</Badge>;
}
