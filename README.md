# Security Program Hub (SecurityIQ)

A demo "source of truth" for a multi-org Security program, built to show how a Technical Program Manager structures planning, execution, risk and reporting so leadership gets answers before they ask.

**All data is sample data for a hypothetical company (Northwind Cloud).**

## What's inside

| Page | What it answers |
|---|---|
| Portfolio Overview | Where does the program stand, what needs leadership this week, what value has shipped? |
| Integrated Planning | Strategy, themes, roadmap traceability, OKRs, partner engagement, reporting cadence |
| Roadmap | Gantt view with milestones, slips, dependencies, governance gates, escalation path |
| Dependencies & Risk | RAID log, risk heat map, cross-org dependency map, escalations, AI-surfaced signals |
| Decision Log | Decisions with Driver / Approver / Requester / Consulted roles |
| Metrics by Pillar | Program health plus Vulnerability Mgmt, DR, IaC, IAM, Data and Network Security panels |
| AI Utilization | Which workflows AI augments, time saved, signal → decision → escalation flow |
| AI Governance & Safety | Adoption gates, data handling, human review, documented limits |

Statuses always read **Red → Amber → Green → Complete**, and lists are ordered that way.

## Project layout

```
index.html      page shell, lock screen, navigation container
css/hub.css     all styles (light/dark aware; metrics pages use dark panels)
js/data.js      ALL content: initiatives, RAID, dependencies, decisions, metrics, AI workflows
js/app.js       rendering, routing (#hash per page), charts, filters, forms
```

To change content, edit `js/data.js` only. Each initiative's `status` is one of `bad` (red), `warn` (amber), `ok` (green) or `done` (complete).

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Publish with GitHub Pages

1. **Settings → Pages → Build and deployment**
2. Source: **Deploy from a branch** · Branch: `main` · Folder: `/ (root)` · Save
3. The site appears at `https://sibillela.github.io/sec-pgm-hub/` within a minute or two. Every push to `main` republishes it.

## About the password screen

The lock screen compares a SHA-256 hash in the browser. It keeps casual visitors out of a demo; it is **not** real security. Anyone can read the source in a public repo, so never put real program data in this site.

To change the password:

```bash
printf '%s' 'your-new-password' | shasum -a 256
```

Paste the hash into `const HASH='...'` in `js/app.js`.

## Planned next steps

1. Move sample data from `js/data.js` into a Google Sheet (one tab per dataset).
2. Replace the password screen with Google Sign-In; read the Sheet with the viewer's own access (no backend needed).
3. Add loading, empty, no-access, fetch-failed, bad-row and stale-data states.
4. Add a GitHub Actions check: validate data and fail on any page script error before deploy.
5. Add a small backend (Apps Script or Cloudflare Worker) only if writes or more data sources are needed.
