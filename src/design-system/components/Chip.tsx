import type { ReactNode } from 'react';

export interface ChipProps {
  label: string;
  icon?: ReactNode;
  selected?: boolean;
  highlighted?: boolean;
  onClick?: () => void;
}

/** A toggleable pill button, e.g. for tag/spice pickers. @category Inputs */
export function Chip({ label, icon, selected, highlighted, onClick }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border transition-all cursor-pointer ${
        selected
          ? 'bg-cosmos text-parchment border-cosmos'
          : highlighted
          ? 'bg-lavender/20 text-cosmos border-lavender/40 hover:border-lavender'
          : 'bg-parchment text-cosmos border-lavender/20 hover:border-lavender/60'
      }`}
    >
      {icon && <span aria-hidden="true">{icon}</span>}
      {label}
    </button>
  );
}
