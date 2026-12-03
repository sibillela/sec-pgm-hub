// Google Sign-In + Google Sheets loader.
// Reads every tab with the signed-in person's own access, validates each row,
// and replaces the bundled sample data in place. Nothing is stored on disk.
const CFG = window.SIQ_CONFIG || {};
const SCOPES = 'https://www.googleapis.com/auth/spreadsheets.readonly openid email profile';
const TABS = ['Meta','Asks','Value','Orgs','Initiatives','Milestones','Links','RAID','Dependencies','Escalations','Decisions','Signals','Comms',
  'Themes','Key_Results','Planning_Cycle','Engagement','Cadence','Pillars','KPIs','Org_Metrics','Distributions','Definitions','Trends','AI_Workflows','Teams','Security_Reviews','Audit_Findings','RCA_Actions'];
const SESSION = { token: null, expires: 0, user: null, mode: null, loadedAt: null, issues: [] };
let tokenClient = null;

// ---------- small parsers ----------
const low = v => String(v ?? '').trim().toLowerCase();
const txt = v => String(v ?? '').trim();
function isoDate(v) {
  const s = txt(v); if (!s) return '';
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) return `${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return `${m[3]}-${m[1].padStart(2,'0')}-${m[2].padStart(2,'0')}`;
  return null; // present but unreadable
}
const num = v => { const n = parseFloat(String(v ?? '').replace(/[^0-9.\-]/g, '')); return isNaN(n) ? null : n; };
const STMAP = { blocked:'bad', red:'bad', 'at risk':'warn', amber:'warn', 'on track':'ok', green:'ok', complete:'done', done:'done', bad:'bad', warn:'warn', ok:'ok' };
const DEPMAP = { 'not committed':'bad', 'date gap':'warn', committed:'ok', delivered:'done' };
const TRMAP = { worsening:'up', improving:'down', stable:'flat', up:'up', down:'down', flat:'flat' };
const RAGMAP = { red:'r', amber:'a', green:'g', '':'' };
const GATEMAP = { pass:1, pending:2, 'not met':0 };
const shortDate = s => s ? D(s).toLocaleDateString('en-US', { month:'short', day:'numeric' }) : '';

function toObjects(tab, values, issues) {
  if (!values || !values.length) { issues.push({ tab, row: '—', msg: 'Tab is empty' }); return []; }
  const head = values[0].map(h => low(h));
  return values.slice(1).map((r, i) => {
    const o = { _row: i + 2 }; head.forEach((h, j) => o[h] = r[j] ?? ''); return o;
  }).filter(o => Object.keys(o).some(k => k !== '_row' && txt(o[k]) !== ''));
}

// ---------- validation + mapping ----------
function applySheet(vr) {
  const issues = [], T = {};
  vr.forEach((r, i) => { T[TABS[i]] = toObjects(TABS[i], r.values, issues); });
  const bad = (tab, o, msg) => { issues.push({ tab, row: o._row, msg }); return false; };
  const need = (tab, o, keys) => keys.every(k => txt(o[k]) !== '' || bad(tab, o, `Missing ${k}`));

  const pilKey = {}; Object.entries(PILLARS).forEach(([k, n]) => { pilKey[low(n)] = k; pilKey[k] = k; });
  const orgKey = {}; Object.entries(ORGS).forEach(([k, n]) => { orgKey[low(n)] = k; orgKey[low(k)] = k; });
  T.Orgs.forEach(o => { if (txt(o.code) && txt(o.name)) { ORGS[txt(o.code)] = txt(o.name); orgKey[low(o.name)] = txt(o.code); orgKey[low(o.code)] = txt(o.code); } });

  // Teams
  const teamSet = T.Teams.map(o => txt(o.team)).filter(Boolean);
  const team = v => { const t = txt(v); if (t && !teamSet.includes(t)) teamSet.push(t); return t; };
  const splitTeams = v => txt(v).split(';').map(team).filter(Boolean);
  // Meta
  const meta = {}; T.Meta.forEach(o => { if (txt(o.key)) meta[txt(o.key)] = txt(o.value); });
  meta.headline_status = STMAP[low(meta.headline_status)] || 'warn';
  ['as_of','fiscal_year_start','update_date'].forEach(k => { const d = isoDate(meta[k]); if (d === null) issues.push({ tab:'Meta', row:k, msg:`${k} is not a date` }); meta[k] = d || META[k]; });
  Object.keys(META).forEach(k => delete META[k]); Object.assign(META, meta);

  ASKS.splice(0, ASKS.length, ...T.Asks.filter(o => need('Asks', o, ['ask'])).map(o => [txt(o.ref), txt(o.ask), txt(o.decider), isoDate(o.due) || '']));
  VALUES.splice(0, VALUES.length, ...T.Value.filter(o => need('Value', o, ['metric','after'])).map(o => [txt(o.metric), txt(o.before), txt(o.after), txt(o.initiative_id)]));

  // Initiatives
  const ini = [];
  T.Initiatives.forEach(o => {
    if (!need('Initiatives', o, ['id','name','pillar','status','start','end'])) return;
    const pillar = pilKey[low(o.pillar)], status = STMAP[low(o.status)], start = isoDate(o.start), end = isoDate(o.end), base = isoDate(o.baseline_end);
    if (!pillar) return bad('Initiatives', o, `Unknown pillar "${txt(o.pillar)}"`);
    if (!status) return bad('Initiatives', o, `Unknown status "${txt(o.status)}"`);
    if (!start || !end) return bad('Initiatives', o, 'start or end is not a date');
    const orgs = {};
    txt(o.partner_orgs).split(';').map(s => s.trim()).filter(Boolean).forEach(p => {
      const [n, l] = p.split(':').map(s => s.trim()); const k = orgKey[low(n)];
      if (k && ENGDEF[l]) orgs[k] = l; else issues.push({ tab:'Initiatives', row:o._row, msg:`Partner "${p}" not recognized` });
    });
    ini.push({ id: txt(o.id), pillar, name: txt(o.name), status, pct: Math.max(0, Math.min(100, num(o.pct_complete) ?? 0)), start, end, baseEnd: base || undefined,
      sponsor: txt(o.exec_sponsor), lead: txt(o.eng_lead), tpm: txt(o.tpm), orgs, summary: txt(o.summary), take: txt(o.key_takeaway),
      flag: txt(o.leadership_flag) || null, value: txt(o.value), ms: [], deps: [], risks: [], teams: splitTeams(o.owning_teams) });
  });
  const byIni = Object.fromEntries(ini.map(x => [x.id, x]));
  T.Milestones.forEach(o => {
    if (!need('Milestones', o, ['initiative_id','milestone','date'])) return;
    const x = byIni[txt(o.initiative_id)], d = isoDate(o.date);
    if (!x) return bad('Milestones', o, `Initiative ${txt(o.initiative_id)} not found`);
    if (!d) return bad('Milestones', o, 'date is not a date');
    x.ms.push([txt(o.milestone), d, low(o.done) === 'true' ? 1 : 0]);
  });
  ini.forEach(x => x.ms.sort((a, b) => a[1] < b[1] ? -1 : 1));

  // RAID
  const raid = [];
  T.RAID.forEach(o => {
    if (!need('RAID', o, ['id','status','type','item','org','likelihood','impact'])) return;
    const st = ['Escalated','Open','Mitigating','Closed'].find(s => low(s) === low(o.status)), org = orgKey[low(o.org)], L = num(o.likelihood), I = num(o.impact);
    if (!st) return bad('RAID', o, `Unknown status "${txt(o.status)}"`);
    if (!org) return bad('RAID', o, `Unknown org "${txt(o.org)}"`);
    if (!(L >= 1 && L <= 5 && I >= 1 && I <= 5)) return bad('RAID', o, 'likelihood and impact must be 1–5');
    const iid = txt(o.initiative_id) || '—';
    raid.push({ id: txt(o.id), type: txt(o.type), t: txt(o.item), ini: byIni[iid] ? iid : '—', org, L: Math.round(L), I: Math.round(I), owner: txt(o.owner), mit: txt(o.mitigation),
      due: isoDate(o.due) || TODAY, trend: TRMAP[low(o.trend)] || 'flat', st, esc: txt(o.escalation_level) || 'L1', team: team(o.owning_team) });
    if (byIni[iid]) byIni[iid].risks.push(txt(o.id));
  });

  // Dependencies
  const deps = [];
  T.Dependencies.forEach(o => {
    if (!need('Dependencies', o, ['id','status','needed_by_initiative','provider_org','deliverable','need_by'])) return;
    const st = DEPMAP[low(o.status)], to = orgKey[low(o.provider_org)], from = txt(o.needed_by_initiative), nb = isoDate(o.need_by), cm = isoDate(o.committed);
    if (!st) return bad('Dependencies', o, `Unknown status "${txt(o.status)}"`);
    if (!to) return bad('Dependencies', o, `Unknown org "${txt(o.provider_org)}"`);
    if (!byIni[from]) return bad('Dependencies', o, `Initiative ${from} not found`);
    if (!nb) return bad('Dependencies', o, 'need_by is not a date');
    deps.push({ id: txt(o.id), from, to, what: txt(o.deliverable), need: nb, commit: cm || null, st, owner: txt(o.provider_owner), team: team(o.provider_team) });
    byIni[from].deps.push(txt(o.id));
  });

  const links = T.Links.filter(o => byIni[txt(o.from_initiative)] && byIni[txt(o.to_initiative)] || bad('Links', o, 'Unknown initiative')).map(o => [txt(o.from_initiative), txt(o.to_initiative)]);
  const esc = T.Escalations.filter(o => need('Escalations', o, ['id','level','title','opened','decision_due']))
    .map(o => ({ id: txt(o.id), level: txt(o.level).toUpperCase(), t: txt(o.title), ask: txt(o.ask), opened: isoDate(o.opened) || TODAY, due: isoDate(o.decision_due) || TODAY, owner: txt(o.owner), ini: txt(o.initiative_id) }));
  const decs = T.Decisions.filter(o => need('Decisions', o, ['id','title','status']) && (['Escalated','Under Review','Decided'].some(s => low(s) === low(o.status)) || bad('Decisions', o, `Unknown status "${txt(o.status)}"`)))
    .map(o => ({ id: txt(o.id), title: txt(o.title), ctx: txt(o.context), cat: txt(o.category), impact: txt(o.impact), status: ['Escalated','Under Review','Decided'].find(s => low(s) === low(o.status)),
      driver: txt(o.driver), approver: txt(o.approver), requester: txt(o.requester), consulted: txt(o.consulted), final: txt(o.final_decision), by: txt(o.decided_by), date: isoDate(o.decided_on) || '', jira: txt(o.jira), pillar: pilKey[low(o.pillar)] || '', team: team(o.owning_team) }));
  const sigs = T.Signals.filter(o => need('Signals', o, ['tag','text']) && (SIGST[txt(o.tag).toUpperCase()] || bad('Signals', o, `Unknown tag "${txt(o.tag)}"`)))
    .map(o => ({ tag: txt(o.tag).toUpperCase(), area: txt(o.area), src: txt(o.source), d: shortDate(isoDate(o.date)), conf: num(o.confidence) ?? 0, disp: txt(o.disposition), txt: txt(o.text) }));
  const comms = T.Comms.filter(o => need('Comms', o, ['message'])).map(o => [isoDate(o.date) || '', txt(o.channel), txt(o.audience), txt(o.message)]);

  // Planning
  const themes = T.Themes.filter(o => need('Themes', o, ['n','theme'])).map(o => ({ n: num(o.n), t: txt(o.theme), d: txt(o.description),
    pil: txt(o.pillars).split(';').map(s => pilKey[low(s)]).filter(Boolean), o: txt(o.objective), conf: ['Low','Medium','High'].find(c => low(c) === low(o.confidence)) || 'Medium', krs: [] }));
  T.Key_Results.forEach(o => { const t = themes.find(t => t.n === num(o.theme_n)); if (!t) return bad('Key_Results', o, `Theme ${txt(o.theme_n)} not found`);
    t.krs.push([txt(o.key_result), txt(o.baseline), txt(o.target), txt(o.current), low(o.better) === 'lower' ? 'down' : 'up']); });
  const cycle = T.Planning_Cycle.map(o => [txt(o.date_label), txt(o.milestone), txt(o.note), { done:1, next:2 }[low(o.state)] || 0]);
  const engRows = T.Engagement; const focus = engRows.find(o => low(o.group).startsWith('focus'));
  const engCols = Object.keys(engRows[0] || {}).filter(k => k !== '_row' && k !== 'group');
  const engHead = ((vr[TABS.indexOf('Engagement')] || {}).values || [[]])[0].slice(1).map(txt);
  const cadence = T.Cadence.map(o => [txt(o.forum), txt(o.cadence), txt(o.audience), txt(o.what_they_get), txt(o.owner)]);

  // Metrics
  const met = {};
  Object.keys(PILLARS).forEach(k => met[k] = { q:'', health:'ok', owner:'', kpis:[], trend:{ t:'', u:'', tgt:null, better:'up', v:[], labels:[] }, dist:{ t:'', s:'', r:[] }, tbl:{ t:'Accountability by org', s:[3,90,60], c:['Org','Accountable lead','','','','WoW'], r:[] }, ini:[], defs:[] });
  T.Pillars.forEach(o => { const k = pilKey[low(o.pillar)]; if (!k) return bad('Pillars', o, `Unknown pillar "${txt(o.pillar)}"`); const m = met[k];
    m.health = STMAP[low(o.health)] || 'ok'; m.q = txt(o.leadership_question); m.owner = txt(o.accountable);
    Object.assign(m.trend, { t: txt(o.trend_title), u: txt(o.trend_unit), tgt: num(o.trend_target), better: low(o.trend_better) === 'lower' ? 'down' : 'up' });
    m.dist.t = txt(o.dist_title); m.dist.s = txt(o.dist_note);
    m.tbl.c = ['Org','Accountable lead',txt(o.m1_label),txt(o.m2_label),txt(o.m3_label),txt(o.wow_label) || 'WoW'];
    m.tbl.s = [{ m1:2, m2:3, m3:4 }[low(o.status_metric)] || 3, num(o.green_at) ?? 90, num(o.amber_at) ?? 60]; });
  const prog = [], aik = [];
  T.KPIs.slice().sort((a, b) => (num(a.order) ?? 0) - (num(b.order) ?? 0)).forEach(o => {
    const row = [txt(o.label), txt(o.value), txt(o.note), RAGMAP[low(o.rag)] ?? ''];
    if (low(o.pillar) === 'program') prog.push(row); else if (low(o.pillar) === 'ai') aik.push(row);
    else { const k = pilKey[low(o.pillar)]; if (k) met[k].kpis.push(row); else bad('KPIs', o, `Unknown pillar "${txt(o.pillar)}"`); } });
  T.Org_Metrics.forEach(o => { const k = pilKey[low(o.pillar)]; if (!k) return bad('Org_Metrics', o, `Unknown pillar "${txt(o.pillar)}"`);
    const n = v => num(v) != null && !/%/.test(v) ? num(v) : txt(v); met[k].tbl.r.push([txt(o.org), txt(o.accountable_lead), n(o.m1), n(o.m2), n(o.m3), num(o.wow) ?? 0]); });
  T.Distributions.slice().sort((a, b) => (num(a.order) ?? 0) - (num(b.order) ?? 0)).forEach(o => { const k = pilKey[low(o.pillar)]; if (k) met[k].dist.r.push([txt(o.label), num(o.count) ?? 0]); else bad('Distributions', o, 'Unknown pillar'); });
  T.Definitions.forEach(o => { const k = pilKey[low(o.pillar)]; if (k) met[k].defs.push([txt(o.metric), txt(o.definition), txt(o.source), txt(o.cadence), txt(o.thresholds_gar), txt(o.accountable)]); });
  const trends = {}; T.Trends.forEach(o => { const d = isoDate(o.week_ending), v = num(o.value); if (!d || v == null) return bad('Trends', o, 'week_ending or value unreadable');
    const k = { ai:'ai', 'audit findings':'audit', 'rca actions':'rca' }[low(o.pillar)] || pilKey[low(o.pillar)]; if (!k) return bad('Trends', o, 'Unknown pillar'); (trends[k] = trends[k] || []).push([d, v]); });
  Object.values(trends).forEach(a => a.sort((x, y) => x[0] < y[0] ? -1 : 1));
  Object.keys(met).forEach(k => { const a = trends[k] || [[META.as_of, 0], [META.as_of, 0]]; met[k].trend.v = a.map(z => z[1]); met[k].trend.labels = a.map(z => shortDate(z[0]));
    met[k].ini = ini.filter(x => x.pillar === k).map(x => x.id);
    if (!met[k].kpis.length) { met[k].kpis.push(['No KPIs yet','—','Add rows in the KPIs tab','']); issues.push({ tab:'KPIs', row:'—', msg:`No KPIs for ${PILLARS[k]}` }); } });

  const aiwf = T.AI_Workflows.filter(o => need('AI_Workflows', o, ['workflow','stage'])).map(o => ({ n: txt(o.workflow), a: txt(o.area), stage: txt(o.stage), mode: txt(o.mode), b: txt(o.before), af: txt(o.after),
    hrs: num(o.hours_per_week) ?? 0, acc: num(o.accuracy_pct), gate: GATES.map(g => GATEMAP[low(o[low(g)])] ?? 2) }));

  // Security Items
  const STAGES = ['New','Triage','In review','Changes requested','Blocked','Approved'], FST = ['Open','In remediation','Pending validation','Closed','Risk accepted'], SEVS = ['Critical','High','Medium','Low'];
  const pick = (list, v) => list.find(x => low(x) === low(v));
  const reviews = [];
  T.Security_Reviews.forEach(o => {
    if (!need('Security_Reviews', o, ['id','stage','title','owning_team','submitted'])) return;
    const stage = pick(STAGES, o.stage), pillar = pilKey[low(o.pillar)], sub = isoDate(o.submitted);
    if (!stage) return bad('Security_Reviews', o, `Unknown stage "${txt(o.stage)}"`);
    if (!pillar) return bad('Security_Reviews', o, `Unknown pillar "${txt(o.pillar)}"`);
    if (!sub) return bad('Security_Reviews', o, 'submitted is not a date');
    reviews.push({ id: txt(o.id), title: txt(o.title), team: team(o.owning_team), pillar, type: txt(o.type), pri: ['P0','P1','P2','P3'].includes(txt(o.priority).toUpperCase()) ? txt(o.priority).toUpperCase() : 'P2',
      stage, sub, launch: isoDate(o.target_launch) || '', reviewer: txt(o.reviewer) || 'Unassigned', sla: num(o.sla_days) ?? 10, first: num(o.first_response_days), tier: txt(o.risk_tier) || 'Medium', note: txt(o.latest_note), triage: txt(o.intake_triage) });
  });
  const findings = (tab, isRca) => { const out = [];
    T[tab].forEach(o => {
      if (!need(tab, o, ['id','status','severity',isRca ? 'action' : 'finding','owning_team','due'])) return;
      const status = pick(FST, o.status), sev = pick(SEVS, o.severity), pillar = pilKey[low(o.pillar)], due = isoDate(o.due);
      if (!status) return bad(tab, o, `Unknown status "${txt(o.status)}"`);
      if (!sev) return bad(tab, o, `Unknown severity "${txt(o.severity)}"`);
      if (!pillar) return bad(tab, o, `Unknown pillar "${txt(o.pillar)}"`);
      if (!due) return bad(tab, o, 'due is not a date');
      const f = { id: txt(o.id), status, sev, pillar, team: team(o.owning_team), owner: txt(o.owner), opened: isoDate(o.opened) || '', due, pct: Math.max(0, Math.min(100, num(o.pct_complete) ?? 0)), plan: txt(o.remediation_plan), ini: txt(o.linked_initiative) };
      if (isRca) Object.assign(f, { title: txt(o.action), inc: txt(o.incident_id), incT: txt(o.incident_title), isev: txt(o.incident_sev) || 'Sev-2' });
      else Object.assign(f, { title: txt(o.finding), src: txt(o.source), ctl: txt(o.control) });
      out.push(f);
    }); return out; };
  const audit = findings('Audit_Findings', false), rca = findings('RCA_Actions', true);

  // ---- swap in, in place ----
  const put = (arr, v) => arr.splice(0, arr.length, ...v);
  put(INI, ini); put(RAID, raid); put(DEPS, deps); put(LINKS, links); put(ESC, esc); put(DECISIONS, decs); put(SIGNALS, sigs); put(COMMS, comms);
  put(THEMES, themes); put(PLANCYCLE, cycle); put(CADENCE, cadence); put(AIWF, aiwf); put(PROGHEALTH, prog); put(AIKPI, aik);
  if (engCols.length) { ENGAGE.cols = engHead.slice(0, engCols.length);
    ENGAGE.focus = focus ? engCols.map(c => txt(focus[c])) : engCols.map(() => '');
    ENGAGE.rows = engRows.filter(o => o !== focus).map(o => [txt(o.group), engCols.map(c => ENGDEF[txt(o[c])] ? txt(o[c]) : 'Inform')]); }
  Object.keys(MET).forEach(k => delete MET[k]); Object.assign(MET, met);
  put(TEAMS, teamSet); put(REVIEWS, reviews); put(AUDIT, audit); put(RCA, rca);
  if (trends.audit) SECTREND.audit = trends.audit.map(z => z[1]);
  if (trends.rca) SECTREND.rca = trends.rca.map(z => z[1]);
  if (trends.audit || trends.rca) SECLAB = (trends.audit || trends.rca).map(z => shortDate(z[0]));
  put(AIHRS, trends.ai ? trends.ai.map(z => z[1]) : [0, 0]); AILAB = trends.ai ? trends.ai.map(z => shortDate(z[0])) : ['', ''];
  return issues;
}

// ---------- network ----------
function sheetError(status, body) {
  const msg = (body && body.error && body.error.message) || '';
  if (status === 401) return { kind:'auth', title:'Your sign-in expired', detail:'Sign in again to reload the program data.' };
  if (status === 403 && /has not been used|disabled|SERVICE_DISABLED/i.test(msg)) return { kind:'config', title:'Google Sheets API is not enabled', detail:'Enable the Google Sheets API in the Google Cloud project that owns this OAuth client.' };
  if (status === 403) return { kind:'access', title:"You don't have access to the program data", detail:'Ask the Program TPM to share the source Google Sheet with your account, then sign in again.' };
  if (status === 404) return { kind:'config', title:'Program data sheet not found', detail:'The Sheet ID in config.js does not match a spreadsheet you can open.' };
  if (status === 400 && /Unable to parse range/i.test(msg)) return { kind:'schema', title:'A required tab is missing', detail: msg.replace('Unable to parse range:', 'Missing tab:') + '. Restore the tab name exactly as listed in the README tab.' };
  if (status === 429) return { kind:'retry', title:'Google is rate-limiting requests', detail:'Wait a minute and try again.' };
  return { kind:'retry', title:"Couldn't load the program data", detail: msg || `Google returned HTTP ${status}.` };
}
async function fetchAll() {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(CFG.sheetId)}/values:batchGet?` +
    TABS.map(t => 'ranges=' + encodeURIComponent(`'${t}'`)).join('&') + '&valueRenderOption=FORMATTED_VALUE';
  let r;
  try { r = await fetch(url, { headers: { Authorization: 'Bearer ' + SESSION.token } }); }
  catch (e) { throw { kind:'retry', title:"Can't reach Google", detail:'Check your connection and try again.' }; }
  if (!r.ok) throw sheetError(r.status, await r.json().catch(() => ({})));
  return (await r.json()).valueRanges || [];
}
async function fetchUser() {
  try { const r = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: 'Bearer ' + SESSION.token } }); if (r.ok) return await r.json(); } catch (e) {}
  return null;
}

// ---------- sign-in screen states ----------
function gateState(kind, title, detail, actions) {
  $('#gate-msg').innerHTML = title ? `<div class="gm-${kind}"><b>${esc(title)}</b>${detail ? `<span>${esc(detail)}</span>` : ''}</div>` : (detail ? `<p class="fine" style="margin:14px 0 0">${esc(detail)}</p>` : '');
  $('#gate-actions').innerHTML = actions || '';
  $$('#gate-actions [data-act]').forEach(b => b.onclick = () => ({ signin, sample: useSample, retry: () => loadData(true) })[b.dataset.act]());
}
const signinBtn = `<button class="go" data-act="signin"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Sign in with Google</button>`;
const sampleBtn = () => CFG.allowSampleData ? `<button class="go ${CFG.clientId ? 'ghost' : ''}" data-act="sample">View sample data</button><p class="fine" style="margin-top:8px">Sample data is a fictional company (Northwind Cloud). No sign-in needed.</p>` : '';
function showGate() {
  $('#app').hidden = true; $('#lock').hidden = false;
  if (!CFG.clientId && CFG.allowSampleData) { $('#gate-intro').textContent = 'A working demo of how a Technical Program Manager runs a multi-org Security program: portfolio status, integrated planning, roadmap, dependencies and risk, metrics by pillar, and AI governance.'; $('#gate-idle').hidden = true; }
  if (!CFG.clientId) return CFG.allowSampleData ? gateState('', '', '', sampleBtn()) : gateState('config', 'Sign-in is not set up yet', 'Add a Google OAuth client ID to config.js. See the README for the 5-minute setup.', '');
  if (!CFG.sheetId) return gateState('config', 'No data source configured', 'Add the Google Sheet ID to config.js.', sampleBtn());
  gateState('', '', '', signinBtn + sampleBtn());
}

// ---------- flows ----------
function signin() {
  if (!(window.google && google.accounts && google.accounts.oauth2)) return gateState('retry', 'Google Sign-In did not load', 'A browser extension may be blocking accounts.google.com. Allow it and reload the page.', signinBtn);
  if (!tokenClient) tokenClient = google.accounts.oauth2.initTokenClient({
    client_id: CFG.clientId, scope: SCOPES,
    callback: async resp => {
      if (resp.error) return gateState('access', 'Sign-in was not completed', resp.error === 'access_denied' ? 'Permission to read the program Sheet is required to open the hub.' : resp.error, signinBtn + sampleBtn());
      SESSION.token = resp.access_token; SESSION.expires = Date.now() + (resp.expires_in - 60) * 1000; SESSION.mode = 'sheet';
      SESSION.user = await fetchUser(); loadData(false);
    },
    error_callback: err => gateState('retry', err && err.type === 'popup_closed' ? 'Sign-in window was closed' : 'Sign-in window could not open',
      err && err.type === 'popup_failed_to_open' ? 'Allow pop-ups for this site and try again.' : 'Try again when you are ready.', signinBtn + sampleBtn())
  });
  gateState('', 'Waiting for Google…', 'Finish signing in in the pop-up window.', '');
  tokenClient.requestAccessToken({ prompt: '' });
}
async function loadData(fromRefresh) {
  if (!SESSION.token || Date.now() > SESSION.expires) { if (fromRefresh) { showGate(); return gateState('auth', 'Your sign-in expired', 'Sign in again to reload the program data.', signinBtn); } }
  if (!fromRefresh) gateState('', 'Loading program data…', `Reading ${TABS.length} tabs from Google Sheets.`, '');
  else toast('Refreshing from Google Sheets…');
  try {
    const vr = await fetchAll();
    SESSION.issues = applySheet(vr); SESSION.loadedAt = new Date();
    afterData();
    if (fromRefresh) toast(SESSION.issues.length ? `Refreshed · ${SESSION.issues.length} row issue(s)` : 'Refreshed from Google Sheets');
  } catch (e) {
    const err = e && e.kind ? e : { kind:'retry', title:"Couldn't read the program data", detail: String(e && e.message || e) };
    if (fromRefresh && err.kind === 'retry') return toast(err.title + '. Showing the last loaded data.');
    showGate(); gateState(err.kind, err.title, err.detail, (err.kind === 'auth' || err.kind === 'access' ? signinBtn : `<button class="go" data-act="retry">Try again</button>`) + sampleBtn());
  }
}
function useSample() { TODAY = SAMPLE_TODAY; SESSION.mode = 'sample'; SESSION.user = null; SESSION.issues = []; SESSION.loadedAt = new Date(); afterData(); }
function signout() {
  if (SESSION.token && window.google && google.accounts && google.accounts.oauth2) google.accounts.oauth2.revoke(SESSION.token, () => {});
  SESSION.token = null; SESSION.user = null; SESSION.mode = null; location.reload();
}
function staleDays() { return META.as_of ? days(META.as_of, TODAY) : 0; }
