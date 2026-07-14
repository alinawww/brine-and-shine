import { Link } from 'react-router-dom';

export interface LinkCardProps {
  title: string;
  description?: string;
  href: string;
}

/** A clickable card linking to a title + description. @category Navigation */
export function LinkCard({ title, description, href }: LinkCardProps) {
  return (
    <Link
      to={href}
      className="group flex flex-col bg-white/60 rounded-xl border border-lavender/20 p-5 hover:border-lavender/60 hover:shadow-md transition-all"
    >
      <h3 className="text-lg text-cosmos group-hover:opacity-80 transition-opacity leading-snug">
        {title}
      </h3>
      {description && (
        <p className="mt-1 text-sm text-muted line-clamp-2 leading-relaxed">{description}</p>
      )}
    </Link>
  );
}
