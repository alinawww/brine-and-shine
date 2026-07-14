import { Chip } from '../design-system';
import { spices } from '../data/spices';

interface Props {
  selected: string[];
  suggested?: string[];
  onChange: (spices: string[]) => void;
}

export default function SpiceSelector({ selected, suggested = [], onChange }: Props) {
  function toggle(slug: string) {
    onChange(
      selected.includes(slug)
        ? selected.filter(s => s !== slug)
        : [...selected, slug],
    );
  }

  const suggestedSpices = spices.filter(s => suggested.includes(s.slug));
  const otherSpices = spices.filter(s => !suggested.includes(s.slug));

  return (
    <div className="space-y-4">
      {suggestedSpices.length > 0 && (
        <div>
          <p className="text-xs font-medium text-muted uppercase tracking-wider mb-2">
            Suggested for this ingredient
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestedSpices.map(spice => (
              <Chip
                key={spice.slug}
                label={spice.name}
                icon={spice.emoji}
                selected={selected.includes(spice.slug)}
                highlighted
                onClick={() => toggle(spice.slug)}
              />
            ))}
          </div>
        </div>
      )}
      <div>
        <p className="text-xs font-medium text-muted uppercase tracking-wider mb-2">
          All spices
        </p>
        <div className="flex flex-wrap gap-2">
          {otherSpices.map(spice => (
            <Chip
              key={spice.slug}
              label={spice.name}
              icon={spice.emoji}
              selected={selected.includes(spice.slug)}
              highlighted={false}
              onClick={() => toggle(spice.slug)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
