/* ==========================================================================
   One Home — Connected Views for All Five Tools
   Clients Directory, Projects, Finance, Hiring, and Sales.
   Uses ONLY design-system tokens and core components, linking every record
   back to the shared Client Pre-call Brief.
   ========================================================================== */

import {
  CLIENTS,
  PROJECTS,
  INVOICES,
  HIRING_ROLES,
  DEALS,
  getClientById,
  getSplitWaitItems,
  formatCurrency,
} from '../data.js';
import {
  escapeHtml,
  renderButton,
  renderCard,
  renderEmptyState,
  renderInput,
  renderStatusTag,
  renderTable,
  renderTableRow,
  renderTabs,
  bindTabs,
} from '../components.js';

function clientCell(clientId, canAccessClients) {
  const client = getClientById(clientId);
  const name = client ? client.name : clientId;
  if (!canAccessClients) return escapeHtml(name);
  return `<a href="#/clients/${escapeHtml(clientId)}" class="client-link">${escapeHtml(name)}</a>`;
}

function waitingCell(waitingOn) {
  if (waitingOn === 'client') return renderStatusTag({ label: 'Client', tone: 'warning', dot: false });
  if (waitingOn === 'us') return renderStatusTag({ label: 'Us', tone: 'info', dot: false });
  return renderStatusTag({ label: 'Clear', tone: 'success', dot: false });
}

/* 1. Clients Directory */
export function renderClientsDirectoryView(container, activeRole) {
  let query = '';

  const renderGrid = () => {
    const q = query.trim().toLowerCase();
    const list = CLIENTS.filter(
      (c) => !q || [c.name, c.sector, c.primaryContact.name, c.stage].join(' ').toLowerCase().includes(q)
    );
    const host = container.querySelector('#clients-grid-host');
    if (list.length === 0) {
      host.innerHTML = renderEmptyState({
        iconName: 'search',
        title: 'No matching clients',
        description: 'Try a different company name, sector, or contact.',
        actionsHtml: renderButton({ id: 'clients-clear-search', label: 'Clear search', variant: 'secondary', size: 'sm' }),
      });
      host.querySelector('#clients-clear-search')?.addEventListener('click', () => {
        query = '';
        container.querySelector('#clients-search').value = '';
        renderGrid();
      });
      return;
    }

    host.innerHTML = `<div class="clients-grid">${list
      .map((c) => {
        const split = getSplitWaitItems(c.id, activeRole.modules);
        const callTag = c.nextCall?.isSoon
          ? renderStatusTag({ label: c.nextCall.countdown, tone: 'info', solid: true })
          : renderStatusTag({ label: c.stage, tone: c.stageTone });

        return renderCard({
          variant: c.nextCall?.isSoon ? 'highlighted' : 'interactive',
          href: `#/clients/${c.id}`,
          title: c.name,
          subtitle: `${c.sector} · ${c.primaryContact.name}`,
          headerAction: callTag,
          bodyHtml: `
            <p style="margin: 0; font-size: var(--text-sm); color: var(--color-text-secondary);">${escapeHtml(c.summary)}</p>
            <div class="client-card-metrics">
              <div>
                <div class="client-metric-val">${split.waitingOnClient.length}</div>
                <div class="client-metric-label">On client</div>
              </div>
              <div>
                <div class="client-metric-val">${split.waitingOnUs.length}</div>
                <div class="client-metric-label">On us</div>
              </div>
              <div>
                <div class="client-metric-val mono">${c.annualValue > 0 ? formatCurrency(c.annualValue) : '—'}</div>
                <div class="client-metric-label">Annual</div>
              </div>
            </div>
          `,
          footerHtml: `<span>${c.nextCall ? escapeHtml(c.nextCall.countdown) : 'No call scheduled'}</span><span style="font-weight: var(--weight-semibold); color: var(--color-accent-text);">Open brief →</span>`,
        });
      })
      .join('')}</div>`;
  };

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Clients</h1>
        <p class="page-subtitle">Open any client to jump into their pre-call brief combining all enabled tools.</p>
      </div>
      <div class="toolbar-search">
        ${renderInput({ id: 'clients-search', type: 'search', size: 'sm', placeholder: 'Filter clients…', iconLeft: 'search', ariaLabel: 'Filter clients' })}
      </div>
    </div>
    <div id="clients-grid-host"></div>
  `;

  renderGrid();
  container.querySelector('#clients-search').addEventListener('input', (e) => {
    query = e.target.value;
    renderGrid();
  });
}

/* Shared helper for Projects, Finance, Hiring, Sales views */
function renderFilterableTableView(container, { title, subtitle, stats, tabs, getRows, renderRowsTable, searchPlaceholder }) {
  let tab = 'all';
  let query = '';

  const updateTable = () => {
    const q = query.trim().toLowerCase();
    const rows = getRows(tab, q);
    const host = container.querySelector('#tool-table-host');
    if (rows.length === 0) {
      host.innerHTML = renderEmptyState({
        iconName: 'search',
        title: `No matching ${title.toLowerCase()} records`,
        description: 'Adjust the filter tab or search query to see records.',
        actionsHtml: renderButton({ id: 'tool-reset-btn', label: 'Reset filters', variant: 'secondary', size: 'sm' }),
      });
      host.querySelector('#tool-reset-btn')?.addEventListener('click', () => {
        tab = 'all';
        query = '';
        renderFilterableTableView(container, { title, subtitle, stats, tabs, getRows, renderRowsTable, searchPlaceholder });
      });
      return;
    }
    host.innerHTML = renderRowsTable(rows);
  };

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(title)}</h1>
        <p class="page-subtitle">${escapeHtml(subtitle)}</p>
      </div>
    </div>
    <section class="stats-grid" aria-label="${escapeHtml(title)} summary">
      ${stats.map((s) => renderCard({ tight: true, variant: s.variant || 'default', bodyHtml: `<div class="card-stat-label">${escapeHtml(s.label)}</div><div class="card-stat-value">${escapeHtml(s.value)}</div><div class="card-stat-meta">${escapeHtml(s.meta)}</div>` })).join('')}
    </section>
    <div class="toolbar">
      ${renderTabs({ id: 'tool-filter-tabs', variant: 'pill', activeId: tab, tabs })}
      <div class="toolbar-search">
        ${renderInput({ id: 'tool-search', type: 'search', size: 'sm', placeholder: searchPlaceholder, iconLeft: 'search', ariaLabel: searchPlaceholder })}
      </div>
    </div>
    <div id="tool-table-host"></div>
  `;

  updateTable();
  bindTabs(container.querySelector('#tool-filter-tabs'), (id) => {
    tab = id;
    updateTable();
  });
  container.querySelector('#tool-search').addEventListener('input', (e) => {
    query = e.target.value;
    updateTable();
  });
}

/* 2. Projects */
export function renderProjectsView(container, activeRole) {
  const canClients = activeRole.modules.includes('clients');
  renderFilterableTableView(container, {
    title: 'Projects',
    subtitle: 'Deliverables, blockers, and client dependencies tied to active accounts.',
    searchPlaceholder: 'Search deliverables or clients…',
    stats: [
      { label: 'Active items', value: PROJECTS.length, meta: 'Across 5 client accounts' },
      { label: 'Overdue / due today', value: PROJECTS.filter((p) => p.urgency === 1).length, meta: 'Needs action now', variant: 'urgent' },
      { label: 'Waiting on client', value: PROJECTS.filter((p) => p.waitingOn === 'client').length, meta: 'Assets & approvals', variant: 'warning' },
      { label: 'Waiting on us', value: PROJECTS.filter((p) => p.waitingOn === 'us').length, meta: 'Internal ownership', variant: 'highlighted' },
    ],
    tabs: [
      { id: 'all', label: 'All', count: PROJECTS.length },
      { id: 'us', label: 'Waiting on us', count: PROJECTS.filter((p) => p.waitingOn === 'us').length },
      { id: 'client', label: 'Waiting on client', count: PROJECTS.filter((p) => p.waitingOn === 'client').length },
    ],
    getRows: (tab, q) =>
      PROJECTS.filter((p) => (tab === 'all' ? true : p.waitingOn === tab)).filter((p) => {
        if (!q) return true;
        const c = getClientById(p.clientId)?.name || '';
        return [p.title, p.projectName, p.owner, p.status, c].join(' ').toLowerCase().includes(q);
      }),
    renderRowsTable: (rows) =>
      renderTable({
        caption: 'Projects deliverables table',
        headers: ['Deliverable', 'Client', 'Owner', 'Waiting on', 'Status', 'Due'],
        rowsHtml: rows
          .map((p) =>
            renderTableRow({
              state: p.urgency === 1 ? 'urgent' : '',
              cells: [
                `<span class="table-row-title">${escapeHtml(p.title)}</span><span class="table-row-sub">${escapeHtml(p.projectName)}</span>`,
                clientCell(p.clientId, canClients),
                escapeHtml(p.owner),
                waitingCell(p.waitingOn),
                renderStatusTag({ label: p.status, tone: p.tone }),
                { html: `<span class="mono">${escapeHtml(p.dueLabel)}</span>`, nowrap: true },
              ],
            })
          )
          .join(''),
      }),
  });
}

/* 3. Finance */
export function renderFinanceView(container, activeRole) {
  const canClients = activeRole.modules.includes('clients');
  const overdueAmt = INVOICES.filter((i) => i.status === 'Overdue').reduce((s, i) => s + i.amount, 0);
  const openAmt = INVOICES.filter((i) => i.status !== 'Paid').reduce((s, i) => s + i.amount, 0);
  const paidAmt = INVOICES.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.amount, 0);
  const draftCount = INVOICES.filter((i) => i.status === 'Draft').length;

  renderFilterableTableView(container, {
    title: 'Finance',
    subtitle: 'Invoices, drafts, and overdue balances linked directly to client accounts.',
    searchPlaceholder: 'Search invoice ID or client…',
    stats: [
      { label: 'Overdue', value: formatCurrency(overdueAmt), meta: '1 invoice past due', variant: 'urgent' },
      { label: 'Total open', value: formatCurrency(openAmt), meta: `${INVOICES.filter((i) => i.status !== 'Paid').length} unpaid invoices`, variant: 'warning' },
      { label: 'Collected', value: formatCurrency(paidAmt), meta: 'Recently cleared via ACH' },
      { label: 'Drafts to send', value: draftCount, meta: 'Waiting on internal sign-off', variant: 'highlighted' },
    ],
    tabs: [
      { id: 'all', label: 'All', count: INVOICES.length },
      { id: 'open', label: 'Open', count: INVOICES.filter((i) => i.status !== 'Paid').length },
      { id: 'Paid', label: 'Paid', count: INVOICES.filter((i) => i.status === 'Paid').length },
    ],
    getRows: (tab, q) =>
      INVOICES.filter((i) => (tab === 'all' ? true : tab === 'open' ? i.status !== 'Paid' : i.status === tab)).filter((i) => {
        if (!q) return true;
        const c = getClientById(i.clientId)?.name || '';
        return [i.id, i.title, i.status, i.owner, c].join(' ').toLowerCase().includes(q);
      }),
    renderRowsTable: (rows) =>
      renderTable({
        caption: 'Finance invoices table',
        headers: ['Invoice', 'Client', 'Waiting on', 'Status', { label: 'Amount', align: 'right' }, 'Timing'],
        rowsHtml: rows
          .map((i) =>
            renderTableRow({
              state: i.status === 'Overdue' ? 'urgent' : i.status === 'Paid' ? 'muted' : '',
              cells: [
                `<span class="table-row-title mono">${escapeHtml(i.id)}</span><span class="table-row-sub">${escapeHtml(i.title)}</span>`,
                clientCell(i.clientId, canClients),
                waitingCell(i.waitingOn),
                renderStatusTag({ label: i.status, tone: i.tone }),
                { html: `<span class="mono">${formatCurrency(i.amount)}</span>`, align: 'right' },
                { html: `<span class="mono">${escapeHtml(i.dueLabel)}</span>`, nowrap: true },
              ],
            })
          )
          .join(''),
      }),
  });
}

/* 4. Hiring */
export function renderHiringView(container, activeRole) {
  const canClients = activeRole.modules.includes('clients');
  renderFilterableTableView(container, {
    title: 'Hiring',
    subtitle: 'Open roles and contractors tied directly to active client engagements.',
    searchPlaceholder: 'Search roles, stages, or clients…',
    stats: [
      { label: 'Open roles', value: HIRING_ROLES.length, meta: 'Staffing 4 clients' },
      { label: 'Total candidates', value: HIRING_ROLES.reduce((s, h) => s + h.candidates, 0), meta: 'In active pipeline' },
      { label: 'Offer expiring', value: HIRING_ROLES.filter((h) => h.urgency === 1).length, meta: 'Needs sign-off today', variant: 'urgent' },
      { label: 'Waiting on client', value: HIRING_ROLES.filter((h) => h.waitingOn === 'client').length, meta: 'Rate & scope approval', variant: 'warning' },
    ],
    tabs: [
      { id: 'all', label: 'All', count: HIRING_ROLES.length },
      { id: 'us', label: 'Waiting on us', count: HIRING_ROLES.filter((h) => h.waitingOn === 'us').length },
      { id: 'client', label: 'Waiting on client', count: HIRING_ROLES.filter((h) => h.waitingOn === 'client').length },
    ],
    getRows: (tab, q) =>
      HIRING_ROLES.filter((h) => (tab === 'all' ? true : h.waitingOn === tab)).filter((h) => {
        if (!q) return true;
        const c = getClientById(h.clientId)?.name || '';
        return [h.title, h.stage, h.status, h.owner, c].join(' ').toLowerCase().includes(q);
      }),
    renderRowsTable: (rows) =>
      renderTable({
        caption: 'Hiring roles table',
        headers: ['Role', 'Client', 'Stage', 'Waiting on', 'Status', { label: 'Candidates', align: 'right' }],
        rowsHtml: rows
          .map((h) =>
            renderTableRow({
              state: h.urgency === 1 ? 'urgent' : h.waitingOn === 'none' ? 'muted' : '',
              cells: [
                `<span class="table-row-title">${escapeHtml(h.title)}</span><span class="table-row-sub">${escapeHtml(h.dueLabel)} · ${escapeHtml(h.owner)}</span>`,
                clientCell(h.clientId, canClients),
                escapeHtml(h.stage),
                waitingCell(h.waitingOn),
                renderStatusTag({ label: h.status, tone: h.tone }),
                { html: `<span class="mono">${h.candidates}</span>`, align: 'right' },
              ],
            })
          )
          .join(''),
      }),
  });
}

/* 5. Sales */
export function renderSalesView(container, activeRole) {
  const canClients = activeRole.modules.includes('clients');
  const pipelineValue = DEALS.reduce((s, d) => s + d.value, 0);
  const clientWaitDeals = DEALS.filter((d) => d.waitingOn === 'client').length;

  renderFilterableTableView(container, {
    title: 'Sales',
    subtitle: 'Active expansions, renewals, and new statements of work linked to clients.',
    searchPlaceholder: 'Search opportunities or clients…',
    stats: [
      { label: 'Active pipeline', value: formatCurrency(pipelineValue), meta: `${DEALS.length} open opportunities` },
      { label: 'Waiting on client', value: clientWaitDeals, meta: 'Legal, RFP & signatures', variant: 'warning' },
      { label: 'Waiting on us', value: DEALS.filter((d) => d.waitingOn === 'us').length, meta: 'Proposals & follow-ups', variant: 'highlighted' },
      { label: 'Dec close target', value: formatCurrency(DEALS.filter((d) => d.dueLabel.includes('Dec')).reduce((s, d) => s + d.value, 0)), meta: 'Northwind, Kestrel & Alder' },
    ],
    tabs: [
      { id: 'all', label: 'All', count: DEALS.length },
      { id: 'client', label: 'Waiting on client', count: clientWaitDeals },
      { id: 'us', label: 'Waiting on us', count: DEALS.filter((d) => d.waitingOn === 'us').length },
    ],
    getRows: (tab, q) =>
      DEALS.filter((d) => (tab === 'all' ? true : d.waitingOn === tab)).filter((d) => {
        if (!q) return true;
        const c = getClientById(d.clientId)?.name || '';
        return [d.title, d.stage, d.status, d.owner, c].join(' ').toLowerCase().includes(q);
      }),
    renderRowsTable: (rows) =>
      renderTable({
        caption: 'Sales pipeline table',
        headers: ['Opportunity', 'Client', 'Stage', 'Waiting on', 'Status', { label: 'Value', align: 'right' }],
        rowsHtml: rows
          .map((d) =>
            renderTableRow({
              cells: [
                `<span class="table-row-title">${escapeHtml(d.title)}</span><span class="table-row-sub">${escapeHtml(d.dueLabel)} · ${escapeHtml(d.owner)}</span>`,
                clientCell(d.clientId, canClients),
                escapeHtml(d.stage),
                waitingCell(d.waitingOn),
                renderStatusTag({ label: d.status, tone: d.tone }),
                { html: `<span class="mono">${formatCurrency(d.value)}</span>`, align: 'right' },
              ],
            })
          )
          .join(''),
      }),
  });
}
