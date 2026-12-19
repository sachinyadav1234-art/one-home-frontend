/* ==========================================================================
   One Home — Navigation Modules & Role-Based Access Control
   Demonstrates how the app adapts gracefully for people who only use a
   subset of the five tools (e.g., an editor using only Projects & Clients).
   ========================================================================== */

export const MODULES = [
  { key: 'projects', label: 'Projects', icon: 'folder', route: '#/projects', desc: 'Deliverables, milestones & blockers' },
  { key: 'clients', label: 'Clients', icon: 'users', route: '#/clients', desc: 'Accounts, call briefs & messages' },
  { key: 'finance', label: 'Finance', icon: 'wallet', route: '#/finance', desc: 'Invoices, retainers & receivables' },
  { key: 'hiring', label: 'Hiring', icon: 'briefcase', route: '#/hiring', desc: 'Roles tied to active client work' },
  { key: 'sales', label: 'Sales', icon: 'trending', route: '#/sales', desc: 'Pipeline, renewals & proposals' },
];

export const ROLES = [
  {
    id: 'founder',
    name: 'Ops Lead (All 5)',
    shortName: 'Ops Lead',
    person: 'Hannah Park',
    initials: 'HP',
    description: 'Full visibility across Projects, Clients, Finance, Hiring, and Sales.',
    modules: ['projects', 'clients', 'finance', 'hiring', 'sales'],
  },
  {
    id: 'editor',
    name: 'Content Editor (2 of 5)',
    shortName: 'Editor',
    person: 'Devon Brooks',
    initials: 'DB',
    description: 'Focused view with only Projects and Clients enabled.',
    modules: ['projects', 'clients'],
  },
  {
    id: 'sales',
    name: 'Account Exec (2 of 5)',
    shortName: 'Sales Exec',
    person: 'Nadia Okafor',
    initials: 'NO',
    description: 'Works in Clients and Sales without Finance or Hiring clutter.',
    modules: ['clients', 'sales'],
  },
  {
    id: 'finance',
    name: 'Finance Partner (2 of 5)',
    shortName: 'Finance',
    person: 'Samir Rao',
    initials: 'SR',
    description: 'Sees invoices, client accounts, and receivables only.',
    modules: ['finance', 'clients'],
  },
  {
    id: 'hiring',
    name: 'Hiring Lead (2 of 5)',
    shortName: 'Hiring',
    person: 'Claire Lind',
    initials: 'CL',
    description: 'Manages roles connected to active client Projects.',
    modules: ['hiring', 'projects'],
  },
];

const ROLE_STORAGE_KEY = 'one-home-role';
const MODE_STORAGE_KEY = 'one-home-restricted-mode';

export function getActiveRole() {
  try {
    const saved = localStorage.getItem(ROLE_STORAGE_KEY);
    const match = ROLES.find((r) => r.id === saved);
    if (match) return match;
  } catch {
    // Ignore storage issues
  }
  return ROLES[0];
}

export function setActiveRole(roleId) {
  const role = ROLES.find((r) => r.id === roleId) || ROLES[0];
  try {
    localStorage.setItem(ROLE_STORAGE_KEY, role.id);
  } catch {
    // Ignore storage issues
  }
  return role;
}

/* 'lock' shows restricted tools gracefully disabled with a lock badge; 'hide' removes them from nav */
export function getRestrictedMode() {
  try {
    const saved = localStorage.getItem(MODE_STORAGE_KEY);
    if (saved === 'hide' || saved === 'lock') return saved;
  } catch {
    // Ignore storage issues
  }
  return 'lock';
}

export function setRestrictedMode(mode) {
  const normalized = mode === 'hide' ? 'hide' : 'lock';
  try {
    localStorage.setItem(MODE_STORAGE_KEY, normalized);
  } catch {
    // Ignore storage issues
  }
  return normalized;
}

export function canAccessModule(role, moduleKey) {
  if (!moduleKey || moduleKey === 'home') return true;
  return role.modules.includes(moduleKey);
}

export function getModuleMeta(moduleKey) {
  return MODULES.find((m) => m.key === moduleKey) || null;
}
