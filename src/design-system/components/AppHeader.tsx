import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useWindowWidth } from '../../hooks/useWindowWidth';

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
  const width = useWindowWidth();
  const isMobile = width < 768;

  return (
    <header
      style={{
        position: 'relative', zIndex: 10,
        maxWidth: 1440, margin: '0 auto',
        padding: isMobile ? '20px 16px 0' : '28px 56px 0',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}
    >
      <Link to={logoHref} style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 6 : 10, textDecoration: 'none' }}>
        {logo}
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <nav style={{ display: 'flex', gap: isMobile ? 4 : 8 }}>
          {links.map(({ label, to, active }) => (
            <Link
              key={to}
              to={to}
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 700, fontSize: isMobile ? 12 : 14,
                textDecoration: 'none',
                padding: isMobile ? '6px 10px' : '6px 14px',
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
