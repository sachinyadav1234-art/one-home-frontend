/* ==========================================================================
   One Home — Shared Relational Sample Data
   All five tools (Projects, Clients, Finance, Hiring, Sales) connect through
   the same client records via `clientId`.
   ========================================================================== */

export const TODAY_LABEL = 'Saturday, Dec 19';
export const CURRENT_TIME_LABEL = '10:20 AM';

export const CLIENTS = [
  {
    id: 'northwind',
    name: 'Northwind Labs',
    sector: 'Climate-tech SaaS',
    stage: 'Active',
    stageTone: 'success',
    accountLead: 'Hannah Park',
    primaryContact: {
      name: 'Maya Patel',
      role: 'VP of Product',
      email: 'maya@northwindlabs.io',
      timezone: 'EST (UTC-5)',
    },
    annualValue: 168000,
    nextCall: {
      isSoon: true,
      countdown: 'Call in 10 min',
      time: '10:30 AM – 11:00 AM',
      title: 'Weekly Sync & Q2 Scope Review',
      channel: 'Google Meet',
    },
    summary: 'Flagship platform redesign + analytics expansion. High trust, tight Q1 launch window.',
  },
  {
    id: 'kestrel',
    name: 'Kestrel Health',
    sector: 'Digital health network',
    stage: 'Active',
    stageTone: 'success',
    accountLead: 'Devon Brooks',
    primaryContact: {
      name: 'Dr. Jordan Reyes',
      role: 'Chief Clinical Officer',
      email: 'j.reyes@kestrelhealth.org',
      timezone: 'CST (UTC-6)',
    },
    annualValue: 112000,
    nextCall: {
      isSoon: false,
      countdown: 'Today, 2:00 PM',
      time: '2:00 PM – 2:45 PM',
      title: 'Patient Portal Milestone Check-in',
      channel: 'Zoom',
    },
    summary: 'Rebuilding clinic intake flows across 14 regional sites with strict accessibility needs.',
  },
  {
    id: 'alder-pine',
    name: 'Alder & Pine Roasters',
    sector: 'Specialty coffee DTC',
    stage: 'Wrapping up',
    stageTone: 'info',
    accountLead: 'Devon Brooks',
    primaryContact: {
      name: 'Tessa Morgan',
      role: 'Co-founder',
      email: 'tessa@alderandpine.co',
      timezone: 'PST (UTC-8)',
    },
    annualValue: 54000,
    nextCall: {
      isSoon: false,
      countdown: 'Mon, 11:00 AM',
      time: '11:00 AM – 11:30 AM',
      title: 'Subscription Launch Retrospective',
      channel: 'Google Meet',
    },
    summary: 'Packaging + storefront refresh wrapping up ahead of Q1 subscription expansion.',
  },
  {
    id: 'bramwell',
    name: 'Bramwell Civic',
    sector: 'Municipal transit',
    stage: 'Discovery',
    stageTone: 'warning',
    accountLead: 'Hannah Park',
    primaryContact: {
      name: 'Arthur Delgado',
      role: 'Director of Rider Experience',
      email: 'adelgado@bramwellcivic.gov',
      timezone: 'EST (UTC-5)',
    },
    annualValue: 86000,
    nextCall: {
      isSoon: false,
      countdown: 'Tue, 9:30 AM',
      time: '9:30 AM – 10:15 AM',
      title: 'Wayfinding Research Readout',
      channel: 'Microsoft Teams',
    },
    summary: 'Multi-phase public transit signage and mobile trip-planner discovery sprint.',
  },
  {
    id: 'solstice',
    name: 'Solstice Energy',
    sector: 'Community solar',
    stage: 'Onboarding',
    stageTone: 'neutral',
    accountLead: 'Nadia Okafor',
    primaryContact: {
      name: 'Priya Nair',
      role: 'Head of Growth',
      email: 'priya@solstice-energy.com',
      timezone: 'MST (UTC-7)',
    },
    annualValue: 0,
    nextCall: null,
    summary: 'Newly introduced prospect. Kickoff contract drafted; no invoices, roles, or messages logged yet.',
  },
];

/* 1. Projects */
export const PROJECTS = [
  {
    id: 'prj-nw-onboard',
    clientId: 'northwind',
    title: 'Send trimmed onboarding prototype',
    projectName: 'Core Platform Redesign',
    status: 'Due today',
    tone: 'urgent',
    waitingOn: 'us',
    urgency: 1,
    owner: 'Devon Brooks',
    dueLabel: 'Before 10:30 AM call',
    note: 'Remove the optional team-invite step Maya flagged and share the clickable Figma link.',
  },
  {
    id: 'prj-nw-assets',
    clientId: 'northwind',
    title: 'Final brand icons & carbon chart palette',
    projectName: 'Emissions Dashboard v2',
    status: 'Blocked',
    tone: 'blocked',
    waitingOn: 'client',
    urgency: 2,
    owner: 'Maya Patel (client)',
    dueLabel: 'Waiting 4 days',
    note: 'Design QA is paused until Northwind confirms approved chart colours for dark mode.',
  },
  {
    id: 'prj-nw-copy',
    clientId: 'northwind',
    title: 'Review release notes copy for v2.4',
    projectName: 'Core Platform Redesign',
    status: 'In review',
    tone: 'info',
    waitingOn: 'none',
    urgency: 4,
    owner: 'Devon Brooks',
    dueLabel: 'Due Dec 23',
    note: 'Draft uploaded; editorial polish scheduled for Monday afternoon.',
  },
  {
    id: 'prj-kh-intake',
    clientId: 'kestrel',
    title: 'Fix screen-reader focus trap on intake step 3',
    projectName: 'Patient Intake Portal',
    status: 'Overdue',
    tone: 'urgent',
    waitingOn: 'us',
    urgency: 1,
    owner: 'Marcus Hale',
    dueLabel: '1 day overdue',
    note: 'Flagged during clinical accessibility walkthrough; patch ready for code review.',
  },
  {
    id: 'prj-ap-photos',
    clientId: 'alder-pine',
    title: 'Approve winter roast hero photography',
    projectName: 'Storefront Refresh',
    status: 'Waiting on client',
    tone: 'warning',
    waitingOn: 'client',
    urgency: 3,
    owner: 'Tessa Morgan (client)',
    dueLabel: 'Due Dec 21',
    note: 'Three final retouched sets shared in gallery; awaiting pick for homepage banner.',
  },
  {
    id: 'prj-bc-interviews',
    clientId: 'bramwell',
    title: 'Confirm 8 rider interview participants',
    projectName: 'Wayfinding Discovery',
    status: 'Waiting on client',
    tone: 'warning',
    waitingOn: 'client',
    urgency: 2,
    owner: 'Arthur Delgado (client)',
    dueLabel: 'Due today',
    note: 'Transit office is matching morning-commuter schedules for next week.',
  },
  {
    id: 'prj-bc-synthesis',
    clientId: 'bramwell',
    title: 'Upload station audit photo deck',
    projectName: 'Wayfinding Discovery',
    status: 'In progress',
    tone: 'info',
    waitingOn: 'us',
    urgency: 3,
    owner: 'Hannah Park',
    dueLabel: 'Due Dec 22',
    note: '18 of 24 signage photos tagged by readability issue.',
  },
  {
    id: 'prj-se-kickoff',
    clientId: 'solstice',
    title: 'Draft discovery kickoff checklist',
    projectName: 'Brand & Web Onboarding',
    status: 'Planned',
    tone: 'neutral',
    waitingOn: 'us',
    urgency: 4,
    owner: 'Nadia Okafor',
    dueLabel: 'Due Jan 4',
    note: 'Internal prep only until the signed statement of work lands.',
  },
];

/* 2. Finance (Invoices & Retainers) */
export const INVOICES = [
  {
    id: 'INV-2041',
    clientId: 'northwind',
    title: 'Q4 Platform Redesign — Milestone 2',
    amount: 14500,
    status: 'Overdue',
    tone: 'urgent',
    waitingOn: 'client',
    urgency: 1,
    owner: 'Northwind AP',
    dueLabel: '12 days overdue',
    note: 'Sent Dec 1 to ap@northwindlabs.io. Worth confirming PO number on today’s call.',
  },
  {
    id: 'INV-2048',
    clientId: 'northwind',
    title: 'December Analytics Sprint (Draft)',
    amount: 9200,
    status: 'Draft',
    tone: 'warning',
    waitingOn: 'us',
    urgency: 2,
    owner: 'Samir Rao',
    dueLabel: 'Send today',
    note: 'Waiting for Hannah to confirm whether 6 extra workshop hours are billed or credited.',
  },
  {
    id: 'INV-2034',
    clientId: 'northwind',
    title: 'Q4 Platform Redesign — Milestone 1',
    amount: 14500,
    status: 'Paid',
    tone: 'success',
    waitingOn: 'none',
    urgency: 4,
    owner: 'Northwind AP',
    dueLabel: 'Paid Nov 14',
    note: 'Cleared via ACH transfer.',
  },
  {
    id: 'INV-2045',
    clientId: 'kestrel',
    title: 'Patient Portal Accessibility Audit',
    amount: 11800,
    status: 'Sent',
    tone: 'info',
    waitingOn: 'client',
    urgency: 3,
    owner: 'Kestrel Finance',
    dueLabel: 'Due in 5 days',
    note: 'Viewed twice by finance coordinator.',
  },
  {
    id: 'INV-2043',
    clientId: 'alder-pine',
    title: 'Phase 2 Subscription Deposit',
    amount: 9600,
    status: 'Paid',
    tone: 'success',
    waitingOn: 'none',
    urgency: 4,
    owner: 'Tessa Morgan',
    dueLabel: 'Paid Dec 18',
    note: 'Cleared via ACH; kickoff unblocked.',
  },
  {
    id: 'INV-2046',
    clientId: 'bramwell',
    title: 'Wayfinding Discovery Retainer',
    amount: 16000,
    status: 'Due soon',
    tone: 'warning',
    waitingOn: 'client',
    urgency: 2,
    owner: 'Bramwell Accounts',
    dueLabel: 'Due Dec 20',
    note: 'PO approved internally; awaiting municipal check batch release.',
  },
];

/* 3. Hiring (Roles tied directly to client work) */
export const HIRING_ROLES = [
  {
    id: 'hire-nw-designer',
    clientId: 'northwind',
    title: 'Senior Data Designer',
    candidates: 2,
    stage: 'Final interview',
    status: 'Needs scheduling',
    tone: 'warning',
    waitingOn: 'us',
    urgency: 2,
    owner: 'Claire Lind',
    dueLabel: 'Due today',
    note: 'Send calendar options to top finalist (Elena Cho) before the Northwind holiday freeze.',
  },
  {
    id: 'hire-nw-fe',
    clientId: 'northwind',
    title: 'React Frontend Contractor',
    candidates: 1,
    stage: 'Scope approval',
    status: 'Waiting on client',
    tone: 'warning',
    waitingOn: 'client',
    urgency: 2,
    owner: 'Maya Patel (client)',
    dueLabel: 'Waiting 3 days',
    note: 'Shortlisted contractor quoted $125/hr (30 hrs/wk). Needs Maya’s budget thumbs-up.',
  },
  {
    id: 'hire-kh-qa',
    clientId: 'kestrel',
    title: 'Accessibility QA Specialist',
    candidates: 4,
    stage: 'Portfolio screen',
    status: 'Reviewing',
    tone: 'info',
    waitingOn: 'us',
    urgency: 3,
    owner: 'Claire Lind',
    dueLabel: 'Due Dec 22',
    note: 'Two candidates have direct HIPAA and WCAG 2.2 healthcare experience.',
  },
  {
    id: 'hire-ap-photo',
    clientId: 'alder-pine',
    title: 'Freelance Product Photographer',
    candidates: 3,
    stage: 'Shortlisted',
    status: 'On hold',
    tone: 'neutral',
    waitingOn: 'none',
    urgency: 4,
    owner: 'Devon Brooks',
    dueLabel: 'Q1 shoot',
    note: 'Holding until winter hero pick is finalized.',
  },
  {
    id: 'hire-bc-uxr',
    clientId: 'bramwell',
    title: 'Bilingual UX Researcher',
    candidates: 2,
    stage: 'Offer drafted',
    status: 'Pending sign-off',
    tone: 'urgent',
    waitingOn: 'us',
    urgency: 1,
    owner: 'Hannah Park',
    dueLabel: 'Expires today',
    note: 'Candidate holds a competing offer; countersign 6-week contract by 4 PM.',
  },
];

/* 4. Sales (Deals, renewals, expansions tied to clients) */
export const DEALS = [
  {
    id: 'deal-nw-analytics',
    clientId: 'northwind',
    title: 'Q2 Analytics Module Expansion',
    value: 42000,
    stage: 'Legal review',
    status: 'Waiting on client',
    tone: 'warning',
    waitingOn: 'client',
    urgency: 2,
    owner: 'Nadia Okafor',
    dueLabel: 'Target close Dec 29',
    note: 'Redlined MSA sent Dec 15. Confirm on today’s call whether legal has open comments.',
  },
  {
    id: 'deal-nw-security',
    clientId: 'northwind',
    title: 'SOC 2 Design System Addendum',
    value: 8500,
    stage: 'Proposal prep',
    status: 'Draft due',
    tone: 'info',
    waitingOn: 'us',
    urgency: 3,
    owner: 'Hannah Park',
    dueLabel: 'Due Dec 23',
    note: 'Send one-page security & audit-log overview after the call.',
  },
  {
    id: 'deal-kh-renewal',
    clientId: 'kestrel',
    title: '2027 Annual Support Retainer',
    value: 96000,
    stage: 'Negotiation',
    status: 'Decision due',
    tone: 'warning',
    waitingOn: 'client',
    urgency: 2,
    owner: 'Nadia Okafor',
    dueLabel: 'Renewal Dec 31',
    note: 'Multi-year 8% discount option sent for CFO review.',
  },
  {
    id: 'deal-ap-sub',
    clientId: 'alder-pine',
    title: 'Coffee Club Mobile Companion',
    value: 28000,
    stage: 'Qualification',
    status: 'Follow up',
    tone: 'info',
    waitingOn: 'us',
    urgency: 3,
    owner: 'Nadia Okafor',
    dueLabel: 'Due Dec 24',
    note: 'Send rough timeline after Monday’s retrospective.',
  },
  {
    id: 'deal-bc-phase2',
    clientId: 'bramwell',
    title: 'Phase 2 Rider App Implementation',
    value: 140000,
    stage: 'Proposal',
    status: 'Waiting on RFP',
    tone: 'neutral',
    waitingOn: 'client',
    urgency: 3,
    owner: 'Nadia Okafor',
    dueLabel: 'Q1 award',
    note: 'Linked directly to the wayfinding discovery readout.',
  },
  {
    id: 'deal-se-sow',
    clientId: 'solstice',
    title: 'Brand & Web Kickoff Package',
    value: 34000,
    stage: 'Signature',
    status: 'Sent',
    tone: 'info',
    waitingOn: 'client',
    urgency: 3,
    owner: 'Nadia Okafor',
    dueLabel: 'Target close Jan 6',
    note: 'First engagement; will unlock Finance and Hiring setup upon signature.',
  },
];

/* 5. Client Messages (powers "Last thing the client said" without scrolling!) */
export const MESSAGES = [
  {
    id: 'msg-nw-1',
    clientId: 'northwind',
    from: 'client',
    sender: 'Maya Patel',
    senderRole: 'VP of Product',
    channel: 'Slack · #northwind-studio',
    timestamp: '9:52 AM · 28m ago',
    recencyOrder: 1,
    body: 'Before we jump on at 10:30, can we trim the onboarding flow by one step and agree on whether the React contractor starts Monday? I also bumped finance on INV-2041.',
    contextTag: 'Call agenda · Payment update',
  },
  {
    id: 'msg-nw-2',
    clientId: 'northwind',
    from: 'us',
    sender: 'Hannah Park',
    senderRole: 'Ops Lead',
    channel: 'Slack · #northwind-studio',
    timestamp: 'Yesterday, 4:15 PM',
    recencyOrder: 2,
    body: 'Sharing the updated Q2 MSA redlines by email as well. Let us know if legal needs any clarifications before we lock the sprint dates.',
    contextTag: 'MSA follow-up',
  },
  {
    id: 'msg-nw-3',
    clientId: 'northwind',
    from: 'client',
    sender: 'Maya Patel',
    senderRole: 'VP of Product',
    channel: 'Email',
    timestamp: 'Dec 16, 11:08 AM',
    recencyOrder: 3,
    body: 'Love the dark-mode direction for Emissions Dashboard v2 — I will get brand approval on the chart palette back to you this week.',
    contextTag: 'Design feedback',
  },
  {
    id: 'msg-kh-1',
    clientId: 'kestrel',
    from: 'client',
    sender: 'Dr. Jordan Reyes',
    senderRole: 'Chief Clinical Officer',
    channel: 'Email',
    timestamp: 'Today, 8:40 AM',
    recencyOrder: 1,
    body: 'Thanks for catching the keyboard focus issue on intake step 3. Can we verify it live with our nursing lead during today’s 2 PM check-in?',
    contextTag: 'Accessibility review',
  },
  {
    id: 'msg-ap-1',
    clientId: 'alder-pine',
    from: 'client',
    sender: 'Tessa Morgan',
    senderRole: 'Co-founder',
    channel: 'Slack · #alder-pine',
    timestamp: 'Yesterday, 2:05 PM',
    recencyOrder: 1,
    body: 'Deposit went through! Still deciding between photo set B and C for the winter hero — I will drop our pick before Monday.',
    contextTag: 'Payment & creative pick',
  },
  {
    id: 'msg-bc-1',
    clientId: 'bramwell',
    from: 'client',
    sender: 'Arthur Delgado',
    senderRole: 'Director of Rider Experience',
    channel: 'Email',
    timestamp: 'Dec 18, 5:22 PM',
    recencyOrder: 1,
    body: 'Six of the eight rider interviews are confirmed. Waiting on two more morning commuters and finance says the retainer check releases Friday.',
    contextTag: 'Research logistics',
  },
];

/* ==========================================================================
   Shared Selectors & Formatters (single source of truth for all screens)
   ========================================================================== */

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

export function getClientById(clientId) {
  return CLIENTS.find((c) => c.id === clientId) || null;
}

export function getLastClientMessage(clientId) {
  const clientMsgs = MESSAGES.filter((m) => m.clientId === clientId && m.from === 'client').sort(
    (a, b) => a.recencyOrder - b.recencyOrder
  );
  return clientMsgs[0] || null;
}

export function getClientBundle(clientId) {
  const client = getClientById(clientId);
  if (!client) return null;
  return {
    client,
    projects: PROJECTS.filter((p) => p.clientId === clientId),
    invoices: INVOICES.filter((i) => i.clientId === clientId),
    hiringRoles: HIRING_ROLES.filter((h) => h.clientId === clientId),
    deals: DEALS.filter((d) => d.clientId === clientId),
    messages: MESSAGES.filter((m) => m.clientId === clientId).sort((a, b) => a.recencyOrder - b.recencyOrder),
    lastClientMessage: getLastClientMessage(clientId),
  };
}

/* Pulls normalized attention items from ALL five tools, filtered by active role */
export function getAttentionItems(allowedModules = ['projects', 'clients', 'finance', 'hiring', 'sales']) {
  const allow = new Set(allowedModules);
  const items = [];

  if (allow.has('clients')) {
    CLIENTS.filter((c) => c.nextCall && c.nextCall.isSoon).forEach((c) => {
      items.push({
        id: `call-${c.id}`,
        module: 'clients',
        clientId: c.id,
        clientName: c.name,
        title: `${c.nextCall.countdown}: ${c.nextCall.title}`,
        description: `${c.primaryContact.name} · ${c.nextCall.time} on ${c.nextCall.channel}`,
        status: 'Call soon',
        tone: 'info',
        solid: true,
        urgency: 1,
        waitingOn: 'us',
        dueLabel: c.nextCall.countdown,
        owner: c.accountLead,
        actionLabel: 'Open brief',
        actionHref: `#/clients/${c.id}`,
      });
    });

    MESSAGES.filter((m) => m.from === 'client' && m.recencyOrder === 1).forEach((m) => {
      const client = getClientById(m.clientId);
      if (!client || (client.nextCall && client.nextCall.isSoon)) return;
      items.push({
        id: `msg-att-${m.id}`,
        module: 'clients',
        clientId: m.clientId,
        clientName: client.name,
        title: `Reply to ${m.sender} (${m.contextTag})`,
        description: m.body.length > 96 ? `${m.body.slice(0, 96)}…` : m.body,
        status: 'New message',
        tone: 'info',
        urgency: 2,
        waitingOn: 'us',
        dueLabel: m.timestamp,
        owner: client.accountLead,
        actionLabel: 'Open brief',
        actionHref: `#/clients/${m.clientId}`,
      });
    });
  }

  if (allow.has('projects')) {
    PROJECTS.filter((p) => p.waitingOn !== 'none').forEach((p) => {
      const client = getClientById(p.clientId);
      items.push({
        id: p.id,
        module: 'projects',
        clientId: p.clientId,
        clientName: client?.name || p.clientId,
        title: p.title,
        description: `${p.projectName} · ${p.note}`,
        status: p.status,
        tone: p.tone,
        urgency: p.urgency,
        waitingOn: p.waitingOn,
        dueLabel: p.dueLabel,
        owner: p.owner,
        actionLabel: 'Projects',
        actionHref: '#/projects',
      });
    });
  }

  if (allow.has('finance')) {
    INVOICES.filter((i) => i.waitingOn !== 'none').forEach((i) => {
      const client = getClientById(i.clientId);
      items.push({
        id: i.id,
        module: 'finance',
        clientId: i.clientId,
        clientName: client?.name || i.clientId,
        title: `${i.id}: ${i.title} (${formatCurrency(i.amount)})`,
        description: i.note,
        status: i.status,
        tone: i.tone,
        urgency: i.urgency,
        waitingOn: i.waitingOn,
        dueLabel: i.dueLabel,
        owner: i.owner,
        actionLabel: 'Finance',
        actionHref: '#/finance',
      });
    });
  }

  if (allow.has('hiring')) {
    HIRING_ROLES.filter((h) => h.waitingOn !== 'none').forEach((h) => {
      const client = getClientById(h.clientId);
      items.push({
        id: h.id,
        module: 'hiring',
        clientId: h.clientId,
        clientName: client?.name || h.clientId,
        title: `${h.title} — ${h.stage}`,
        description: h.note,
        status: h.status,
        tone: h.tone,
        urgency: h.urgency,
        waitingOn: h.waitingOn,
        dueLabel: h.dueLabel,
        owner: h.owner,
        actionLabel: 'Hiring',
        actionHref: '#/hiring',
      });
    });
  }

  if (allow.has('sales')) {
    DEALS.filter((d) => d.waitingOn !== 'none').forEach((d) => {
      const client = getClientById(d.clientId);
      items.push({
        id: d.id,
        module: 'sales',
        clientId: d.clientId,
        clientName: client?.name || d.clientId,
        title: `${d.title} (${formatCurrency(d.value)})`,
        description: `${d.stage} · ${d.note}`,
        status: d.status,
        tone: d.tone,
        urgency: d.urgency,
        waitingOn: d.waitingOn,
        dueLabel: d.dueLabel,
        owner: d.owner,
        actionLabel: 'Sales',
        actionHref: '#/sales',
      });
    });
  }

  return items.sort((a, b) => a.urgency - b.urgency || (a.solid ? -1 : 0) - (b.solid ? -1 : 0));
}

/* Splits a single client's active items into two unmistakable buckets for Pre-call Brief */
export function getSplitWaitItems(clientId, allowedModules) {
  const all = getAttentionItems(allowedModules).filter(
    (item) => item.clientId === clientId && !item.id.startsWith('call-') && !item.id.startsWith('msg-att-')
  );
  return {
    waitingOnClient: all.filter((item) => item.waitingOn === 'client'),
    waitingOnUs: all.filter((item) => item.waitingOn === 'us'),
  };
}

export function getUrgentCountsByModule(allowedModules) {
  const items = getAttentionItems(allowedModules);
  const counts = { projects: 0, clients: 0, finance: 0, hiring: 0, sales: 0 };
  items.forEach((item) => {
    if (item.urgency <= 2 && counts[item.module] !== undefined) {
      counts[item.module] += 1;
    }
  });
  return counts;
}
