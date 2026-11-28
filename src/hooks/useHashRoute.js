import { useEffect, useState } from 'react';

function parseHash() {
  if (typeof window === 'undefined') {
    return { route: 'home', slug: null, anchor: null };
  }
  const raw = window.location.hash || '';
  if (raw.startsWith('#/vertical/')) {
    const slug = raw.replace('#/vertical/', '').trim();
    return { route: 'vertical', slug: slug || null, anchor: null };
  }
  const anchor = raw.startsWith('#') && !raw.startsWith('#/') ? raw.slice(1) : null;
  return { route: 'home', slug: null, anchor };
}

export function useHashRoute() {
  const [locationState, setLocationState] = useState(parseHash);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setLocationState(parsed);
      if (parsed.route === 'vertical') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (parsed.anchor) {
        requestAnimationFrame(() => {
          document.getElementById(parsed.anchor)?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return locationState;
}
