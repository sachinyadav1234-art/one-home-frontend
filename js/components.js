/* ==========================================================================
   One Home — Core Component Renderers
   Every view in the app renders UI exclusively through these 8 primitives.
   ========================================================================== */

import { icon } from './icons.js';

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* 1. Button */
export function renderButton({
  label,
  variant = 'secondary',
  size = 'md',
  iconLeft = '',
  iconRight = '',
  disabled = false,
  loading = false,
  href = '',
  type = 'button',
  id = '',
  ariaLabel = '',
  attrs = '',
  className = '',
}) {
  const classes = [
    'btn',
    `btn-${variant}`,
    size !== 'md' ? `btn-${size}` : '',
    loading ? 'is-loading' : '',
    !label && (iconLeft || iconRight) ? 'btn-icon' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = [
    loading ? '<span class="btn-spinner" aria-hidden="true"></span>' : iconLeft ? icon(iconLeft, size === 'sm' ? 'icon icon-sm' : 'icon') : '',
    label ? `<span>${escapeHtml(label)}</span>` : '',
    !loading && iconRight ? icon(iconRight, size === 'sm' ? 'icon icon-sm' : 'icon') : '',
  ]
    .filter(Boolean)
    .join('');

  const idAttr = id ? `id="${escapeHtml(id)}"` : '';
  const ariaAttr = ariaLabel ? `aria-label="${escapeHtml(ariaLabel)}"` : '';

  if (href) {
    const disabledAttrs = disabled || loading ? 'aria-disabled="true" tabindex="-1"' : '';
    return `<a href="${escapeHtml(href)}" class="${classes}" ${idAttr} ${ariaAttr} ${disabledAttrs} ${attrs}>${content}</a>`;
  }

  return `<button type="${escapeHtml(type)}" class="${classes}" ${idAttr} ${ariaAttr} ${disabled || loading ? 'disabled' : ''} ${attrs}>${content}</button>`;
}

/* 2. Input / Select / Textarea */
export function renderInput({
  id,
  label = '',
  type = 'text',
  value = '',
  placeholder = '',
  helper = '',
  error = '',
  iconLeft = '',
  required = false,
  disabled = false,
  size = 'md',
  ariaLabel = '',
  attrs = '',
  className = '',
}) {
  const helperId = helper || error ? `${id}-hint` : '';
  const hasError = Boolean(error);
  const inputClasses = [
    'input',
    size === 'sm' ? 'input-sm' : '',
    iconLeft ? 'input-has-icon' : '',
    hasError ? 'is-error' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return `
    <div class="field ${hasError ? 'has-error' : ''}">
      ${label ? `<label class="field-label" for="${escapeHtml(id)}">${escapeHtml(label)}${required ? '<span class="field-required" aria-hidden="true">*</span>' : ''}</label>` : ''}
      <div class="input-wrap">
        ${iconLeft ? `<span class="input-prefix-icon">${icon(iconLeft, size === 'sm' ? 'icon icon-sm' : 'icon')}</span>` : ''}
        <input
          id="${escapeHtml(id)}"
          type="${escapeHtml(type)}"
          class="${inputClasses}"
          value="${escapeHtml(value)}"
          placeholder="${escapeHtml(placeholder)}"
          ${ariaLabel ? `aria-label="${escapeHtml(ariaLabel)}"` : ''}
          ${required ? 'required' : ''}
          ${disabled ? 'disabled' : ''}
          ${hasError ? 'aria-invalid="true"' : ''}
          ${helperId ? `aria-describedby="${escapeHtml(helperId)}"` : ''}
          ${attrs}
        />
      </div>
      ${hasError ? `<p id="${escapeHtml(helperId)}" class="field-error">${icon('alertCircle', 'icon icon-sm')}<span>${escapeHtml(error)}</span></p>` : helper ? `<p id="${escapeHtml(helperId)}" class="field-helper">${escapeHtml(helper)}</p>` : ''}
    </div>
  `;
}

export function renderSelect({
  id,
  label = '',
  options = [],
  value = '',
  helper = '',
  error = '',
  disabled = false,
  size = 'md',
  ariaLabel = '',
  attrs = '',
}) {
  const hasError = Boolean(error);
  const helperId = helper || error ? `${id}-hint` : '';
  const selectClasses = ['select', size === 'sm' ? 'select-sm' : ''].filter(Boolean).join(' ');

  return `
    <div class="field ${hasError ? 'has-error' : ''}">
      ${label ? `<label class="field-label" for="${escapeHtml(id)}">${escapeHtml(label)}</label>` : ''}
      <select id="${escapeHtml(id)}" class="${selectClasses}" ${ariaLabel ? `aria-label="${escapeHtml(ariaLabel)}"` : ''} ${disabled ? 'disabled' : ''} ${hasError ? 'aria-invalid="true"' : ''} ${helperId ? `aria-describedby="${escapeHtml(helperId)}"` : ''} ${attrs}>
        ${options
          .map(
            (opt) =>
              `<option value="${escapeHtml(opt.value)}" ${String(opt.value) === String(value) ? 'selected' : ''}>${escapeHtml(opt.label)}</option>`
          )
          .join('')}
      </select>
      ${hasError ? `<p id="${escapeHtml(helperId)}" class="field-error">${icon('alertCircle', 'icon icon-sm')}<span>${escapeHtml(error)}</span></p>` : helper ? `<p id="${escapeHtml(helperId)}" class="field-helper">${escapeHtml(helper)}</p>` : ''}
    </div>
  `;
}

export function renderTextarea({
  id,
  label = '',
  value = '',
  placeholder = '',
  helper = '',
  error = '',
  disabled = false,
  rows = 3,
  attrs = '',
}) {
  const hasError = Boolean(error);
  const helperId = helper || error ? `${id}-hint` : '';
  return `
    <div class="field ${hasError ? 'has-error' : ''}">
      ${label ? `<label class="field-label" for="${escapeHtml(id)}">${escapeHtml(label)}</label>` : ''}
      <textarea id="${escapeHtml(id)}" class="textarea" rows="${rows}" placeholder="${escapeHtml(placeholder)}" ${disabled ? 'disabled' : ''} ${hasError ? 'aria-invalid="true"' : ''} ${helperId ? `aria-describedby="${escapeHtml(helperId)}"` : ''} ${attrs}>${escapeHtml(value)}</textarea>
      ${hasError ? `<p id="${escapeHtml(helperId)}" class="field-error">${icon('alertCircle', 'icon icon-sm')}<span>${escapeHtml(error)}</span></p>` : helper ? `<p id="${escapeHtml(helperId)}" class="field-helper">${escapeHtml(helper)}</p>` : ''}
    </div>
  `;
}

/* 3. Table & Table Row */
export function renderTable({ headers = [], rowsHtml = '', caption = '', className = '' }) {
  return `
    <div class="table-wrap ${className}">
      <table class="data-table">
        ${caption ? `<caption class="sr-only">${escapeHtml(caption)}</caption>` : ''}
        <thead>
          <tr>
            ${headers
              .map((h) => {
                const label = typeof h === 'string' ? h : h.label;
                const align = typeof h === 'object' && h.align === 'right' ? 'table-cell-right' : '';
                return `<th scope="col" class="${align}">${escapeHtml(label)}</th>`;
              })
              .join('')}
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
    </div>
  `;
}

export function renderTableRow({ cells = [], state = '', compact = false, interactive = false, attrs = '' }) {
  const stateClass =
    state === 'selected'
      ? 'is-selected'
      : state === 'urgent'
        ? 'is-urgent'
        : state === 'muted'
          ? 'is-muted'
          : state === 'hover-demo'
            ? 'is-hover-demo'
            : '';

  const classes = ['table-row', compact ? 'table-row-compact' : '', interactive ? 'table-row-interactive' : '', stateClass]
    .filter(Boolean)
    .join(' ');

  return `
    <tr class="${classes}" ${attrs}>
      ${cells
        .map((cell) => {
          if (typeof cell === 'string') return `<td>${cell}</td>`;
          const cellClass = [cell.align === 'right' ? 'table-cell-right' : '', cell.nowrap ? 'table-cell-nowrap' : '', cell.className || '']
            .filter(Boolean)
            .join(' ');
          return `<td class="${cellClass}">${cell.html}</td>`;
        })
        .join('')}
    </tr>
  `;
}

/* 4. Status Tag & Domain Badge */
export function renderStatusTag({ label, tone = 'neutral', solid = false, dot = true, size = 'sm', className = '' }) {
  const classes = ['status-tag', `status-tag--${tone}`, solid ? 'status-tag--solid' : '', size === 'md' ? 'status-tag-md' : '', className]
    .filter(Boolean)
    .join(' ');

  return `<span class="${classes}">${dot ? '<span class="status-dot" aria-hidden="true"></span>' : ''}${escapeHtml(label)}</span>`;
}

export function renderDomainBadge(moduleKey, label = '') {
  const labels = {
    projects: 'Projects',
    clients: 'Clients',
    finance: 'Finance',
    hiring: 'Hiring',
    sales: 'Sales',
  };
  const text = label || labels[moduleKey] || moduleKey;
  return `<span class="domain-badge"><span class="domain-dot domain-dot--${escapeHtml(moduleKey)}" aria-hidden="true"></span><span>${escapeHtml(text)}</span></span>`;
}

/* 5. Card */
export function renderCard({
  title = '',
  subtitle = '',
  headerAction = '',
  bodyHtml = '',
  footerHtml = '',
  variant = 'default',
  tight = false,
  href = '',
  className = '',
  attrs = '',
}) {
  const variantClass =
    variant === 'sunken'
      ? 'card--sunken'
      : variant === 'interactive'
        ? 'card--interactive'
        : variant === 'highlighted'
          ? 'card--highlighted'
          : variant === 'urgent'
            ? 'card--urgent'
            : variant === 'warning'
              ? 'card--warning'
              : '';

  const tag = href ? 'a' : 'div';
  const hrefAttr = href ? `href="${escapeHtml(href)}"` : '';
  const classes = ['card', variantClass, className].filter(Boolean).join(' ');

  const header =
    title || headerAction
      ? `
    <div class="card-header">
      <div>
        ${title ? `<h3 class="card-title">${escapeHtml(title)}</h3>` : ''}
        ${subtitle ? `<p class="card-subtitle">${escapeHtml(subtitle)}</p>` : ''}
      </div>
      ${headerAction ? `<div>${headerAction}</div>` : ''}
    </div>`
      : '';

  const footer = footerHtml ? `<div class="card-footer">${footerHtml}</div>` : '';

  return `<${tag} class="${classes}" ${hrefAttr} ${attrs}>${header}<div class="card-body ${tight ? 'card-body-tight' : ''}">${bodyHtml}</div>${footer}</${tag}>`;
}

/* 6. Tabs */
export function renderTabs({
  id = '',
  tabs = [],
  activeId = '',
  variant = 'underline',
  ariaLabel = 'Section tabs',
  className = '',
}) {
  return `
    <div class="tabs tabs--${variant} ${className}" role="tablist" aria-label="${escapeHtml(ariaLabel)}" ${id ? `id="${escapeHtml(id)}"` : ''}>
      ${tabs
        .map((tab) => {
          const isActive = tab.id === activeId;
          const countHtml = typeof tab.count === 'number' ? `<span class="tab-count">${tab.count}</span>` : '';
          const iconHtml = tab.icon ? icon(tab.icon, 'icon icon-sm') : '';
          return `
            <button
              type="button"
              class="tab ${isActive ? 'is-active' : ''}"
              role="tab"
              data-tab-id="${escapeHtml(tab.id)}"
              aria-selected="${isActive ? 'true' : 'false'}"
              tabindex="${isActive ? '0' : '-1'}"
              ${tab.disabled ? 'disabled aria-disabled="true"' : ''}
            >
              ${iconHtml}
              <span>${escapeHtml(tab.label)}</span>
              ${countHtml}
            </button>
          `;
        })
        .join('')}
    </div>
  `;
}

/* Binds click + Left/Right/Home/End keyboard navigation to a tablist */
export function bindTabs(container, onChange) {
  if (!container) return;
  const getEnabledTabs = () => Array.from(container.querySelectorAll('[role="tab"]:not([disabled])'));

  const selectTab = (tabEl, focusIt = false) => {
    const tabId = tabEl.getAttribute('data-tab-id');
    container.querySelectorAll('[role="tab"]').forEach((el) => {
      const active = el === tabEl;
      el.setAttribute('aria-selected', active ? 'true' : 'false');
      el.setAttribute('tabindex', active ? '0' : '-1');
      el.classList.toggle('is-active', active);
    });
    if (focusIt) tabEl.focus();
    if (typeof onChange === 'function') onChange(tabId);
  };

  container.addEventListener('click', (e) => {
    const tabEl = e.target.closest('[role="tab"]');
    if (!tabEl || tabEl.disabled) return;
    selectTab(tabEl, false);
  });

  container.addEventListener('keydown', (e) => {
    const current = e.target.closest('[role="tab"]');
    if (!current) return;
    const enabled = getEnabledTabs();
    const index = enabled.indexOf(current);
    if (index === -1) return;

    let nextIndex = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % enabled.length;
    if (e.key === 'ArrowLeft') nextIndex = (index - 1 + enabled.length) % enabled.length;
    if (e.key === 'Home') nextIndex = 0;
    if (e.key === 'End') nextIndex = enabled.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      selectTab(enabled[nextIndex], true);
    }
  });
}

/* 7. Empty State */
export function renderEmptyState({
  iconName = 'inbox',
  title,
  description = '',
  variant = 'default',
  actionsHtml = '',
}) {
  const variantClass = variant === 'compact' ? 'empty-state--compact' : variant === 'locked' ? 'empty-state--locked' : '';
  return `
    <div class="empty-state ${variantClass}" role="status">
      <div class="empty-state-icon">${icon(iconName, 'icon icon-lg')}</div>
      <h3 class="empty-state-title">${escapeHtml(title)}</h3>
      ${description ? `<p class="empty-state-desc">${escapeHtml(description)}</p>` : ''}
      ${actionsHtml ? `<div class="empty-state-actions">${actionsHtml}</div>` : ''}
    </div>
  `;
}

/* 8. Alert */
export function renderAlert({
  title,
  description = '',
  tone = 'info',
  compact = false,
  dismissible = false,
  actionLabel = '',
  actionHref = '',
  id = '',
  className = '',
}) {
  const iconMap = {
    info: 'info',
    success: 'checkCircle',
    warning: 'alertTriangle',
    urgent: 'alertCircle',
  };
  const roleAttr = tone === 'urgent' || tone === 'warning' ? 'alert' : 'status';

  return `
    <div class="alert alert--${tone} ${compact ? 'alert--compact' : ''} ${className}" role="${roleAttr}" ${id ? `id="${escapeHtml(id)}"` : ''}>
      <span class="alert-icon">${icon(iconMap[tone] || 'info', compact ? 'icon icon-sm' : 'icon')}</span>
      <div class="alert-content">
        <p class="alert-title">${escapeHtml(title)}</p>
        ${description ? `<p class="alert-desc">${escapeHtml(description)}</p>` : ''}
      </div>
      ${actionLabel && actionHref ? `<a href="${escapeHtml(actionHref)}" class="alert-action">${escapeHtml(actionLabel)}</a>` : ''}
      ${dismissible ? `<button type="button" class="alert-dismiss" data-dismiss-alert aria-label="Dismiss notification">${icon('x', 'icon icon-sm')}</button>` : ''}
    </div>
  `;
}
