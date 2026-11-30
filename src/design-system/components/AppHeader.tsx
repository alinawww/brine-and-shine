import type { ReactNode } from 'react';
import { Link } from 'react-router';

export interface AppHeaderLink {
  label: string;
  to: string;
  active: boolean;
}

export interface AppHeaderProps {
  logoHref: string;
  logo: ReactNode;
  links: AppHeaderLink[];
  actions?: ReactNode;
}

/** The app's top navigation header: logo, nav links, and an actions slot. @category Layout */
export function AppHeader({ logoHref, logo, links, actions }: AppHeaderProps) {
  return (
    <header
      className="pt-5 px-4 md:pt-7 md:px-14"
      style={{
        position: 'relative', zIndex: 10,
        maxWidth: 1440, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}
    >
      <Link to={logoHref} className="gap-1.5 md:gap-2.5" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
        {logo}
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <nav className="gap-1 md:gap-2" style={{ display: 'flex' }}>
          {links.map(({ label, to, active }) => (
            <Link
              key={to}
              to={to}
              className="text-xs px-2.5 md:text-sm md:px-3.5"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
                textDecoration: 'none',
                paddingTop: 6, paddingBottom: 6,
                borderRadius: 999,
                color:      active ? 'var(--bs-parchment)' : 'var(--bs-cosmos)',
                background: active ? 'var(--bs-cosmos)' : 'transparent',
                transition: 'all 200ms ease',
                display: 'inline-block',
                whiteSpace: 'nowrap',
              }}
            >
              {label}
            </Link>
          ))}
        </nav>
        {actions}
      </div>
    </header>
  );
}
