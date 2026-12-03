# Security Program Hub (SecurityIQ)

A demo "source of truth" for a multi-org Security program, built to show how a Technical Program Manager structures planning, execution, risk and reporting so leadership gets answers before they ask.

**All data is sample data for a hypothetical company (Northwind Cloud).**

## What's inside

| Page | What it answers |
|---|---|
| Program Health Check | Where does the program stand, what needs leadership this week, what value has shipped? |
| Integrated Planning | Strategy, themes, roadmap traceability, OKRs, partner engagement, reporting cadence |
| Roadmap | Gantt view with milestones, slips, dependencies, governance gates, escalation path |
| Pgm Risks & Dependencies | RAID log, risk heat map, cross-org dependency map, escalations, AI-surfaced signals |
| Decision Log | Decisions with Driver / Approver / Requester / Consulted roles |
| Security Items | Inbound security review requests, audit findings and RCA corrective actions, prioritized Red → Amber → Green, with summary charts |
| Metrics by Pillar | Program health plus Vulnerability Mgmt, DR, IaC, IAM, Data and Network Security panels |
| AI Utilization | Which workflows AI augments, time saved, signal → decision → escalation flow |
| AI Governance & Safety | Adoption gates, data handling, human review, documented limits |

Statuses always read **Red → Amber → Green → Complete**, and lists are ordered that way. Every page that lists work items has one shared filter for **pillar, theme and owning team** (teams come from the Sheet's Teams tab); the choice is remembered in the browser.

## Project layout

```
index.html   page shell, sign-in screen, navigation container
hub.css      all styles (light/dark aware; metrics pages use dark panels)
config.js    OAuth client ID, Sheet ID, feedback-sheet link, sample-data switch, stale and idle limits
sheets.js    Google Sign-In, reads every tab of the Sheet, validates rows, swaps data in
data.js      bundled sample data (used only when "View sample data" is allowed)
app.js       rendering, routing (#hash per page), charts, filters, forms
```

## Data source: Google Sheet

All content comes from the **Security Program Hub · Data** Google Sheet (ID in `config.js`). Each tab feeds one part of the hub, and its README tab lists the rules. Access to the data is controlled by who the Sheet is shared with: a signed-in person who can't open the Sheet sees "You don't have access to the program data".

Every read checks each row. Rows with an unknown status, pillar or org, a bad date, or a missing required field are skipped and listed under **Data health** in the hub. If `Meta → as_of` is older than `staleAfterDays`, every page shows a stale-data banner.

## Google Sign-In setup (one time, about 5 minutes)

1. Go to https://console.cloud.google.com/ and create a project (for example `sec-pgm-hub`).
2. **APIs & Services → Library**: enable **Google Sheets API**.
3. **APIs & Services → OAuth consent screen** (Google Auth Platform): user type **External**, app name "Security Program Hub", your email as support and developer contact. Add the scope `.../auth/spreadsheets.readonly`. Leave publishing status as **Testing** and add every Google account that should sign in under **Test users** (up to 100).
4. **APIs & Services → Credentials → Create credentials → OAuth client ID**: type **Web application**. Under **Authorized JavaScript origins** add `https://sibillela.github.io` (and `http://localhost:8000` for local testing). No redirect URI is needed.
5. Copy the client ID (ends in `.apps.googleusercontent.com`) into `clientId` in `config.js` and push.
6. Share the Google Sheet (Viewer is enough) with the same accounts you added as test users.

While the app is in Testing, Google shows an "unverified app" notice at sign-in; choose Continue. Removing it requires Google's app verification.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Publish with GitHub Pages

1. **Settings → Pages → Build and deployment**
2. Source: **Deploy from a branch** · Branch: `main` · Folder: `/ (root)` · Save
3. The site appears at `https://sibillela.github.io/sec-pgm-hub/` within a minute or two. Every push to `main` republishes it.

## Tester feedback

The yellow **Feedback** button in the sidebar opens the [Security Program Hub · Feedback](https://docs.google.com/spreadsheets/d/1E0a0qLV90LaykG2PPWnKKUbyS8EABhG2nhl-7nyVreg/edit) sheet (`feedbackUrl` in `config.js`). Testers need Editor access to that sheet.

## Sample data mode

`allowSampleData: true` in `config.js` adds a **View sample data** button to the sign-in screen. Anyone can browse the bundled sample dataset (`data.js`) without a Google account; a blue banner on every page says it is sample data. Live Sheet data still requires Google Sign-In. Set it to `false` to require sign-in for everything.

## Errors you may see on the sign-in screen

| Message | Cause | Fix |
|---|---|---|
| Sign-in is not set up yet | `clientId` empty in `config.js` | Complete the setup above |
| Google Sheets API is not enabled | API off in the Cloud project | Enable Google Sheets API |
| You don't have access to the program data | Sheet not shared with that account | Share the Sheet |
| A required tab is missing | A tab was renamed or deleted | Restore the tab name from the README tab |
| Sign-in window could not open | Pop-up blocked | Allow pop-ups for the site |
| Google Sign-In did not load | An extension blocks accounts.google.com | Allow it and reload |

## Planned next steps

1. Add a GitHub Actions check: validate the Sheet schema and fail on any page script error before deploy.
2. Add a small backend (Apps Script or Cloudflare Worker) only if the hub needs to write back to the Sheet or pull from more sources (Jira, Wiz).
