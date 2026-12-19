/* ==========================================================================
   One Home — "Before the client call" Screen (#/clients/:id)
   Designed so the most critical call context is readable WITHOUT scrolling
   on both laptop and phone:
     1. Compact client header with call countdown & contact
     2. Hero "Last thing the client said" quote card
     3. Two clearly separate groups: "Waiting on client" vs "Waiting on us"
   Below the fold: connected 360° tabs across Projects, Finance, Hiring,
   Sales, and Messages (each with honest Empty States when data is missing).
   ========================================================================== */

import { CLIENTS, getClientBundle, getSplitWaitItems, formatCurrency } from '../data.js';
import { MODULES, getModuleMeta } from '../roles.js';
import { navigateTo } from '../router.js';
import {
  escapeHtml,
  renderAlert,
  renderButton,
  renderCard,
  renderDomainBadge,
  renderEmptyState,
  renderSelect,
  renderStatusTag,
  renderTable,
  renderTableRow,
  renderTabs,
  bindTabs,
} from '../components.js';
import { icon } from '../icons.js';

let activeDetailTab = 'projects';

function renderWaitGroup(items, emptyTitle, emptyDesc) {
  if (items.length === 0) {
    return renderEmptyState({
      variant: 'compact',
      iconName: 'checkCircle',
      title: emptyTitle,
      description: emptyDesc,
    });
  }

  return items
    .map(
      (item) => `
      <div class="wait-item">
        <div class="wait-item-top">
          <div class="wait-item-title">${escapeHtml(item.title)}</div>
          ${renderStatusTag({ label: item.status, tone: item.tone })}
        </div>
        <div class="wait-item-note">${escapeHtml(item.description)}</div>
        <div class="wait-item-meta">
          <div class="inline-meta">
            ${renderDomainBadge(item.module)}
            <span aria-hidden="true">·</span>
            <span class="mono">${escapeHtml(item.dueLabel)}</span>
          </div>
          <a href="${escapeHtml(item.actionHref)}" style="font-size: var(--text-xs); font-weight: var(--weight-semibold);">
            Open ${escapeHtml(item.actionLabel)} →
          </a>
        </div>
      </div>
    `
    )
    .join('');
}

function renderTabPanel(tabId, bundle, activeRole) {
  const { client, projects, invoices, hiringRoles, deals, messages } = bundle;

  if (tabId === 'projects') {
    if (projects.length === 0) {
      return renderEmptyState({
        iconName: 'folder',
        title: `No projects yet for ${client.name}`,
        description: 'Kickoff tasks and milestones will appear once a project is created.',
      });
    }
    return renderTable({
      caption: `${client.name} projects`,
      headers: ['Deliverable', 'Project', 'Waiting on', 'Status', 'Due'],
      rowsHtml: projects
        .map((p) =>
          renderTableRow({
            state: p.urgency === 1 ? 'urgent' : '',
            cells: [
              `<span class="table-row-title">${escapeHtml(p.title)}</span><span class="table-row-sub">${escapeHtml(p.note)}</span>`,
              escapeHtml(p.projectName),
              p.waitingOn === 'client'
                ? renderStatusTag({ label: 'Client', tone: 'warning', dot: false })
                : p.waitingOn === 'us'
                  ? renderStatusTag({ label: 'Us', tone: 'info', dot: false })
                  : renderStatusTag({ label: 'Clear', tone: 'neutral', dot: false }),
              renderStatusTag({ label: p.status, tone: p.tone }),
              { html: `<span class="mono">${escapeHtml(p.dueLabel)}</span>`, nowrap: true },
            ],
          })
        )
        .join(''),
    });
  }

  if (tabId === 'finance') {
    if (!activeRole.modules.includes('finance')) {
      return renderEmptyState({
        variant: 'locked',
        iconName: 'lock',
        title: `Finance is restricted for ${activeRole.shortName}`,
        description: 'Switch to Ops Lead or Finance Partner to inspect invoice history.',
      });
    }
    if (invoices.length === 0) {
      return renderEmptyState({
        iconName: 'wallet',
        title: `No invoices yet for ${client.name}`,
        description: 'Once their statement of work is signed, drafts and receivables will appear here.',
        actionsHtml: renderButton({ label: 'Open Finance', variant: 'secondary', size: 'sm', href: '#/finance' }),
      });
    }
    return renderTable({
      caption: `${client.name} invoices`,
      headers: ['Invoice', 'Status', 'Waiting on', { label: 'Amount', align: 'right' }, 'Timing'],
      rowsHtml: invoices
        .map((i) =>
          renderTableRow({
            state: i.status === 'Overdue' ? 'urgent' : i.status === 'Paid' ? 'muted' : '',
            cells: [
              `<span class="table-row-title mono">${escapeHtml(i.id)}</span><span class="table-row-sub">${escapeHtml(i.title)}</span>`,
              renderStatusTag({ label: i.status, tone: i.tone }),
              i.waitingOn === 'client'
                ? renderStatusTag({ label: 'Client', tone: 'warning', dot: false })
                : i.waitingOn === 'us'
                  ? renderStatusTag({ label: 'Us', tone: 'info', dot: false })
                  : renderStatusTag({ label: 'Done', tone: 'success', dot: false }),
              { html: `<span class="mono">${formatCurrency(i.amount)}</span>`, align: 'right' },
              { html: `<span class="mono">${escapeHtml(i.dueLabel)}</span>`, nowrap: true },
            ],
          })
        )
        .join(''),
    });
  }

  if (tabId === 'hiring') {
    if (!activeRole.modules.includes('hiring')) {
      return renderEmptyState({
        variant: 'locked',
        iconName: 'lock',
        title: `Hiring is restricted for ${activeRole.shortName}`,
        description: 'Switch to Ops Lead or Hiring Lead to view roles tied to this account.',
      });
    }
    if (hiringRoles.length === 0) {
      return renderEmptyState({
        iconName: 'briefcase',
        title: `No open roles tied to ${client.name}`,
        description: 'Add staffing requests here whenever a new scope needs specialist capacity.',
      });
    }
    return renderTable({
      caption: `${client.name} hiring roles`,
      headers: ['Role', 'Stage', 'Status', { label: 'Candidates', align: 'right' }, 'Timing'],
      rowsHtml: hiringRoles
        .map((h) =>
          renderTableRow({
            state: h.urgency === 1 ? 'urgent' : '',
            cells: [
              `<span class="table-row-title">${escapeHtml(h.title)}</span><span class="table-row-sub">${escapeHtml(h.note)}</span>`,
              escapeHtml(h.stage),
              renderStatusTag({ label: h.status, tone: h.tone }),
              { html: `<span class="mono">${h.candidates}</span>`, align: 'right' },
              { html: `<span class="mono">${escapeHtml(h.dueLabel)}</span>`, nowrap: true },
            ],
          })
        )
        .join(''),
    });
  }

  if (tabId === 'sales') {
    if (!activeRole.modules.includes('sales')) {
      return renderEmptyState({
        variant: 'locked',
        iconName: 'lock',
        title: `Sales is restricted for ${activeRole.shortName}`,
        description: 'Switch to Ops Lead or Account Exec to review deals and renewals.',
      });
    }
    if (deals.length === 0) {
      return renderEmptyState({
        iconName: 'trending',
        title: `No active sales deals for ${client.name}`,
        description: 'Renewals and expansion opportunities will appear here as they open.',
      });
    }
    return renderTable({
      caption: `${client.name} sales deals`,
      headers: ['Opportunity', 'Stage', 'Status', { label: 'Value', align: 'right' }, 'Target'],
      rowsHtml: deals
        .map((d) =>
          renderTableRow({
            cells: [
              `<span class="table-row-title">${escapeHtml(d.title)}</span><span class="table-row-sub">${escapeHtml(d.note)}</span>`,
              escapeHtml(d.stage),
              renderStatusTag({ label: d.status, tone: d.tone }),
              { html: `<span class="mono">${formatCurrency(d.value)}</span>`, align: 'right' },
              { html: `<span class="mono">${escapeHtml(d.dueLabel)}</span>`, nowrap: true },
            ],
          })
        )
        .join(''),
    });
  }

  // Messages tab
  if (messages.length === 0) {
    return renderEmptyState({
      iconName: 'message',
      title: `No messages logged yet with ${client.name}`,
      description: 'Once emails or Slack updates arrive, the latest client message will pin automatically above the fold.',
    });
  }

  return `
    <div class="message-timeline">
      ${messages
        .map(
          (m) => `
        <div class="message-item ${m.from === 'client' ? 'is-client' : ''}">
          <div class="message-item-head">
            <div class="inline-meta">
              <span class="message-sender">${escapeHtml(m.sender)}</span>
              <span>· ${escapeHtml(m.senderRole)}</span>
              ${m.from === 'client' ? renderStatusTag({ label: 'Client', tone: 'info', dot: false }) : renderStatusTag({ label: 'Team', tone: 'neutral', dot: false })}
            </div>
            <span class="inline-meta mono">${escapeHtml(m.channel)} · ${escapeHtml(m.timestamp)}</span>
          </div>
          <p class="message-body">${escapeHtml(m.body)}</p>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

export function renderClientCallView(container, clientId, activeRole) {
  const bundle = getClientBundle(clientId) || getClientBundle(CLIENTS[0].id);
  const { client, projects, invoices, hiringRoles, deals, messages, lastClientMessage } = bundle;

  const { waitingOnClient, waitingOnUs } = getSplitWaitItems(client.id, activeRole.modules);
  const allSplit = getSplitWaitItems(
    client.id,
    MODULES.map((m) => m.key)
  );
  const hiddenCount =
    allSplit.waitingOnClient.length + allSplit.waitingOnUs.length - (waitingOnClient.length + waitingOnUs.length);

  const permittedDetailTabs = [
    ...(activeRole.modules.includes('projects') ? [{ id: 'projects', label: 'Projects', count: projects.length }] : []),
    ...(activeRole.modules.includes('finance') ? [{ id: 'finance', label: 'Finance', count: invoices.length }] : []),
    ...(activeRole.modules.includes('hiring') ? [{ id: 'hiring', label: 'Hiring', count: hiringRoles.length }] : []),
    ...(activeRole.modules.includes('sales') ? [{ id: 'sales', label: 'Sales', count: deals.length }] : []),
    { id: 'messages', label: 'Messages', count: messages.length },
  ];

  if (!permittedDetailTabs.some((t) => t.id === activeDetailTab)) {
    activeDetailTab = permittedDetailTabs[0]?.id || 'messages';
  }

  container.innerHTML = `
    <!-- ABOVE THE FOLD: Client Header + Last thing client said + Split wait lists -->
    <section class="brief-hero" aria-label="Pre-call summary">
      <div class="brief-header">
        <div class="brief-title-group">
          <div class="brief-title-row">
            <h1 class="brief-title">${escapeHtml(client.name)}</h1>
            ${
              client.nextCall
                ? renderStatusTag({
                    label: client.nextCall.countdown,
                    tone: client.nextCall.isSoon ? 'info' : 'neutral',
                    solid: client.nextCall.isSoon,
                    size: 'md',
                  })
                : renderStatusTag({ label: client.stage, tone: client.stageTone, size: 'md' })
            }
          </div>
          <div class="brief-contact-row">
            <span><strong>${escapeHtml(client.primaryContact.name)}</strong> · ${escapeHtml(client.primaryContact.role)}</span>
            ${
              client.nextCall
                ? `<span class="inline-meta">${icon('video', 'icon icon-sm')}<span>${escapeHtml(client.nextCall.time)} (${escapeHtml(client.nextCall.channel)})</span></span>`
                : `<span class="inline-meta">${escapeHtml(client.sector)}</span>`
            }
          </div>
        </div>

        <div class="page-actions">
          <div style="width: 195px;">
            ${renderSelect({
              id: 'brief-client-switcher',
              size: 'sm',
              value: client.id,
              options: CLIENTS.map((c) => ({
                value: c.id,
                label: c.nextCall?.isSoon ? `${c.name} (10m!)` : c.name,
              })),
            })}
          </div>
          ${
            client.nextCall?.isSoon
              ? renderButton({
                  id: 'join-call-btn',
                  label: 'Copy agenda',
                  variant: 'primary',
                  size: 'sm',
                  iconLeft: 'copy',
                })
              : ''
          }
        </div>
      </div>

      <!-- Last thing the client said (ALWAYS visible without scrolling!) -->
      ${
        lastClientMessage
          ? renderCard({
              className: 'quote-card',
              bodyHtml: `
                <div class="quote-meta">
                  <span class="quote-eyebrow">${icon('message', 'icon icon-sm')}<span>Last thing the client said</span></span>
                  <div class="inline-meta">
                    ${renderStatusTag({ label: lastClientMessage.contextTag, tone: 'info', dot: false })}
                    <span class="mono">${escapeHtml(lastClientMessage.timestamp)}</span>
                  </div>
                </div>
                <p class="quote-text">“${escapeHtml(lastClientMessage.body)}”</p>
                <div class="quote-footer">
                  <span>— <strong>${escapeHtml(lastClientMessage.sender)}</strong>, ${escapeHtml(lastClientMessage.senderRole)}</span>
                  <span>${escapeHtml(lastClientMessage.channel)}</span>
                </div>
              `,
            })
          : renderEmptyState({
              variant: 'compact',
              iconName: 'message',
              title: `No client message yet from ${client.name}`,
              description: `As soon as ${client.primaryContact.name} emails or messages on Slack, their latest words will appear here.`,
            })
      }

      ${
        hiddenCount > 0
          ? renderAlert({
              tone: 'warning',
              compact: true,
              title: `${hiddenCount} open item${hiddenCount === 1 ? '' : 's'} hidden for ${activeRole.shortName}`,
              description: `Only ${activeRole.modules.map((k) => getModuleMeta(k)?.label).join(' and ')} items are shown below.`,
            })
          : ''
      }

      <!-- Two unmistakably separate groups -->
      <div class="wait-split" aria-label="Pending items split by owner">
        <div class="stack-sm">
          <div class="wait-group-header">
            <h2 class="wait-group-title">
              ${icon('clock', 'icon')}
              <span>Waiting on client</span>
            </h2>
            ${renderStatusTag({ label: `${waitingOnClient.length} item${waitingOnClient.length === 1 ? '' : 's'}`, tone: waitingOnClient.length > 0 ? 'warning' : 'success', dot: false })}
          </div>
          ${renderCard({
            variant: waitingOnClient.length > 0 ? 'warning' : 'default',
            className: 'wait-list-card',
            bodyHtml: renderWaitGroup(
              waitingOnClient,
              'Nothing waiting on the client',
              `No pending approvals, invoices, or sign-offs blocked on ${client.name}.`
            ),
          })}
        </div>

        <div class="stack-sm">
          <div class="wait-group-header">
            <h2 class="wait-group-title">
              ${icon('checkCircle', 'icon')}
              <span>Waiting on us</span>
            </h2>
            ${renderStatusTag({ label: `${waitingOnUs.length} item${waitingOnUs.length === 1 ? '' : 's'}`, tone: waitingOnUs.length > 0 ? 'info' : 'success', dot: false })}
          </div>
          ${renderCard({
            variant: waitingOnUs.length > 0 ? 'highlighted' : 'default',
            className: 'wait-list-card',
            bodyHtml: renderWaitGroup(
              waitingOnUs,
              'Nothing waiting on your team',
              'You are all caught up on every active deliverable for this call.'
            ),
          })}
        </div>
      </div>
    </section>

    <!-- BELOW THE FOLD: Connected 360° Details -->
    <section class="stack-md" aria-label="Connected client details" style="margin-top: var(--space-2);">
      <div class="toolbar">
        <h2 style="margin: 0; font-size: var(--text-lg); font-weight: var(--weight-semibold);">
          Full context across tools
        </h2>
        <span class="inline-meta mono">
          Account value: ${client.annualValue > 0 ? formatCurrency(client.annualValue) : 'Pre-contract'} · Lead: ${escapeHtml(client.accountLead)}
        </span>
      </div>

      ${renderTabs({
        id: 'client-detail-tabs',
        variant: 'underline',
        activeId: activeDetailTab,
        ariaLabel: 'Client tool records',
        tabs: permittedDetailTabs,
      })}

      <div id="client-detail-panel">
        ${renderTabPanel(activeDetailTab, bundle, activeRole)}
      </div>
    </section>
  `;

  // Client switcher
  const switcher = container.querySelector('#brief-client-switcher');
  if (switcher) {
    switcher.setAttribute('aria-label', 'Switch client brief');
    switcher.addEventListener('change', (e) => navigateTo(`#/clients/${e.target.value}`));
  }

  // Copy quick call agenda button
  const copyBtn = container.querySelector('#join-call-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const agenda = [
        `${client.name} — ${client.nextCall?.title || 'Client Call'}`,
        lastClientMessage ? `Last client note: "${lastClientMessage.body}"` : '',
        '',
        `Waiting on client (${waitingOnClient.length}):`,
        ...waitingOnClient.map((i) => `- [${i.module}] ${i.title} (${i.dueLabel})`),
        '',
        `Waiting on us (${waitingOnUs.length}):`,
        ...waitingOnUs.map((i) => `- [${i.module}] ${i.title} (${i.dueLabel})`),
      ]
        .filter((l) => l !== undefined)
        .join('\n');

      navigator.clipboard?.writeText(agenda).catch(() => {});
      copyBtn.innerHTML = `${icon('check', 'icon icon-sm')}<span>Agenda copied</span>`;
      setTimeout(() => {
        copyBtn.innerHTML = `${icon('copy', 'icon icon-sm')}<span>Copy agenda</span>`;
      }, 1800);
    });
  }

  // Detail tabs
  bindTabs(container.querySelector('#client-detail-tabs'), (tabId) => {
    activeDetailTab = tabId;
    const panel = container.querySelector('#client-detail-panel');
    panel.innerHTML = renderTabPanel(tabId, bundle, activeRole);
  });
}
