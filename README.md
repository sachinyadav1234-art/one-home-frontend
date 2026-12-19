# One Home

**One Home** brings five internal tools—**Projects**, **Clients**, **Finance**, **Hiring**, and **Sales**—into a single calm, client-centered static web app. It runs on plain HTML, CSS custom properties, and ES modules with zero build step and zero external dependencies, so it deploys anywhere as a static site.

---

## Live Pages & Routes

| Path / Hash | Screen |
| --- | --- |
| `design-system.html` | Standalone design system (light/dark palette, type & spacing scales, all 8 core components in every variant and state) |
| `index.html#/home` | **Home** — "What needs my attention today", sorted by urgency across all enabled tools |
| `index.html#/clients/northwind` | **Before the client call** — 10-minute pre-call brief (shows last thing the client said without scrolling + Waiting on client vs Waiting on us) |
| `index.html#/clients/solstice` | Sparse onboarding client demonstrating honest empty states across missing Finance, Hiring, and Message data |
| `index.html#/clients` | Client directory with per-client pending counts |
| `index.html#/projects` | Deliverables, blockers, and ownership table |
| `index.html#/finance` | Invoices, drafts, and overdue balances table |
| `index.html#/hiring` | Open roles and contractors linked to client accounts |
| `index.html#/sales` | Expansions, renewals, and proposals pipeline table |

---

## Project Structure

```text
one-home/
├── index.html                 # Main app shell (sidebar, topbar, bottom bar, menu sheet)
├── design-system.html         # Standalone living design system page
├── styles/
│   ├── tokens.css             # All colour, type, spacing, radius, shadow & dark-theme tokens
│   ├── components.css         # The 8 core components (button, input, table row, status tag, card, tabs, empty state, alert)
│   ├── layout.css             # Responsive shell, Home feed, Pre-call Brief & mobile sheet
│   └── design-system.css      # Layout styles for design-system.html only
├── js/
│   ├── theme.js               # Light / dark theme switcher persisted in localStorage
│   ├── icons.js               # Crisp inline SVG icons (zero icon-font dependency)
│   ├── components.js          # Reusable HTML renderers for the 8 core components + keyboard tab binder
│   ├── roles.js               # Role definitions, persistence, and locked/hidden nav modes
│   ├── router.js              # Hash router (works cleanly on static hosts with no rewrite rules)
│   ├── data.js                # Shared client-centric sample data & cross-tool selectors
│   ├── app.js                 # Navigation shell, breadcrumbs, role guards & route controller
│   ├── design-system-page.js  # Renders swatches, scales, and live component states
│   └── views/
│       ├── home.js            # "What needs attention today" view
│       ├── clientCall.js      # "Before the client call" pre-call brief view
│       └── tools.js           # Clients directory + Projects, Finance, Hiring & Sales tables
├── server.mjs                 # Zero-dependency local dev server for `npm run dev`
├── package.json               # Defines `npm run dev` / `npm start` (no node_modules needed)
└── README.md
```

---

## Design Decisions

1. **Zero-build static architecture**
   Plain HTML5, CSS custom properties, and native ES modules keep the repo tiny, transparent, fast to run locally, and instantly deployable to Netlify, Vercel, or GitHub Pages without `node_modules` or bundler config. Hash routing (`#/clients/northwind`) ensures direct links never 404 on static hosting.

2. **Strict design system discipline**
   Every UI primitive lives in `styles/tokens.css`, `styles/components.css`, and `js/components.js`. All later screens consume only those tokens and 8 core components: **Button, Input, Table row, Status tag, Card, Tabs, Empty state, and Alert**.

3. **Calm, high-contrast visual hierarchy (Light & Dark)**
   Warm alabaster neutrals (`#F7F6F3` canvas, `#FFFFFF` surface) paired with a spruce accent (`#1F6B5C`) avoid noisy SaaS gradients. Dark mode uses deep slate surfaces (`#101214` / `#171A1E`) with luminous spruce (`#4AB69F`). All core text/background pairs, semantic status tags, and solid buttons were checked programmatically and exceed WCAG AA contrast (≥ 4.5:1; most exceed AAA ≥ 7:1). A subtle fix caught during audit adjusted dark-mode `.btn-danger` text from `#FFFFFF` (3.53:1) to `#0E1012` (5.41:1).

4. **Progressive disclosure for roles**
   A built-in **Role Switcher** lets you view the workspace as:
   - **Ops Lead** (all 5 tools)
   - **Content Editor** (Projects & Clients only)
   - **Account Exec** (Clients & Sales only)
   - **Finance Partner** (Finance & Clients only)
   - **Hiring Lead** (Hiring & Projects only)

   A compact toggle lets you compare **Show locked** (dimmed nav links with lock icons + empty-state explanation if visited directly) vs **Hide completely** (removes restricted links cleanly). Home and the Pre-call Brief also filter out restricted items and display a quiet count notice.

5. **Call-readiness above the fold**
   On **Before the client call** (`#/clients/northwind`), the compact header, call countdown pill, **"Last thing the client said"** quote card, and the two strictly separated **Waiting on client** vs **Waiting on us** groups sit immediately at the top with no unnecessary banners—readable at a glance on both laptop and phone. Detailed 360° records live cleanly below inside keyboard-accessible tabs (`Left` / `Right` / `Home` / `End`).

6. **Honest empty states everywhere**
   Empty states cover missing data (e.g., **Solstice Energy** has no invoices, hiring roles, or messages yet), zero search/filter results, caught-up waiting queues, and role-locked modules.

---

## How the Five Parts Fit Together

Every record across all five tools links through a single foreign key: `clientId`.

```text
                    ┌──────────────────┐
                    │     CLIENTS      │  (id: northwind, kestrel, alder-pine, bramwell, solstice)
                    │  contacts, call  │
                    │  & messages      │
                    └────────┬─────────┘
                             │ clientId
        ┌────────────┬───────┴────────┬────────────┐
        ▼            ▼                ▼            ▼
  ┌──────────┐ ┌──────────┐     ┌──────────┐ ┌──────────┐
  │ PROJECTS │ │ FINANCE  │     │  HIRING  │ │  SALES   │
  │ tasks &  │ │ invoices │     │ roles &  │ │ deals &  │
  │ blockers │ │ & drafts │     │ offers   │ │ renewals │
  └────┬─────┘ └────┬─────┘     └────┬─────┘ └────┬─────┘
       └────────────┴───────┬────────┴────────────┘
                            ▼
              ┌────────────────────────────┐
              │  Shared Selectors (data.js) │
              │  • getAttentionItems()      │ ──► Home (sorted by urgency)
              │  • getSplitWaitItems()      │ ──► Pre-call Brief (client vs us)
              │  • getClientBundle()        │ ──► 360° client detail tabs
              │  • getUrgentCountsByModule()│ ──► Sidebar nav badges
              └────────────────────────────┘
```

Every item also carries normalized workflow fields (`waitingOn`: `'client' | 'us' | 'none'`, `urgency`: `1–4`, `status`, `tone`, `owner`, `dueLabel`). That allows Home and the Pre-call Brief to stay completely consistent without duplicating state.

---

## Run Locally

Because the app uses native ES modules (`<script type="module">`), serve the folder over HTTP rather than opening `file://` directly:

```bash
# Option 1: npm (zero dependencies — no npm install needed)
npm run dev

# Option 2: Python 3
python -m http.server 8000

# Option 3: npx serve
npx serve .
```

Then open:
- App: `http://localhost:8000`
- Design system: `http://localhost:8000/design-system.html`

---

## Deploy as a Static Site

No build command or environment variables are required. Publish the repository root (`.`).

- **GitHub Pages**
  1. Push the repo to GitHub.
  2. Go to **Settings → Pages**.
  3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.

- **Netlify**
  - *Quickest:* drag and drop the `one-home` folder into [app.netlify.com/drop](https://app.netlify.com/drop).
  - *Git:* **Add new site → Import an existing project**, leave **Build command** blank, set **Publish directory** to `.`, and deploy.

- **Vercel**
  1. Import the repo in Vercel (or run `npx vercel` from the folder).
  2. Choose framework preset **Other**, leave **Build Command** empty, and set **Output Directory** to `.`.

---

## How I Used AI Tools

This project was built iteratively with **Antigravity** (an AI coding assistant) across six structured steps with separate git commits: defining the design token system and standalone component showcase first, wiring responsive navigation and role-based access control, authoring connected client-centric sample data, building the Home and Pre-call Brief screens strictly from those shared components, and running automated checks for JavaScript syntax, relative asset/import resolution, and WCAG AA contrast ratios in both light and dark themes. During the audit, the contrast script caught a dark-mode danger button contrast failure (3.53:1) and a responsive layout override on tablet/phone rows—both were fixed before finalizing.
