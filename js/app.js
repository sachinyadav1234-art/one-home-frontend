/* ==========================================================================
   One Home — Application Shell & Navigation Controller
   Manages sidebar, mobile bottom nav, More sheet, breadcrumbs, theme toggle,
   and role-based access control across all five tools.
   ========================================================================== */

import { initTheme, toggleTheme } from './theme.js';
import { icon } from './icons.js';
import {
  MODULES,
  ROLES,
  getActiveRole,
  setActiveRole,
  getRestrictedMode,
  setRestrictedMode,
  canAccessModule,
  getModuleMeta,
} from './roles.js';
import { parseRoute, navigateTo } from './router.js';
import {
  escapeHtml,
  renderButton,
  renderSelect,
  renderStatusTag,
  renderCard,
  renderEmptyState,
  renderAlert,
} from './components.js';

let currentTheme = initTheme();
let activeRole = getActiveRole();
let restrictedMode = getRestrictedMode();
let lastFocusedBeforeSheet = null;

function renderSidebar() {
  const host = document.getElementById('sidebar');
  const route = parseRoute();

  const visibleModules = MODULES.filter((m) => canAccessModule(activeRole, m.key));
  const lockedModules = MODULES.filter((m) => !canAccessModule(activeRole, m.key));

  const homeActive = route.name === 'home' ? 'aria-current="page"' : '';

  host.innerHTML = `
    <a href="#/home" class="brand-link">
      <span class="brand-mark" aria-hidden="true">OH</span>
      <span class="brand-text">
        <span class="brand-name">One Home</span>
        <span class="brand-sub">5 tools · 1 view</span>
      </span>
    </a>

    <nav class="nav-group" aria-label="Workspace">
      <a href="#/home" class="nav-link" ${homeActive}>
        ${icon('home', 'icon')}
        <span class="nav-link-label">Home</span>
      </a>
    </nav>

    <nav class="nav-group" aria-label="Enabled tools">
      <div class="nav-group-label">Tools (${visibleModules.length}/${MODULES.length})</div>
      ${visibleModules
        .map((mod) => {
          const isActive = route.module === mod.key ? 'aria-current="page"' : '';
          return `
            <a href="${mod.route}" class="nav-link" ${isActive}>
              ${icon(mod.icon, 'icon')}
              <span class="nav-link-label">${escapeHtml(mod.label)}</span>
              <span class="domain-dot domain-dot--${mod.key}" aria-hidden="true"></span>
            </a>
          `;
        })
        .join('')}
    </nav>

    ${
      lockedModules.length > 0 && restrictedMode === 'lock'
        ? `
      <nav class="nav-group" aria-label="Restricted tools">
        <div class="nav-group-label">Locked for role</div>
        ${lockedModules
          .map((mod) => {
            const isActive = route.module === mod.key ? 'aria-current="page"' : '';
            return `
              <a href="${mod.route}" class="nav-link is-locked" ${isActive} title="Restricted for ${escapeHtml(activeRole.shortName)}">
                ${icon(mod.icon, 'icon')}
                <span class="nav-link-label">${escapeHtml(mod.label)}</span>
                ${icon('lock', 'icon icon-sm')}
              </a>
            `;
          })
          .join('')}
      </nav>
    `
        : ''
    }

    <div class="sidebar-footer">
      <div class="role-box">
        <div class="role-box-head">
          <span class="avatar" aria-hidden="true">${escapeHtml(activeRole.initials)}</span>
          <div class="role-person">
            <div class="role-person-name">${escapeHtml(activeRole.person)}</div>
            <div class="role-person-sub">${escapeHtml(activeRole.shortName)}</div>
          </div>
        </div>
        ${renderSelect({
          id: 'role-switcher-desktop',
          label: 'View as role',
          size: 'sm',
          value: activeRole.id,
          options: ROLES.map((r) => ({ value: r.id, label: r.name })),
        })}
        ${
          lockedModules.length > 0
            ? `
          <div class="role-mode-row">
            <span>Other tools</span>
            <button type="button" class="role-mode-toggle" id="restricted-mode-desktop" title="Toggle between showing locked items or hiding them">
              ${icon(restrictedMode === 'lock' ? 'lock' : 'sliders', 'icon icon-sm')}
              <span>${restrictedMode === 'lock' ? 'Show locked' : 'Hidden'}</span>
            </button>
          </div>
        `
            : ''
        }
      </div>

      <div class="sidebar-utility-row">
        <a href="./design-system.html" class="btn btn-ghost btn-sm" style="flex: 1; justify-content: flex-start;">
          ${icon('palette', 'icon icon-sm')}
          <span>Design system</span>
        </a>
        ${renderButton({
          id: 'theme-toggle-desktop',
          label: '',
          variant: 'secondary',
          size: 'sm',
          iconLeft: currentTheme === 'dark' ? 'sun' : 'moon',
          ariaLabel: `Switch to ${currentTheme === 'dark' ? 'light' : 'dark'} theme`,
        })}
      </div>
    </div>
  `;

  host.querySelector('#role-switcher-desktop').addEventListener('change', (e) => {
    activeRole = setActiveRole(e.target.value);
    renderApp();
  });

  const modeBtn = host.querySelector('#restricted-mode-desktop');
  if (modeBtn) {
    modeBtn.addEventListener('click', () => {
      restrictedMode = setRestrictedMode(restrictedMode === 'lock' ? 'hide' : 'lock');
      renderApp();
    });
  }

  host.querySelector('#theme-toggle-desktop').addEventListener('click', () => {
    currentTheme = toggleTheme();
    renderApp();
  });
}

function getBreadcrumbs(route) {
  if (route.name === 'home') {
    return [{ label: 'Home' }];
  }
  if (route.name === 'client-call') {
    return [
      { label: 'Home', href: '#/home' },
      { label: 'Clients', href: '#/clients' },
      { label: route.params.clientId.replaceAll('-', ' ') },
    ];
  }
  const mod = getModuleMeta(route.module);
  return [
    { label: 'Home', href: '#/home' },
    { label: mod ? mod.label : route.name },
  ];
}

function renderTopbar(route) {
  const host = document.getElementById('topbar');
  const crumbs = getBreadcrumbs(route);

  host.innerHTML = `
    <div class="topbar-left">
      <a href="#/home" class="mobile-brand" aria-label="One Home">
        <span class="brand-mark" aria-hidden="true">OH</span>
      </a>
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        ${crumbs
          .map((c, idx) => {
            const isLast = idx === crumbs.length - 1;
            if (isLast) {
              return `<span class="breadcrumb-current" style="text-transform: capitalize;">${escapeHtml(c.label)}</span>`;
            }
            return `<a href="${c.href}">${escapeHtml(c.label)}</a><span class="breadcrumb-sep" aria-hidden="true">/</span>`;
          })
          .join('')}
      </nav>
    </div>
    <div class="topbar-right">
      ${
        activeRole.modules.length < MODULES.length
          ? renderStatusTag({
              label: `${activeRole.shortName} · ${activeRole.modules.length}/5`,
              tone: 'warning',
              dot: false,
            })
          : `<span class="hide-mobile">${renderStatusTag({ label: 'All 5 tools', tone: 'neutral', dot: false })}</span>`
      }
      <a href="./design-system.html" class="btn btn-ghost btn-sm hide-mobile">
        ${icon('palette', 'icon icon-sm')}
        <span>Design system</span>
      </a>
      ${renderButton({
        id: 'theme-toggle-topbar',
        label: '',
        variant: 'secondary',
        size: 'sm',
        iconLeft: currentTheme === 'dark' ? 'sun' : 'moon',
        ariaLabel: `Switch to ${currentTheme === 'dark' ? 'light' : 'dark'} theme`,
      })}
    </div>
  `;

  host.querySelector('#theme-toggle-topbar').addEventListener('click', () => {
    currentTheme = toggleTheme();
    renderApp();
  });
}

function renderBottomNav(route) {
  const host = document.getElementById('bottom-nav');
  const visibleModules = MODULES.filter((m) => canAccessModule(activeRole, m.key)).slice(0, 3);

  host.innerHTML = `
    <a href="#/home" class="bottom-nav-item" ${route.name === 'home' ? 'aria-current="page"' : ''}>
      ${icon('home', 'icon icon-lg')}
      <span>Home</span>
    </a>
    ${visibleModules
      .map(
        (mod) => `
      <a href="${mod.route}" class="bottom-nav-item" ${route.module === mod.key ? 'aria-current="page"' : ''}>
        ${icon(mod.icon, 'icon icon-lg')}
        <span>${escapeHtml(mod.label)}</span>
      </a>
    `
      )
      .join('')}
    <button type="button" class="bottom-nav-item" id="mobile-menu-trigger" aria-haspopup="dialog" aria-expanded="false">
      ${icon('menu', 'icon icon-lg')}
      <span>Menu</span>
    </button>
  `;

  host.querySelector('#mobile-menu-trigger').addEventListener('click', () => openMobileSheet());
}

function openMobileSheet() {
  const backdrop = document.getElementById('mobile-menu-sheet');
  const panel = document.getElementById('mobile-menu-panel');
  const route = parseRoute();
  const visibleModules = MODULES.filter((m) => canAccessModule(activeRole, m.key));
  const lockedModules = MODULES.filter((m) => !canAccessModule(activeRole, m.key));

  lastFocusedBeforeSheet = document.activeElement;

  panel.innerHTML = `
    <div class="sheet-head">
      <h2 class="sheet-title" id="sheet-heading">Menu &amp; role</h2>
      ${renderButton({
        id: 'sheet-close-btn',
        label: '',
        variant: 'ghost',
        size: 'sm',
        iconLeft: 'x',
        ariaLabel: 'Close menu',
      })}
    </div>

    <div class="nav-group">
      <div class="nav-group-label">Enabled tools (${visibleModules.length}/5)</div>
      <a href="#/home" class="nav-link" ${route.name === 'home' ? 'aria-current="page"' : ''} data-sheet-nav>
        ${icon('home', 'icon')}
        <span class="nav-link-label">Home</span>
      </a>
      ${visibleModules
        .map(
          (mod) => `
        <a href="${mod.route}" class="nav-link" ${route.module === mod.key ? 'aria-current="page"' : ''} data-sheet-nav>
          ${icon(mod.icon, 'icon')}
          <span class="nav-link-label">${escapeHtml(mod.label)}</span>
          <span class="domain-dot domain-dot--${mod.key}" aria-hidden="true"></span>
        </a>
      `
        )
        .join('')}
    </div>

    ${
      lockedModules.length > 0 && restrictedMode === 'lock'
        ? `
      <div class="nav-group">
        <div class="nav-group-label">Locked for ${escapeHtml(activeRole.shortName)}</div>
        ${lockedModules
          .map(
            (mod) => `
          <a href="${mod.route}" class="nav-link is-locked" data-sheet-nav>
            ${icon(mod.icon, 'icon')}
            <span class="nav-link-label">${escapeHtml(mod.label)}</span>
            ${icon('lock', 'icon icon-sm')}
          </a>
        `
          )
          .join('')}
      </div>
    `
        : ''
    }

    <div class="role-box">
      <div class="role-box-head">
        <span class="avatar" aria-hidden="true">${escapeHtml(activeRole.initials)}</span>
        <div class="role-person">
          <div class="role-person-name">${escapeHtml(activeRole.person)}</div>
          <div class="role-person-sub">${escapeHtml(activeRole.description)}</div>
        </div>
      </div>
      ${renderSelect({
        id: 'role-switcher-mobile',
        label: 'View as role',
        value: activeRole.id,
        options: ROLES.map((r) => ({ value: r.id, label: r.name })),
      })}
      ${
        lockedModules.length > 0
          ? `
        <div class="role-mode-row">
          <span>Restricted tools in nav</span>
          <button type="button" class="role-mode-toggle" id="restricted-mode-mobile">
            ${icon(restrictedMode === 'lock' ? 'lock' : 'sliders', 'icon icon-sm')}
            <span>${restrictedMode === 'lock' ? 'Show locked' : 'Hidden'}</span>
          </button>
        </div>
      `
          : ''
      }
    </div>

    <div class="sidebar-utility-row">
      <a href="./design-system.html" class="btn btn-secondary btn-sm" style="flex: 1;">
        ${icon('palette', 'icon icon-sm')}
        <span>Design system</span>
      </a>
      ${renderButton({
        id: 'theme-toggle-mobile',
        label: currentTheme === 'dark' ? 'Light theme' : 'Dark theme',
        variant: 'secondary',
        size: 'sm',
        iconLeft: currentTheme === 'dark' ? 'sun' : 'moon',
      })}
    </div>
  `;

  backdrop.hidden = false;
  const trigger = document.getElementById('mobile-menu-trigger');
  if (trigger) trigger.setAttribute('aria-expanded', 'true');
  panel.querySelector('#sheet-close-btn').focus();

  panel.querySelector('#sheet-close-btn').addEventListener('click', closeMobileSheet);
  backdrop.addEventListener(
    'click',
    (e) => {
      if (e.target === backdrop) closeMobileSheet();
    },
    { once: true }
  );
  panel.querySelectorAll('[data-sheet-nav]').forEach((a) => {
    a.addEventListener('click', () => closeMobileSheet());
  });
  panel.querySelector('#role-switcher-mobile').addEventListener('change', (e) => {
    activeRole = setActiveRole(e.target.value);
    closeMobileSheet();
    renderApp();
  });
  const modeBtn = panel.querySelector('#restricted-mode-mobile');
  if (modeBtn) {
    modeBtn.addEventListener('click', () => {
      restrictedMode = setRestrictedMode(restrictedMode === 'lock' ? 'hide' : 'lock');
      openMobileSheet();
      renderSidebar();
    });
  }
  panel.querySelector('#theme-toggle-mobile').addEventListener('click', () => {
    currentTheme = toggleTheme();
    openMobileSheet();
    renderTopbar(parseRoute());
    renderSidebar();
  });
}

function closeMobileSheet() {
  const backdrop = document.getElementById('mobile-menu-sheet');
  backdrop.hidden = true;
  const trigger = document.getElementById('mobile-menu-trigger');
  if (trigger) trigger.setAttribute('aria-expanded', 'false');
  if (lastFocusedBeforeSheet && typeof lastFocusedBeforeSheet.focus === 'function') {
    lastFocusedBeforeSheet.focus();
  }
}

function renderLockedView(moduleKey) {
  const mod = getModuleMeta(moduleKey);
  const label = mod ? mod.label : moduleKey;
  return `
    ${renderEmptyState({
      variant: 'locked',
      iconName: 'lock',
      title: `${label} is restricted for ${activeRole.shortName}`,
      description: `Your current role (${activeRole.name}) only includes ${activeRole.modules.map((k) => getModuleMeta(k)?.label).join(' and ')}. Switch roles to view ${label}.`,
      actionsHtml: [
        renderButton({ label: 'Back to Home', variant: 'secondary', size: 'sm', iconLeft: 'home', href: '#/home' }),
        renderButton({
          id: 'switch-to-founder-btn',
          label: 'Switch to Ops Lead (All 5)',
          variant: 'primary',
          size: 'sm',
          iconLeft: 'shield',
        }),
      ].join(''),
    })}
  `;
}

function renderShellPlaceholder(route) {
  const isHome = route.name === 'home';
  const mod = getModuleMeta(route.module);
  const title = isHome ? 'One Home' : mod ? mod.label : route.name;
  const subtitle = isHome
    ? 'Navigation shell ready. Next step connects shared sample data and the attention feed.'
    : mod
      ? mod.desc
      : '';

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(title)}</h1>
        <p class="page-subtitle">${escapeHtml(subtitle)}</p>
      </div>
      <div class="page-actions">
        ${renderStatusTag({ label: `${activeRole.modules.length} of 5 tools active`, tone: activeRole.modules.length === 5 ? 'success' : 'warning' })}
      </div>
    </div>

    ${
      activeRole.modules.length < MODULES.length
        ? renderAlert({
            tone: 'warning',
            compact: true,
            title: `Viewing as ${activeRole.shortName} (${activeRole.person})`,
            description: `Restricted tools are currently ${restrictedMode === 'lock' ? 'shown locked' : 'hidden'} in navigation.`,
          })
        : ''
    }

    ${renderCard({
      title: 'Role & navigation check',
      subtitle: 'Try switching roles in the sidebar (or Menu on phone)',
      bodyHtml: `<p style="margin: 0; color: var(--color-text-secondary);">Active route: <code class="mono">#/${escapeHtml(route.name)}</code>. Enabled modules: ${activeRole.modules.map((k) => renderStatusTag({ label: getModuleMeta(k)?.label || k, tone: 'info' })).join(' ')}</p>`,
      footerHtml: '<a href="#/clients/northwind-labs">Preview client route →</a>',
    })}
  `;
}

function renderMain(route) {
  const main = document.getElementById('main-content');
  if (!canAccessModule(activeRole, route.module)) {
    main.innerHTML = renderLockedView(route.module);
    const btn = main.querySelector('#switch-to-founder-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        activeRole = setActiveRole('founder');
        renderApp();
      });
    }
    return;
  }

  main.innerHTML = renderShellPlaceholder(route);
}

function renderApp() {
  const route = parseRoute();
  renderSidebar();
  renderTopbar(route);
  renderBottomNav(route);
  renderMain(route);
}

window.addEventListener('hashchange', () => {
  renderApp();
  window.scrollTo({ top: 0, behavior: 'instant' });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const backdrop = document.getElementById('mobile-menu-sheet');
    if (backdrop && !backdrop.hidden) closeMobileSheet();
  }
});

if (!window.location.hash) {
  navigateTo('#/home');
} else {
  renderApp();
}
