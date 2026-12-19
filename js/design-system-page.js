/* ==========================================================================
   One Home — Design System Showcase Renderer
   Renders palette swatches, type/spacing scales, and all 8 core components
   in every variant and state, synced live with the light/dark theme.
   ========================================================================== */

import { initTheme, toggleTheme } from './theme.js';
import {
  renderButton,
  renderInput,
  renderSelect,
  renderTextarea,
  renderTable,
  renderTableRow,
  renderStatusTag,
  renderDomainBadge,
  renderCard,
  renderTabs,
  bindTabs,
  renderEmptyState,
  renderAlert,
} from './components.js';

const PALETTE_GROUPS = [
  {
    title: 'Surfaces & Borders',
    tokens: [
      { name: 'Canvas', token: '--color-bg-canvas' },
      { name: 'Surface', token: '--color-bg-surface' },
      { name: 'Surface Subtle', token: '--color-bg-surface-subtle' },
      { name: 'Sunken', token: '--color-bg-sunken' },
      { name: 'Hover', token: '--color-bg-hover' },
      { name: 'Selected', token: '--color-bg-selected' },
      { name: 'Border Subtle', token: '--color-border-subtle' },
      { name: 'Border Default', token: '--color-border-default' },
      { name: 'Border Strong', token: '--color-border-strong' },
    ],
  },
  {
    title: 'Typography & Brand Accent (Spruce)',
    tokens: [
      { name: 'Text Primary', token: '--color-text-primary' },
      { name: 'Text Secondary', token: '--color-text-secondary' },
      { name: 'Text Muted', token: '--color-text-muted' },
      { name: 'Accent Primary', token: '--color-accent' },
      { name: 'Accent Hover', token: '--color-accent-hover' },
      { name: 'Accent Soft', token: '--color-accent-soft' },
    ],
  },
  {
    title: 'Semantic Status Tokens',
    tokens: [
      { name: 'Urgent BG', token: '--color-status-urgent-bg' },
      { name: 'Urgent Text', token: '--color-status-urgent-text' },
      { name: 'Warning BG', token: '--color-status-warning-bg' },
      { name: 'Warning Text', token: '--color-status-warning-text' },
      { name: 'Info BG', token: '--color-status-info-bg' },
      { name: 'Info Text', token: '--color-status-info-text' },
      { name: 'Success BG', token: '--color-status-success-bg' },
      { name: 'Success Text', token: '--color-status-success-text' },
      { name: 'Blocked BG', token: '--color-status-blocked-bg' },
      { name: 'Blocked Text', token: '--color-status-blocked-text' },
      { name: 'Neutral BG', token: '--color-status-neutral-bg' },
      { name: 'Neutral Text', token: '--color-status-neutral-text' },
    ],
  },
  {
    title: 'Domain Marker Dots (5 Tools)',
    tokens: [
      { name: 'Projects', token: '--color-domain-projects' },
      { name: 'Clients', token: '--color-domain-clients' },
      { name: 'Finance', token: '--color-domain-finance' },
      { name: 'Hiring', token: '--color-domain-hiring' },
      { name: 'Sales', token: '--color-domain-sales' },
    ],
  },
];

const TYPE_SCALE = [
  { token: '--text-3xl', size: '36px / 2.25rem', weight: '700', sample: 'One Home Workspace', style: 'font-size: var(--text-3xl); font-weight: var(--weight-bold); letter-spacing: var(--tracking-tight); line-height: var(--leading-tight);' },
  { token: '--text-2xl', size: '28px / 1.75rem', weight: '600', sample: 'Northwind Labs — Pre-call Brief', style: 'font-size: var(--text-2xl); font-weight: var(--weight-semibold); letter-spacing: var(--tracking-tight); line-height: var(--leading-tight);' },
  { token: '--text-xl', size: '22px / 1.375rem', weight: '600', sample: 'What needs attention today', style: 'font-size: var(--text-xl); font-weight: var(--weight-semibold); letter-spacing: var(--tracking-snug); line-height: var(--leading-snug);' },
  { token: '--text-lg', size: '18px / 1.125rem', weight: '600', sample: 'Waiting on client (4 items)', style: 'font-size: var(--text-lg); font-weight: var(--weight-semibold); line-height: var(--leading-snug);' },
  { token: '--text-md', size: '16px / 1rem', weight: '500', sample: 'Can we trim the onboarding flow before Q2 launch?', style: 'font-size: var(--text-md); font-weight: var(--weight-medium); line-height: var(--leading-normal);' },
  { token: '--text-base', size: '14px / 0.875rem', weight: '400', sample: 'Body copy and table data use 14px for crisp, dense readability across laptop and phone.', style: 'font-size: var(--text-base); font-weight: var(--weight-regular); line-height: var(--leading-normal);' },
  { token: '--text-sm', size: '13px / 0.8125rem', weight: '500', sample: 'Labels, compact controls, secondary metadata, and breadcrumbs.', style: 'font-size: var(--text-sm); font-weight: var(--weight-medium); color: var(--color-text-secondary);' },
  { token: '--text-xs', size: '12px / 0.75rem', weight: '600', sample: 'OVERDUE · 3 DAYS · INV-2041 · $14,500', style: 'font-size: var(--text-xs); font-weight: var(--weight-semibold); letter-spacing: var(--tracking-wide); color: var(--color-text-muted);' },
  { token: '--font-mono', size: 'Tabular numerals', weight: '500', sample: '$14,500.00   ·   $42,000.00   ·   10:30 AM   ·   INV-2041', style: 'font-family: var(--font-mono); font-size: var(--text-sm); font-variant-numeric: tabular-nums;' },
];

const SPACING_SCALE = [
  { token: '--space-1', px: '4px' },
  { token: '--space-2', px: '8px' },
  { token: '--space-3', px: '12px' },
  { token: '--space-4', px: '16px' },
  { token: '--space-5', px: '20px' },
  { token: '--space-6', px: '24px' },
  { token: '--space-8', px: '32px' },
  { token: '--space-10', px: '40px' },
  { token: '--space-12', px: '48px' },
  { token: '--space-16', px: '64px' },
];

const RADIUS_SCALE = [
  { token: '--radius-xs', label: '4px' },
  { token: '--radius-sm', label: '6px' },
  { token: '--radius-md', label: '8px' },
  { token: '--radius-lg', label: '12px' },
  { token: '--radius-xl', label: '16px' },
  { token: '--radius-full', label: '9999px' },
];

function renderHeaderActions(theme) {
  const host = document.getElementById('ds-header-actions');
  host.innerHTML = [
    renderButton({
      id: 'ds-theme-toggle',
      label: theme === 'dark' ? 'Light theme' : 'Dark theme',
      variant: 'secondary',
      size: 'sm',
      iconLeft: theme === 'dark' ? 'sun' : 'moon',
      ariaLabel: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`,
    }),
    renderButton({
      label: 'Open One Home',
      variant: 'primary',
      size: 'sm',
      iconRight: 'arrowRight',
      href: './index.html',
    }),
  ].join('');

  document.getElementById('ds-theme-toggle').addEventListener('click', () => {
    const next = toggleTheme();
    renderHeaderActions(next);
    updateSwatchValues();
  });
}

function updateSwatchValues() {
  const computed = getComputedStyle(document.documentElement);
  document.querySelectorAll('[data-swatch-token]').forEach((el) => {
    const token = el.getAttribute('data-swatch-token');
    const value = computed.getPropertyValue(token).trim();
    el.textContent = value || '—';
  });
}

function renderShowcase() {
  const main = document.getElementById('ds-content');
  main.innerHTML = `
    <section class="ds-intro">
      <h1>One Home Design System</h1>
      <p>
        A calm, high-contrast operational design language shared across Projects, Clients, Finance, Hiring, and Sales.
        Every screen in the application consumes only the tokens and 8 core components documented below.
      </p>
      <div class="ds-meta-row">
        ${renderStatusTag({ label: 'Light & Dark themes', tone: 'info' })}
        ${renderStatusTag({ label: '4px spacing grid', tone: 'neutral' })}
        ${renderStatusTag({ label: 'WCAG AA contrast', tone: 'success' })}
        ${renderStatusTag({ label: '8 core components', tone: 'neutral' })}
      </div>
    </section>

    <!-- PALETTE -->
    <section class="ds-section" id="palette">
      <div class="ds-section-head">
        <h2>Colour palette</h2>
        <p>Semantic tokens automatically adapt between Light and Dark themes. Toggle the theme button in the header to inspect live computed values.</p>
      </div>
      ${PALETTE_GROUPS.map(
        (group) => `
          <div>
            <h3 class="ds-subsection-title">${group.title}</h3>
            <div class="ds-swatch-grid">
              ${group.tokens
                .map(
                  (t) => `
                <div class="ds-swatch">
                  <div class="ds-swatch-chip" style="background-color: var(${t.token});"></div>
                  <div class="ds-swatch-info">
                    <div class="ds-swatch-name">${t.name}</div>
                    <div class="ds-swatch-token mono">${t.token}</div>
                    <div class="ds-swatch-hex mono"><span data-swatch-token="${t.token}">—</span></div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
      ).join('')}
    </section>

    <!-- TYPOGRAPHY -->
    <section class="ds-section" id="typography">
      <div class="ds-section-head">
        <h2>Type scale</h2>
        <p>System-safe humanist sans stack with tabular monospace numerals for invoices, deal amounts, and schedules.</p>
      </div>
      ${renderCard({
        bodyHtml: TYPE_SCALE.map(
          (row) => `
            <div class="ds-type-row">
              <div class="ds-type-meta mono">
                <strong>${row.token}</strong>
                ${row.size} · w${row.weight}
              </div>
              <div style="${row.style}">${row.sample}</div>
            </div>
          `
        ).join(''),
      })}
    </section>

    <!-- SPACING & RADII -->
    <section class="ds-section" id="spacing">
      <div class="ds-section-head">
        <h2>Spacing &amp; border radii</h2>
        <p>Consistent 4px rhythm for layout density, touch targets, and component padding.</p>
      </div>
      ${renderCard({
        title: 'Spacing scale',
        bodyHtml: `
          <div class="ds-space-list">
            ${SPACING_SCALE.map(
              (s) => `
                <div class="ds-space-row">
                  <span class="mono">${s.token}</span>
                  <span class="mono" style="color: var(--color-text-muted);">${s.px}</span>
                  <div class="ds-space-bar" style="width: var(${s.token}); max-width: 100%;"></div>
                </div>
              `
            ).join('')}
          </div>
        `,
      })}
      <h3 class="ds-subsection-title">Radii</h3>
      <div class="ds-radius-grid">
        ${RADIUS_SCALE.map(
          (r) => `
            <div class="ds-radius-item">
              <div class="ds-radius-box" style="border-radius: var(${r.token});"></div>
              <span class="mono" style="font-size: var(--text-xs);">${r.token}</span>
              <span style="font-size: var(--text-xs); color: var(--color-text-muted);">${r.label}</span>
            </div>
          `
        ).join('')}
      </div>
    </section>

    <!-- 1. BUTTON -->
    <section class="ds-section" id="comp-button">
      <div class="ds-section-head">
        <h2>1. Button</h2>
        <p>Four variants across every interactive state, plus three sizes and icon support.</p>
      </div>
      ${renderCard({
        title: 'Variants & states',
        bodyHtml: `
          <div class="ds-state-matrix">
            <div></div>
            <div class="ds-state-head">Default</div>
            <div class="ds-state-head">Hover</div>
            <div class="ds-state-head">Focus</div>
            <div class="ds-state-head">Loading</div>
            <div class="ds-state-head">Disabled</div>

            ${['primary', 'secondary', 'ghost', 'danger']
              .map(
                (v) => `
              <div class="ds-state-label" style="text-transform: capitalize;">${v}</div>
              <div>${renderButton({ label: 'Action', variant: v })}</div>
              <div>${renderButton({ label: 'Action', variant: v, className: 'is-hover-demo' })}</div>
              <div>${renderButton({ label: 'Action', variant: v, className: 'is-focus-demo' })}</div>
              <div>${renderButton({ label: 'Saving', variant: v, loading: true })}</div>
              <div>${renderButton({ label: 'Action', variant: v, disabled: true })}</div>
            `
              )
              .join('')}
          </div>
        `,
      })}
      ${renderCard({
        title: 'Sizes & icons',
        bodyHtml: `
          <div class="ds-row">
            ${renderButton({ label: 'Small', variant: 'primary', size: 'sm', iconLeft: 'plus' })}
            ${renderButton({ label: 'Medium (default)', variant: 'primary', size: 'md', iconLeft: 'plus' })}
            ${renderButton({ label: 'Large', variant: 'primary', size: 'lg', iconRight: 'arrowRight' })}
            ${renderButton({ label: 'Start call', variant: 'secondary', iconLeft: 'video' })}
            ${renderButton({ label: '', variant: 'secondary', iconLeft: 'sun', ariaLabel: 'Icon button example' })}
            ${renderButton({ id: 'ds-loading-demo', label: 'Click to test loading', variant: 'secondary', iconLeft: 'clock' })}
          </div>
        `,
      })}
    </section>

    <!-- 2. INPUT -->
    <section class="ds-section" id="comp-input">
      <div class="ds-section-head">
        <h2>2. Input</h2>
        <p>Text, search, select, and textarea controls with default, hover, focus, filled, error, and disabled states.</p>
      </div>
      ${renderCard({
        bodyHtml: `
          <div class="ds-grid-2">
            ${renderInput({ id: 'in-default', label: 'Default', placeholder: 'e.g. Northwind Labs', helper: 'Matches client names across all five tools.' })}
            ${renderInput({ id: 'in-filled', label: 'Filled', value: 'Maya Patel', helper: 'Primary contact on the upcoming call.' })}
            ${renderInput({ id: 'in-hover', label: 'Hover state', placeholder: 'Hover border emphasis', className: 'is-hover-demo' })}
            ${renderInput({ id: 'in-focus', label: 'Focus state', value: 'Q2 Analytics', className: 'is-focus-demo' })}
            ${renderInput({ id: 'in-search', label: 'Search with icon', type: 'search', placeholder: 'Search projects, deals, invoices…', iconLeft: 'search' })}
            ${renderInput({ id: 'in-error', label: 'Error state', value: 'inv-99', error: 'Invoice numbers must follow INV-YYYY format.' })}
            ${renderInput({ id: 'in-disabled', label: 'Disabled', value: 'Read-only field', disabled: true, helper: 'Locked by your current role.' })}
            ${renderSelect({
              id: 'in-select',
              label: 'Select',
              value: 'finance',
              options: [
                { value: 'all', label: 'All tools' },
                { value: 'projects', label: 'Projects' },
                { value: 'clients', label: 'Clients' },
                { value: 'finance', label: 'Finance' },
                { value: 'hiring', label: 'Hiring' },
                { value: 'sales', label: 'Sales' },
              ],
            })}
          </div>
          <div style="margin-top: var(--space-4);">
            ${renderTextarea({
              id: 'in-textarea',
              label: 'Textarea',
              placeholder: 'Add call notes or follow-up decisions…',
              helper: 'Shared automatically on the client timeline.',
            })}
          </div>
        `,
      })}
    </section>

    <!-- 3. TABLE ROW -->
    <section class="ds-section" id="comp-table-row">
      <div class="ds-section-head">
        <h2>3. Table row</h2>
        <p>Header, default, hover, selected, urgent, compact, and muted row states with right-aligned tabular figures.</p>
      </div>
      ${renderTable({
        caption: 'Table row state examples',
        headers: ['State / Item', 'Tool', 'Status', { label: 'Amount', align: 'right' }, { label: 'Action', align: 'right' }],
        rowsHtml: [
          renderTableRow({
            cells: [
              '<span class="table-row-title">Default row</span><span class="table-row-sub">Interactive hover enabled on pointer</span>',
              renderDomainBadge('projects'),
              renderStatusTag({ label: 'In progress', tone: 'info' }),
              { html: '<span class="mono">$8,400</span>', align: 'right' },
              { html: renderButton({ label: 'Open', variant: 'ghost', size: 'sm' }), align: 'right' },
            ],
          }),
          renderTableRow({
            state: 'hover-demo',
            interactive: true,
            cells: [
              '<span class="table-row-title">Hover state</span><span class="table-row-sub">Subtle warm surface shift</span>',
              renderDomainBadge('sales'),
              renderStatusTag({ label: 'Proposal', tone: 'warning' }),
              { html: '<span class="mono">$42,000</span>', align: 'right' },
              { html: renderButton({ label: 'Review', variant: 'ghost', size: 'sm' }), align: 'right' },
            ],
          }),
          renderTableRow({
            state: 'selected',
            interactive: true,
            cells: [
              '<span class="table-row-title">Selected row</span><span class="table-row-sub">Spruce accent bar + soft tint</span>',
              renderDomainBadge('clients'),
              renderStatusTag({ label: 'Call in 10m', tone: 'info', solid: true }),
              { html: '<span class="mono">—</span>', align: 'right' },
              { html: renderButton({ label: 'Brief', variant: 'secondary', size: 'sm' }), align: 'right' },
            ],
          }),
          renderTableRow({
            state: 'urgent',
            cells: [
              '<span class="table-row-title">Urgent / overdue row</span><span class="table-row-sub">INV-2041 · 12 days past due</span>',
              renderDomainBadge('finance'),
              renderStatusTag({ label: 'Overdue', tone: 'urgent' }),
              { html: '<span class="mono">$14,500</span>', align: 'right' },
              { html: renderButton({ label: 'Nudge', variant: 'danger', size: 'sm' }), align: 'right' },
            ],
          }),
          renderTableRow({
            compact: true,
            cells: [
              '<span class="table-row-title">Compact row</span>',
              renderDomainBadge('hiring'),
              renderStatusTag({ label: 'Interviewing', tone: 'blocked' }),
              { html: '<span class="mono">2 candidates</span>', align: 'right' },
              { html: renderButton({ label: 'View', variant: 'ghost', size: 'sm' }), align: 'right' },
            ],
          }),
          renderTableRow({
            state: 'muted',
            cells: [
              '<span class="table-row-title">Muted / completed row</span><span class="table-row-sub">Paid Oct 28</span>',
              renderDomainBadge('finance'),
              renderStatusTag({ label: 'Paid', tone: 'success' }),
              { html: '<span class="mono">$12,000</span>', align: 'right' },
              { html: renderButton({ label: 'Receipt', variant: 'ghost', size: 'sm', disabled: true }), align: 'right' },
            ],
          }),
        ].join(''),
      })}
    </section>

    <!-- 4. STATUS TAG -->
    <section class="ds-section" id="comp-status-tag">
      <div class="ds-section-head">
        <h2>4. Status tag</h2>
        <p>Subtle and solid variants for urgency and workflow status, paired with quiet domain markers for each of the five tools.</p>
      </div>
      ${renderCard({
        title: 'Subtle (default)',
        bodyHtml: `
          <div class="ds-row">
            ${renderStatusTag({ label: 'Neutral', tone: 'neutral' })}
            ${renderStatusTag({ label: 'Active', tone: 'info' })}
            ${renderStatusTag({ label: 'Complete', tone: 'success' })}
            ${renderStatusTag({ label: 'Waiting on client', tone: 'warning' })}
            ${renderStatusTag({ label: 'Overdue', tone: 'urgent' })}
            ${renderStatusTag({ label: 'Blocked', tone: 'blocked' })}
            ${renderStatusTag({ label: 'Medium size', tone: 'info', size: 'md' })}
          </div>
        `,
      })}
      ${renderCard({
        title: 'Solid emphasis',
        bodyHtml: `
          <div class="ds-row">
            ${renderStatusTag({ label: 'Neutral', tone: 'neutral', solid: true })}
            ${renderStatusTag({ label: 'Call in 10 min', tone: 'info', solid: true })}
            ${renderStatusTag({ label: 'Paid', tone: 'success', solid: true })}
            ${renderStatusTag({ label: 'Due today', tone: 'warning', solid: true })}
            ${renderStatusTag({ label: 'Urgent', tone: 'urgent', solid: true })}
            ${renderStatusTag({ label: 'Blocked', tone: 'blocked', solid: true })}
          </div>
        `,
      })}
      ${renderCard({
        title: 'Tool / domain markers',
        bodyHtml: `
          <div class="ds-row" style="gap: var(--space-5);">
            ${renderDomainBadge('projects')}
            ${renderDomainBadge('clients')}
            ${renderDomainBadge('finance')}
            ${renderDomainBadge('hiring')}
            ${renderDomainBadge('sales')}
          </div>
        `,
      })}
    </section>

    <!-- 5. CARD -->
    <section class="ds-section" id="comp-card">
      <div class="ds-section-head">
        <h2>5. Card</h2>
        <p>Default, sunken, interactive, highlighted, warning/urgent accent bar, and stat card variants.</p>
      </div>
      <div class="ds-grid-3">
        ${renderCard({
          title: 'Default card',
          subtitle: 'Standard container',
          headerAction: renderStatusTag({ label: 'Active', tone: 'info' }),
          bodyHtml: 'Used for grouped lists, client briefs, and detail panels with calm border separation.',
          footerHtml: '<span>Updated 2h ago</span><a href="#comp-card">Details</a>',
        })}
        ${renderCard({
          variant: 'sunken',
          title: 'Sunken card',
          subtitle: 'Lower visual weight',
          bodyHtml: 'Ideal for contextual metadata, secondary summaries, and call-prep side notes.',
        })}
        ${renderCard({
          variant: 'interactive',
          href: '#comp-card',
          title: 'Interactive card',
          subtitle: 'Hover & focus elevated',
          headerAction: renderDomainBadge('clients'),
          bodyHtml: 'Wraps clickable summaries like client cards and upcoming call links.',
          footerHtml: '<span>Open brief →</span>',
        })}
        ${renderCard({
          variant: 'highlighted',
          title: 'Highlighted / Waiting on us',
          bodyHtml: 'Left spruce rule signals ownership and immediate action without visual clutter.',
        })}
        ${renderCard({
          variant: 'warning',
          title: 'Warning / Waiting on client',
          bodyHtml: 'Left amber rule isolates client-owned blockers so calls stay focused.',
        })}
        ${renderCard({
          bodyHtml: `
            <div class="card-stat-label">Open receivables</div>
            <div class="card-stat-value">$28,900</div>
            <div class="card-stat-meta">1 overdue · 2 due within 14 days</div>
          `,
        })}
      </div>
    </section>

    <!-- 6. TABS -->
    <section class="ds-section" id="comp-tabs">
      <div class="ds-section-head">
        <h2>6. Tabs</h2>
        <p>Underline and pill variants with counts, disabled state, and full keyboard navigation (Left / Right / Home / End).</p>
      </div>
      ${renderCard({
        title: 'Underline tabs',
        bodyHtml: `
          ${renderTabs({
            id: 'ds-tabs-underline',
            variant: 'underline',
            activeId: 'overview',
            tabs: [
              { id: 'overview', label: 'Overview' },
              { id: 'projects', label: 'Projects', count: 3 },
              { id: 'finance', label: 'Finance', count: 2 },
              { id: 'hiring', label: 'Hiring', count: 2 },
              { id: 'sales', label: 'Sales', count: 1 },
              { id: 'locked', label: 'Audit log', disabled: true },
            ],
          })}
          <p id="ds-tabs-underline-panel" style="margin: var(--space-4) 0 0; font-size: var(--text-sm); color: var(--color-text-secondary);">
            Active panel: <strong>Overview</strong> — try clicking tabs or using Arrow keys.
          </p>
        `,
      })}
      ${renderCard({
        title: 'Pill / segmented tabs',
        bodyHtml: `
          ${renderTabs({
            id: 'ds-tabs-pill',
            variant: 'pill',
            activeId: 'all',
            tabs: [
              { id: 'all', label: 'All items', count: 11 },
              { id: 'urgent', label: 'Urgent', count: 3 },
              { id: 'today', label: 'Due today', count: 2 },
              { id: 'disabled', label: 'Archived', disabled: true },
            ],
          })}
          <p id="ds-tabs-pill-panel" style="margin: var(--space-4) 0 0; font-size: var(--text-sm); color: var(--color-text-secondary);">
            Active filter: <strong>All items</strong>
          </p>
        `,
      })}
    </section>

    <!-- 7. EMPTY STATE -->
    <section class="ds-section" id="comp-empty-state">
      <div class="ds-section-head">
        <h2>7. Empty state</h2>
        <p>Default, filtered/no-results, compact, and role-locked variants so missing or restricted data always reads clearly.</p>
      </div>
      <div class="ds-grid-2">
        ${renderEmptyState({
          iconName: 'inbox',
          title: 'No invoices yet for Solstice Energy',
          description: 'Once their statement of work is signed, draft invoices and payment reminders will appear here.',
          actionsHtml: renderButton({ label: 'Create draft invoice', variant: 'primary', size: 'sm', iconLeft: 'plus' }),
        })}
        ${renderEmptyState({
          iconName: 'search',
          title: 'No matching attention items',
          description: 'Try clearing your search term or switching back to the All tools filter.',
          actionsHtml: renderButton({ label: 'Reset filters', variant: 'secondary', size: 'sm' }),
        })}
        ${renderEmptyState({
          variant: 'compact',
          iconName: 'checkCircle',
          title: 'Nothing waiting on you',
          description: 'You are caught up on every open item for this client.',
        })}
        ${renderEmptyState({
          variant: 'locked',
          iconName: 'lock',
          title: 'Finance is restricted for Content Editor',
          description: 'Your current role only includes Projects and Clients. Switch roles in the sidebar to inspect Finance data.',
          actionsHtml: renderButton({ label: 'Go to Home', variant: 'secondary', size: 'sm', iconLeft: 'home' }),
        })}
      </div>
    </section>

    <!-- 8. ALERT -->
    <section class="ds-section" id="comp-alert">
      <div class="ds-section-head">
        <h2>8. Alert</h2>
        <p>Four semantic tones with optional compact layout, action links, and dismiss controls.</p>
      </div>
      <div class="ds-stack">
        ${renderAlert({
          tone: 'info',
          title: 'Call with Northwind Labs starts in 10 minutes',
          description: 'Maya Patel asked to review the trimmed onboarding scope before discussing Q2 renewal.',
          actionLabel: 'Open brief',
          actionHref: './index.html#/clients/northwind',
        })}
        ${renderAlert({
          tone: 'success',
          title: 'Alder & Pine deposit received',
          description: '$9,600 cleared via ACH on Dec 18. Phase 2 kickoff is unblocked.',
          dismissible: true,
        })}
        ${renderAlert({
          tone: 'warning',
          title: 'Viewing as Content Editor (2 of 5 tools enabled)',
          description: 'Finance, Hiring, and Sales items are hidden across navigation, Home, and client briefs.',
          compact: true,
        })}
        ${renderAlert({
          tone: 'urgent',
          title: 'INV-2041 is 12 days overdue ($14,500)',
          description: 'Bring up payment timing on today’s Northwind Labs call before approving new contractor hours.',
          actionLabel: 'View invoice',
          actionHref: './index.html#/finance',
          dismissible: true,
        })}
      </div>
    </section>
  `;

  updateSwatchValues();

  // Interactive demo hooks
  const loadingBtn = document.getElementById('ds-loading-demo');
  if (loadingBtn) {
    loadingBtn.addEventListener('click', () => {
      loadingBtn.classList.add('is-loading');
      loadingBtn.disabled = true;
      loadingBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span><span>Saving…</span>';
      setTimeout(() => {
        loadingBtn.classList.remove('is-loading');
        loadingBtn.disabled = false;
        loadingBtn.innerHTML = '<span>Saved — click again</span>';
      }, 1200);
    });
  }

  bindTabs(document.getElementById('ds-tabs-underline'), (tabId) => {
    const panel = document.getElementById('ds-tabs-underline-panel');
    if (panel) panel.innerHTML = `Active panel: <strong style="text-transform: capitalize;">${tabId}</strong> — try clicking tabs or using Arrow keys.`;
  });

  bindTabs(document.getElementById('ds-tabs-pill'), (tabId) => {
    const panel = document.getElementById('ds-tabs-pill-panel');
    if (panel) panel.innerHTML = `Active filter: <strong style="text-transform: capitalize;">${tabId}</strong>`;
  });

  main.addEventListener('click', (e) => {
    const dismissBtn = e.target.closest('[data-dismiss-alert]');
    if (dismissBtn) {
      const alertEl = dismissBtn.closest('.alert');
      if (alertEl) alertEl.remove();
    }
  });
}

const initialTheme = initTheme();
renderHeaderActions(initialTheme);
renderShowcase();
