/* ==========================================================================
   One Home — Home Screen ("What needs my attention today")
   Pulls live items from all five tools (respecting active role), sorted by
   urgency, with clear status tags, client brief links, and tool links.
   ========================================================================== */

import { TODAY_LABEL, CURRENT_TIME_LABEL, CLIENTS, getAttentionItems } from '../data.js';
import { MODULES, getModuleMeta } from '../roles.js';
import {
  escapeHtml,
  renderAlert,
  renderButton,
  renderCard,
  renderDomainBadge,
  renderEmptyState,
  renderInput,
  renderStatusTag,
  renderTabs,
  bindTabs,
} from '../components.js';
import { icon } from '../icons.js';

let activeFilter = 'all';
let searchQuery = '';

function getFilteredItems(allItems) {
  const q = searchQuery.trim().toLowerCase();
  return allItems.filter((item) => {
    if (activeFilter === 'urgent' && item.urgency > 2) return false;
    if (activeFilter === 'waiting-client' && item.waitingOn !== 'client') return false;
    if (activeFilter === 'waiting-us' && item.waitingOn !== 'us') return false;
    if (['projects', 'clients', 'finance', 'hiring', 'sales'].includes(activeFilter) && item.module !== activeFilter) {
      return false;
    }
    if (!q) return true;
    return [item.title, item.description, item.clientName, item.status, item.owner, item.module]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });
}

function renderUrgencyBadge(item) {
  if (item.urgency === 1) {
    return renderStatusTag({ label: item.status, tone: item.tone, solid: Boolean(item.solid) });
  }
  return renderStatusTag({ label: item.status, tone: item.tone });
}

function renderAttentionList(items, canAccessClients) {
  if (items.length === 0) {
    return renderEmptyState({
      iconName: 'search',
      title: 'No items match this view',
      description: 'Try clearing your search or switching back to All attention items.',
      actionsHtml: renderButton({
        id: 'home-reset-filters',
        label: 'Reset filters',
        variant: 'secondary',
        size: 'sm',
      }),
    });
  }

  const rowsHtml = items
    .map((item) => {
      const urgencyClass = item.urgency === 1 ? 'is-urgent' : item.urgency === 2 ? 'is-today' : '';
      const clientEl = canAccessClients
        ? `<a href="#/clients/${escapeHtml(item.clientId)}" class="client-link">${escapeHtml(item.clientName)}</a>`
        : `<span style="font-weight: var(--weight-medium); color: var(--color-text-secondary);">${escapeHtml(item.clientName)}</span>`;

      return `
        <article class="attention-row ${urgencyClass}">
          <div style="min-width: 0;">
            <div class="attention-title">${escapeHtml(item.title)}</div>
            <div class="attention-desc">${escapeHtml(item.description)}</div>
          </div>
          <div class="attention-row-meta" style="display: contents;">
            <div>${renderDomainBadge(item.module)}</div>
            <div>${renderUrgencyBadge(item)}</div>
            <div class="inline-meta" style="flex-direction: column; align-items: flex-start; gap: 2px;">
              <span>${clientEl}</span>
              <span class="mono" style="font-size: 11px;">${escapeHtml(item.dueLabel)}</span>
            </div>
          </div>
          <div style="display: flex; justify-content: flex-end;">
            ${renderButton({
              label: item.actionLabel,
              variant: item.urgency === 1 && item.solid ? 'primary' : 'secondary',
              size: 'sm',
              iconRight: 'chevronRight',
              href: item.actionHref,
            })}
          </div>
        </article>
      `;
    })
    .join('');

  return renderCard({
    className: 'attention-list-card',
    bodyHtml: rowsHtml,
  });
}

export function renderHomeView(container, activeRole) {
  const allItems = getAttentionItems(activeRole.modules);
  const allFiveCount = getAttentionItems(MODULES.map((m) => m.key)).length;
  const hiddenCount = Math.max(0, allFiveCount - allItems.length);
  const canAccessClients = activeRole.modules.includes('clients');

  // If user switches to a role that no longer includes activeFilter, reset gracefully
  if (
    ['projects', 'clients', 'finance', 'hiring', 'sales'].includes(activeFilter) &&
    !activeRole.modules.includes(activeFilter)
  ) {
    activeFilter = 'all';
  }

  const urgentCount = allItems.filter((i) => i.urgency === 1).length;
  const todayCount = allItems.filter((i) => i.urgency === 2).length;
  const waitingClientCount = allItems.filter((i) => i.waitingOn === 'client').length;
  const waitingUsCount = allItems.filter((i) => i.waitingOn === 'us').length;
  const soonCallClient = CLIENTS.find((c) => c.nextCall && c.nextCall.isSoon);

  const filterTabs = [
    { id: 'all', label: 'All', count: allItems.length },
    { id: 'urgent', label: 'Urgent & today', count: urgentCount + todayCount },
    ...activeRole.modules.map((key) => ({
      id: key,
      label: getModuleMeta(key)?.label || key,
      count: allItems.filter((i) => i.module === key).length,
    })),
  ];

  const firstName = activeRole.person.split(' ')[0];
  const filtered = getFilteredItems(allItems);

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">What needs attention today</h1>
        <p class="page-subtitle">
          ${escapeHtml(TODAY_LABEL)} · ${escapeHtml(CURRENT_TIME_LABEL)} · Good morning, ${escapeHtml(firstName)}
        </p>
      </div>
      <div class="page-actions">
        ${
          canAccessClients && soonCallClient
            ? renderButton({
                label: `Call brief: ${soonCallClient.name}`,
                variant: 'primary',
                size: 'sm',
                iconLeft: 'video',
                href: `#/clients/${soonCallClient.id}`,
              })
            : ''
        }
      </div>
    </div>

    ${
      canAccessClients && soonCallClient
        ? renderAlert({
            tone: 'info',
            title: `${soonCallClient.nextCall.countdown} with ${soonCallClient.name}`,
            description: `${soonCallClient.primaryContact.name} sent a Slack message 28 minutes ago asking to trim onboarding and confirm the React contractor.`,
            actionLabel: 'Open pre-call brief',
            actionHref: `#/clients/${soonCallClient.id}`,
          })
        : ''
    }

    ${
      hiddenCount > 0
        ? renderAlert({
            tone: 'warning',
            compact: true,
            title: `Showing ${activeRole.modules.length} of 5 tools for ${activeRole.shortName}`,
            description: `${hiddenCount} attention items from restricted tools are hidden in this role.`,
          })
        : ''
    }

    <section class="stats-grid" aria-label="Attention summary">
      ${renderCard({
        tight: true,
        variant: urgentCount > 0 ? 'urgent' : 'default',
        bodyHtml: `
          <div class="card-stat-label">Urgent / overdue</div>
          <div class="card-stat-value">${urgentCount}</div>
          <div class="card-stat-meta">Handle before end of day</div>
        `,
      })}
      ${renderCard({
        tight: true,
        variant: todayCount > 0 ? 'warning' : 'default',
        bodyHtml: `
          <div class="card-stat-label">Due today</div>
          <div class="card-stat-value">${todayCount}</div>
          <div class="card-stat-meta">Active deadlines &amp; calls</div>
        `,
      })}
      ${renderCard({
        tight: true,
        bodyHtml: `
          <div class="card-stat-label">Waiting on client</div>
          <div class="card-stat-value">${waitingClientCount}</div>
          <div class="card-stat-meta">Approvals, POs &amp; assets</div>
        `,
      })}
      ${renderCard({
        tight: true,
        variant: 'highlighted',
        bodyHtml: `
          <div class="card-stat-label">Waiting on us</div>
          <div class="card-stat-value">${waitingUsCount}</div>
          <div class="card-stat-meta">Next moves we own</div>
        `,
      })}
    </section>

    <div class="toolbar">
      ${renderTabs({
        id: 'home-filter-tabs',
        variant: 'pill',
        activeId: activeFilter,
        ariaLabel: 'Filter attention items by urgency or tool',
        tabs: filterTabs,
      })}
      <div class="toolbar-search">
        ${renderInput({
          id: 'home-search-input',
          type: 'search',
          size: 'sm',
          value: searchQuery,
          placeholder: 'Search client, task, invoice…',
          iconLeft: 'search',
          ariaLabel: 'Search attention items',
        })}
      </div>
    </div>

    <section id="home-attention-list" aria-label="Sorted attention items">
      ${renderAttentionList(filtered, canAccessClients)}
    </section>

    <p class="inline-meta" style="margin: 0;">
      ${icon('info', 'icon icon-sm')}
      <span>Sorted by urgency (overdue → due today → upcoming) across ${activeRole.modules.map((k) => getModuleMeta(k)?.label).join(', ')}.</span>
    </p>
  `;

  const bindReset = () => {
    const resetBtn = container.querySelector('#home-reset-filters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeFilter = 'all';
        searchQuery = '';
        renderHomeView(container, activeRole);
      });
    }
  };

  bindReset();

  bindTabs(container.querySelector('#home-filter-tabs'), (tabId) => {
    activeFilter = tabId;
    const listHost = container.querySelector('#home-attention-list');
    listHost.innerHTML = renderAttentionList(getFilteredItems(allItems), canAccessClients);
    bindReset();
  });

  const searchInput = container.querySelector('#home-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      const listHost = container.querySelector('#home-attention-list');
      listHost.innerHTML = renderAttentionList(getFilteredItems(allItems), canAccessClients);
      bindReset();
    });
  }
}
