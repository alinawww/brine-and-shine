import { AppHeader } from 'brine-and-shine-design-system';

const logo = (
  <>
    <svg width="40" height="40" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="0" y="0" width="32" height="32" rx="7.5" ry="7.5" fill="#2A1A4E" />
      <rect x="5.2" y="5.5" width="21.6" height="5.2" rx="2.2" fill="#D4E842" />
      <rect x="6.6" y="11.4" width="18.8" height="15.4" rx="3.4" fill="#FDF4E3" />
    </svg>
    <span style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: '#2A1A4E' }}>
      Brine <em style={{ color: '#F4845A', fontStyle: 'normal' }}>&</em> Shine
    </span>
  </>
);

export const Default = () => (
  <AppHeader
    logoHref="/"
    logo={logo}
    links={[
      { label: 'Build a Jar', to: '/build', active: false },
      { label: 'My Jars', to: '/jars', active: true },
    ]}
  />
);
