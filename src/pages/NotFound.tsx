import { Link, type MetaFunction } from 'react-router';
import { pageMeta } from '../seo/meta';

export const meta: MetaFunction = () => pageMeta({ title: 'Page not found', noindex: true });

export default function NotFound() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="text-5xl mb-5">🫙</div>
      <h1 className="text-lg text-cosmos mb-2" style={{ fontFamily: 'var(--font-display)' }}>
        Page not found
      </h1>
      <p className="text-muted text-sm mb-6">This jar is empty.</p>
      <Link
        to="/"
        className="inline-block px-5 py-2.5 bg-cosmos text-parchment rounded-xl text-sm font-medium hover:bg-cosmos-deep transition-colors"
      >
        ← Back home
      </Link>
    </main>
  );
}
