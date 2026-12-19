/* ==========================================================================
   One Home — Theme Manager (Light / Dark)
   Persists preference in localStorage and syncs data-theme on <html>.
   ========================================================================== */

const STORAGE_KEY = 'one-home-theme';

export function getPreferredTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors in private contexts
  }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function applyTheme(theme) {
  const normalized = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', normalized);
  try {
    localStorage.setItem(STORAGE_KEY, normalized);
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new CustomEvent('one-home:theme-change', { detail: { theme: normalized } }));
  return normalized;
}

export function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || getPreferredTheme();
  return applyTheme(current === 'dark' ? 'light' : 'dark');
}

export function initTheme() {
  return applyTheme(getPreferredTheme());
}
