/* ==========================================================================
   One Home — Hash Router
   Works cleanly on Netlify, Vercel, GitHub Pages, or local static servers
   without requiring server-side SPA rewrite rules.
   ========================================================================== */

export function parseRoute(rawHash = window.location.hash) {
  const clean = (rawHash || '').replace(/^#\/?/, '').split('?')[0].replace(/\/+$/, '');
  const parts = clean ? clean.split('/') : ['home'];
  const first = parts[0].toLowerCase();

  if (!first || first === 'home') {
    return { name: 'home', module: 'home', params: {} };
  }

  if (first === 'clients' && parts[1]) {
    return { name: 'client-call', module: 'clients', params: { clientId: decodeURIComponent(parts[1]) } };
  }

  if (['projects', 'clients', 'finance', 'hiring', 'sales'].includes(first)) {
    return { name: first, module: first, params: {} };
  }

  return { name: 'home', module: 'home', params: {} };
}

export function navigateTo(hash) {
  if (window.location.hash === hash) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    return;
  }
  window.location.hash = hash;
}
