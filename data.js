// Sample program data (hypothetical company). Edit these arrays to change what the hub shows.
// ================= SAMPLE DATA (hypothetical company: Northwind Cloud) =================
let TODAY=(()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();
// META, ASKS, VALUES, COMMS and AIKPI are replaced by the Google Sheet when signed in.
const META={as_of:'2026-12-01',fiscal_year_start:'2026-08-01',fiscal_week:'Week 18 of 52',program_lead:'Lauren Ebrahim (TPM)',exec_sponsor:'Marcus Bell (CISO)',
 headline_status:'warn',headline:'Portfolio is at risk, trending green.',
 summary:'10 of 14 initiatives are on track or complete, and exposure is down on 5 of 6 pillars. Two cross-org issues need leadership this month: the PAM contract (blocked 7 weeks in Legal) and the step-up auth trade-off with Growth.',
 biggest_risk:"Platform's database upgrade slip puts the March DR game day at risk (R-01, score 20).",
 mission:'Make the secure path the default path for every Northwind engineer, so security scales with the business instead of slowing it.',
 north_star:'Every production change is guarded, every identity is phishing-resistant and least-privileged, and every Tier-0 service can be recovered in under 4 hours.',
 update_date:'2026-11-30',update_blocked:'PAM: contract in Legal 7 weeks; L3 escalation open, interim fallback ready.',
 update_at_risk:'Golden images (+8 wks proposed, JVM blocker), DR replication (Platform DB upgrade, −6 wks float) and ATO step-up trade-off.',
 update_on_track:'IaC, Network, Data and workforce MFA tracking to plan.',update_complete:'Secrets vault migration, closed a week early.',
 update_replan:'No change to FY27 OKR targets if Dec 11 and Dec 12 decisions land.',
 digest_next:'Java golden image GA (Dec 18) · Support MFA enrollment (Dec 18) · ATO holdout readout (Dec 9).'};
const ASKS=[['ESC-01 · L3','Resolve PAM contract liability position or approve interim fallback','Marcus Bell + General Counsel','2026-12-11'],['DEC-05 · Steering','Choose step-up auth threshold (Security ↔ Growth trade-off)','Ravi Menon','2026-12-12'],['DEC-06','Fund contractor JVM SME ($38k) or accept 8-week slip on golden images','Elena Park','2026-12-12']];
const VALUES=[['MTTR · critical vulns','19d','5.2d','SEC-01'],['Secrets leaked to source','11','0','SEC-14'],['Phishing-resistant MFA','18%','74%','SEC-07'],['Resources in IaC','61%','86%','SEC-06'],['Tier-0 with tested DR','21%','64%','SEC-03'],['Pipeline unblocked by BYOK','$0','$3.4M','SEC-11']];
const COMMS=[['2026-11-30','Exec digest (email + hub)','Directors, VPs, CISO','SEC-03 moved to At Risk; 3 asks for December'],['2026-12-01','#sec-program Slack','All partner leads','Golden image Java GA date at risk; JVM help wanted'],['2026-12-02','1:1 pre-brief','VP Product','Options memo for step-up threshold (DEC-05)'],['2026-12-03','Program Steering','L2 forum','R-01 mitigation, DEC-06 funding, ESC-01 status'],['2026-12-04','Eng all-hands slot','All engineers','Passkey enrollment push; console write removal for 2 more orgs']];
const AIKPI=[['Hours returned / week','33.5h','production + pilots; 0 in June',''],['Intake triage time','2.4d → 4h','security requests',''],['Earlier risk detection','6.3 days','12 risks, median lead',''],['Signal precision','64%','41 of 64 accepted by TPM',''],['Human acceptance','89%','outputs used as-is or lightly edited',''],['Policy exceptions','0','all prod workflows passed 9 gates','']];
const ORGS={SEC:'Security Eng',PE:'Product Eng',PLT:'Platform & SRE',TS:'Trust & Safety',GRO:'Growth',IT:'IT & Workplace',LGL:'Legal, Privacy & GRC'};
const PILLARS={vm:'Vulnerability Mgmt',dr:'Disaster Recovery',iac:'Infrastructure as Code',iam:'Identity & Access',data:'Data Security',net:'Network Security'};
const PEOPLE={
 ciso:'Marcus Bell (CISO)',vpe:'Dana Okafor (VP Eng)',vpp:'Ravi Menon (VP Product)',dsec:'Elena Park (Dir, Security Eng)',dplt:'Tomas Wierzbicki (Dir, Platform)',
 hts:'Imani Brooks (Head of T&S)',dgro:'Kenji Watanabe (Dir, Growth Eng)',dit:'Sofia Alvarez (Dir, IT)',grc:'Hannah Feld (Dir, GRC)',priv:'Owen Gallagher (Privacy Counsel)',sre:'Ade Coker (SRE Lead)',
 tpm:'Lauren Ebrahim (Program TPM)',tpm2:'Sam Ortiz (TPM)'};

// status: ok | warn | bad | done
const INI=[
{id:'SEC-01',pillar:'vm',name:'Vulnerability SLA enforcement & auto-remediation',status:'ok',pct:64,start:'2026-06-01',end:'2027-03-31',
 sponsor:'ciso',lead:'Chris Novak',tpm:'tpm',orgs:{SEC:'Lead',PE:'Involve',PLT:'Involve',GRO:'Inform'},
 summary:'Risk-based SLAs (Crit 7d / High 30d) now enforced in Jira for all 41 product teams. Auto-remediation PRs (Renovate + base-image bumps) merge without human touch for 58% of eligible findings. Exception workflow live with CISO sign-off for >30d extensions.',
 take:'Critical past-SLA backlog down from 31 to 7 in 10 weeks; remaining items sit in 2 legacy billing services owned by Growth.',
 flag:null,deps:['D-02'],risks:['R-07'],
 ms:[['SLA policy ratified by Eng leadership','2026-07-15',1],['Jira auto-ticketing for Wiz + Snyk findings','2026-09-05',1],['Auto-remediation GA for npm / pip / base images','2026-11-20',1],['Legacy billing services remediated (Growth)','2027-01-30',0],['KEV-driven 72h emergency path drilled','2027-03-15',0]],
 value:'Mean time to remediate criticals 19d → 5.2d'},
{id:'SEC-02',pillar:'vm',name:'Golden container images & runtime hardening',status:'warn',pct:41,start:'2026-08-01',end:'2027-04-30',baseEnd:'2027-02-28',
 sponsor:'dsec',lead:'Chris Novak',tpm:'tpm2',orgs:{SEC:'Lead',PLT:'Lead',PE:'Involve'},
 summary:'Distroless golden images published for Go, Node and Python. Adoption at 46% of production workloads vs 70% plan; Java services blocked on a JVM agent incompatibility with the distroless base.',
 take:'Two-month slip proposed; Platform needs one sprint of a JVM SME to unblock 112 services.',
 flag:'Decision needed: approve 8-week extension or fund a contractor JVM SME (est. $38k).',deps:['D-03','D-04'],risks:['R-03'],
 ms:[['Golden image pipeline + signing (cosign)','2026-09-15',1],['Go / Node / Python images GA','2026-10-31',1],['Java image GA','2026-12-18',0],['70% prod workloads on golden images','2027-02-28',0],['Admission controller blocks unsigned images','2027-04-30',0]],
 value:'Container CVEs per workload 38 → 9 on adopted services'},
{id:'SEC-03',pillar:'dr',name:'Multi-region DR & ransomware recovery',status:'warn',pct:38,start:'2026-07-01',end:'2027-06-30',
 sponsor:'vpe',lead:'Farah Haddad',tpm:'tpm',orgs:{PLT:'Lead',SEC:'Involve',PE:'Involve',LGL:'Consult'},
 summary:'us-west-2 warm standby built for 9 of 14 Tier-0 services. Clean-room recovery account and isolated control plane designed. Data replication for the primary Postgres fleet depends on the Platform DB upgrade (PG 14 → 16) which slipped 6 weeks.',
 take:'Tier-0 RTO tested at 3.1h median (target 4h) on the 9 covered services; the other 5 cannot be tested until replication lands.',
 flag:'Dependency risk: Platform DB upgrade slip threatens the March DR game day. Asking Platform to protect 2 engineers through Feb.',deps:['D-01','D-05'],risks:['R-01','R-08'],
 ms:[['Tier-0 inventory + RTO/RPO targets signed off','2026-08-14',1],['Warm standby for 9 Tier-0 services','2026-11-13',1],['PG16 cross-region replication (Platform)','2027-01-31',0],['Clean-room recovery account live','2027-02-27',0],['Full-region DR game day','2027-03-26',0],['Ransomware tabletop with ELT','2027-05-14',0]],
 value:'Tier-0 services with tested DR 21% → 64%'},
{id:'SEC-04',pillar:'dr',name:'Immutable backups & automated restore testing',status:'ok',pct:72,start:'2026-06-15',end:'2027-02-26',
 sponsor:'dsec',lead:'Farah Haddad',tpm:'tpm2',orgs:{PLT:'Lead',SEC:'Involve',IT:'Consult'},
 summary:'AWS Backup Vault Lock (compliance mode) applied to 88% of production data stores. Weekly automated restore tests run for every Tier-0/1 store with results posted to #sec-resilience.',
 take:'Restore success rate 94% (target 98%); failures trace to two schema-migration services.',
 flag:null,deps:[],risks:['R-08'],
 ms:[['Vault Lock policy approved','2026-07-24',1],['Tier-0 stores immutable','2026-09-18',1],['Automated weekly restore tests','2026-10-30',1],['Tier-1 + SaaS backups (IT) immutable','2027-01-15',0],['98% restore success for 4 consecutive weeks','2027-02-26',0]],
 value:'Backups protected from deletion 31% → 88%'},
{id:'SEC-05',pillar:'iac',name:'Policy-as-code guardrails (OPA / Sentinel)',status:'ok',pct:69,start:'2026-06-01',end:'2027-03-15',
 sponsor:'dplt',lead:'Jonah Reyes',tpm:'tpm',orgs:{SEC:'Lead',PLT:'Lead',PE:'Consult'},
 summary:'142 policies enforced in Terraform Cloud and in CI (conftest). Hard-fail mode on for public buckets, open security groups, unencrypted volumes and wildcard IAM. 1,240 risky changes blocked pre-merge this quarter.',
 take:'Shift-left is working: misconfig findings reaching prod down 63% QoQ. False-positive rate 4.1% — under the 5% bar.',
 flag:null,deps:[],risks:['R-10'],
 ms:[['Policy library v1 (60 rules)','2026-07-31',1],['CI enforcement on all Terraform repos','2026-09-30',1],['Hard-fail for top-10 critical rules','2026-11-06',1],['Policy exceptions self-service + expiry','2027-01-22',0],['Kubernetes admission policies (Gatekeeper)','2027-03-15',0]],
 value:'Prod misconfigurations / month 212 → 78'},
{id:'SEC-06',pillar:'iac',name:'ClickOps elimination & drift detection',status:'ok',pct:55,start:'2026-08-15',end:'2027-05-28',
 sponsor:'dplt',lead:'Jonah Reyes',tpm:'tpm2',orgs:{PLT:'Lead',SEC:'Involve',PE:'Involve',IT:'Inform'},
 summary:'86% of cloud resources now managed in Terraform (from 61%). Console write access removed for 3 of 5 AWS orgs; break-glass role audited. Drift detection runs hourly and opens PRs to reconcile.',
 take:'Remaining 14% unmanaged resources concentrated in data-platform accounts; import tooling ready.',
 flag:null,deps:['D-06'],risks:['R-10'],
 ms:[['Resource inventory + IaC ownership map','2026-09-11',1],['Hourly drift detection + reconcile PRs','2026-10-23',1],['Console write removed — 3 of 5 orgs','2026-11-27',1],['Data-platform accounts imported to IaC','2027-02-12',0],['Console write removed — all orgs','2027-05-28',0]],
 value:'IaC-managed resources 61% → 86%'},
{id:'SEC-07',pillar:'iam',name:'Phishing-resistant MFA (passkeys / FIDO2) for workforce',status:'ok',pct:74,start:'2026-06-01',end:'2027-01-29',
 sponsor:'ciso',lead:'Leah Stein',tpm:'tpm',orgs:{IT:'Lead',SEC:'Lead',LGL:'Consult',PE:'Inform'},
 summary:'Okta FastPass + YubiKey rollout complete for Engineering and Finance. 74% of workforce on phishing-resistant factors; SMS/OTP disabled for all admin roles.',
 take:'Customer Support and contractors are the remaining 26%; hardware keys shipped, enrollment drives booked for December.',
 flag:null,deps:[],risks:[],
 ms:[['Policy + device trust baseline','2026-07-10',1],['Engineering + Finance enrolled','2026-09-25',1],['SMS/OTP disabled for admins','2026-11-06',1],['Support + contractors enrolled','2026-12-18',0],['Legacy factors disabled company-wide','2027-01-29',0]],
 value:'Credential-phishing compromises: 3 last FY → 0 YTD'},
{id:'SEC-08',pillar:'iam',name:'Just-in-time privileged access (PAM)',status:'bad',pct:22,start:'2026-08-01',end:'2027-05-31',baseEnd:'2027-03-31',
 sponsor:'ciso',lead:'Leah Stein',tpm:'tpm',orgs:{SEC:'Lead',PLT:'Involve',LGL:'Involve',IT:'Consult'},
 summary:'Vendor selected (sandbox POC passed). Contract has been in Legal redlines for 7 weeks over data-residency and liability caps; engineering integration cannot start without production tenancy.',
 take:'112 humans still hold standing production admin. Every week of contract delay pushes the April audit finding remediation date.',
 flag:'Escalated to L3 (ESC-01): need CISO + GC to resolve liability-cap position by Dec 11 or approve interim fallback (AWS IAM Identity Center + time-boxed permission sets).',deps:['D-07'],risks:['R-02'],
 ms:[['Vendor POC + security review','2026-09-30',1],['Contract executed','2026-11-14',0],['Production tenancy + SSO integration','2027-01-29',0],['Prod admin on JIT for Platform + SRE','2027-03-31',0],['Zero standing prod admin','2027-05-31',0]],
 value:'Standing prod admins 188 → 112 (target 0)'},
{id:'SEC-09',pillar:'iam',name:'Customer account-takeover defenses',status:'warn',pct:47,start:'2026-07-15',end:'2027-04-16',
 sponsor:'vpp',lead:'Leah Stein',tpm:'tpm2',orgs:{TS:'Lead',GRO:'Involve',PE:'Involve',SEC:'Involve'},
 summary:'Risk-based step-up auth live for login and payout changes. ATO rate down 41%, but Growth measured a 0.8pt drop in new-user activation on the step-up cohort. Trade-off decision pending (DEC-05).',
 take:'Security and Growth agree on the goal; they disagree on the friction budget. Data from the 2-week holdout lands Dec 9.',
 flag:'Trade-off decision on step-up threshold needed at Dec 12 Steering — options memo drafted with Growth.',deps:['D-08','D-09'],risks:['R-04'],
 ms:[['Credential-stuffing detection (T&S)','2026-08-28',1],['Risk-based step-up on login','2026-10-16',1],['Holdout experiment readout','2026-12-09',0],['Step-up on payout + email change','2027-02-12',0],['Passkeys offered to all customers','2027-04-16',0]],
 value:'ATO incidents per 100k logins 4.6 → 2.7'},
{id:'SEC-10',pillar:'data',name:'Data classification & DLP',status:'ok',pct:58,start:'2026-07-01',end:'2027-06-11',
 sponsor:'priv',lead:'Raj Patel',tpm:'tpm2',orgs:{SEC:'Lead',LGL:'Involve',PE:'Involve',IT:'Involve'},
 summary:'Automated classification (Macie + custom PII detectors) covers 68% of data stores. DLP in monitor mode for Google Workspace and Slack; block mode for customer PII exports to personal domains.',
 take:'Four non-prod copies of customer PII found and purged; synthetic-data pipeline unblocks QA teams.',
 flag:null,deps:['D-10'],risks:['R-05'],
 ms:[['Data classification standard v2','2026-08-07',1],['Auto-classification for S3 + RDS','2026-10-09',1],['DLP block mode — PII exfil paths','2026-11-20',1],['Warehouse + SaaS classification','2027-03-12',0],['Non-prod PII eliminated, attested','2027-06-11',0]],
 value:'Sensitive stores with known owner + class 22% → 68%'},
{id:'SEC-11',pillar:'data',name:'Encryption key management & customer BYOK',status:'ok',pct:61,start:'2026-08-01',end:'2027-04-30',
 sponsor:'vpp',lead:'Raj Patel',tpm:'tpm',orgs:{SEC:'Lead',PE:'Lead',GRO:'Consult',LGL:'Consult'},
 summary:'Per-tenant envelope encryption shipped; BYOK beta live with 27 enterprise customers. Key rotation automated at 90 days. Enterprise deals citing BYOK: $3.4M pipeline.',
 take:'BYOK is now a revenue enabler, not just a control — Sales wants GA before the Q4 enterprise push.',
 flag:null,deps:['D-11'],risks:['R-06'],
 ms:[['Per-tenant envelope encryption','2026-09-18',1],['BYOK beta (25+ customers)','2026-11-13',1],['Automated 90-day rotation','2026-11-27',1],['BYOK GA + audit logs for customers','2027-02-26',0],['HSM-backed keys for regulated tier','2027-04-30',0]],
 value:'$3.4M enterprise pipeline unblocked'},
{id:'SEC-12',pillar:'net',name:'Zero Trust network access (VPN retirement)',status:'ok',pct:63,start:'2026-06-15',end:'2027-03-31',
 sponsor:'dit',lead:'Mei Lin',tpm:'tpm2',orgs:{IT:'Lead',SEC:'Lead',PLT:'Involve',PE:'Inform'},
 summary:'Identity-aware proxy fronts 214 of 290 internal apps. 63% of users fully off VPN. Device posture checks enforced for production access.',
 take:'VPN cutover for Engineering scheduled for the week of Mar 22 — after the code-freeze window.',
 flag:null,deps:['D-12'],risks:['R-09'],
 ms:[['ZTNA vendor + architecture','2026-07-17',1],['Device posture enforcement','2026-09-25',1],['200+ apps behind identity proxy','2026-11-20',1],['Support + G&A off VPN','2027-01-29',0],['VPN decommissioned','2027-03-31',0]],
 value:'Users on network-level VPN access 100% → 37%'},
{id:'SEC-13',pillar:'net',name:'Egress controls & service-mesh mTLS',status:'ok',pct:49,start:'2026-09-01',end:'2027-07-30',
 sponsor:'dplt',lead:'Mei Lin',tpm:'tpm',orgs:{PLT:'Lead',SEC:'Involve',PE:'Involve'},
 summary:'Istio mTLS STRICT on 58% of service-to-service traffic. Egress allowlists live for payment and auth namespaces; default-deny planned per cluster.',
 take:'On plan. Next risk is the Q3 mesh upgrade overlapping with the DR game day — sequencing agreed with SRE.',
 flag:null,deps:['D-13'],risks:['R-09'],
 ms:[['mTLS PERMISSIVE everywhere','2026-10-02',1],['STRICT for payments + auth','2026-11-13',1],['Egress allowlists — Tier-0 namespaces','2027-02-19',0],['STRICT mTLS 90% of traffic','2027-05-14',0],['Default-deny egress all clusters','2027-07-30',0]],
 value:'Encrypted east-west traffic 12% → 58%'},
{id:'SEC-14',pillar:'iam',name:'Secrets vault migration & rotation',status:'done',pct:100,start:'2026-05-04',end:'2026-10-30',
 sponsor:'dsec',lead:'Jonah Reyes',tpm:'tpm2',orgs:{SEC:'Lead',PE:'Involve',PLT:'Involve'},
 summary:'All 1,912 application secrets moved from env files and CI variables into Vault with dynamic DB credentials. Pre-commit secret scanning enforced on every repo.',
 take:'Closed one week early. Secret leaks to GitHub: 0 since August (from 11 in H1).',
 flag:null,deps:[],risks:[],
 ms:[['Vault HA cluster','2026-06-12',1],['Dynamic DB creds for Tier-0','2026-08-07',1],['All secrets migrated + legacy revoked','2026-10-23',1],['Closeout + runbook handoff','2026-10-30',1]],
 value:'Leaked secrets to source control 11 → 0'}
];

// RAID log — type: Risk | Issue | Assumption | Dependency ; L,I = likelihood, impact 1–5
const RAID=[
{id:'R-01',type:'Risk',t:'Platform PG16 upgrade slip delays cross-region replication for 5 Tier-0 services',ini:'SEC-03',org:'PLT',L:4,I:5,owner:'Ade Coker',mit:'Protect 2 Platform DBAs through Feb; sequence orders + billing DBs first; fallback = logical replication for 2 services.',due:'2026-12-18',trend:'up',st:'Mitigating',esc:'L2'},
{id:'R-02',type:'Issue',t:'JIT PAM contract stuck in Legal redlines (liability cap, data residency) — 7 weeks',ini:'SEC-08',org:'LGL',L:5,I:4,owner:'Leah Stein',mit:'ESC-01 at L3. Interim: AWS IAM Identity Center time-boxed permission sets for Platform + SRE admins by Jan 15.',due:'2026-12-11',trend:'up',st:'Escalated',esc:'L3'},
{id:'R-03',type:'Risk',t:'JVM agent incompatible with distroless base blocks 112 Java services',ini:'SEC-02',org:'PLT',L:4,I:3,owner:'Chris Novak',mit:'Spike with APM vendor; option to fund contractor SME (DEC-06).',due:'2026-12-15',trend:'flat',st:'Open',esc:'L2'},
{id:'R-04',type:'Risk',t:'Step-up auth friction reduces new-user activation (Growth OKR conflict)',ini:'SEC-09',org:'GRO',L:3,I:4,owner:'Imani Brooks',mit:'Holdout readout Dec 9; adaptive threshold by risk score; options memo to Steering.',due:'2026-12-12',trend:'flat',st:'Open',esc:'L2'},
{id:'R-05',type:'Risk',t:'Warehouse classification needs Data Eng capacity that is committed to Q3 analytics launch',ini:'SEC-10',org:'PE',L:3,I:3,owner:'Raj Patel',mit:'Scope down to Tier-1 schemas for Q3; tooling does 80% automatically.',due:'2027-01-15',trend:'down',st:'Mitigating',esc:'L1'},
{id:'R-06',type:'Risk',t:'BYOK GA date pressured by enterprise sales commitments ahead of audit-log readiness',ini:'SEC-11',org:'GRO',L:2,I:4,owner:'Raj Patel',mit:'GA criteria published to Sales; no contractual dates without Security sign-off.',due:'2027-01-08',trend:'down',st:'Mitigating',esc:'L1'},
{id:'R-07',type:'Risk',t:'Two legacy billing services cannot take base-image bumps without regression suite',ini:'SEC-01',org:'GRO',L:3,I:3,owner:'Kenji Watanabe',mit:'Compensating WAF rules + isolated subnet until Jan 30 rewrite.',due:'2027-01-30',trend:'down',st:'Mitigating',esc:'L1'},
{id:'R-08',type:'Risk',t:'Restore tests failing for schema-migration services mask true RPO',ini:'SEC-04',org:'PLT',L:2,I:4,owner:'Farah Haddad',mit:'Point-in-time restore validation added; owners paged on 2 consecutive failures.',due:'2026-12-20',trend:'down',st:'Mitigating',esc:'L1'},
{id:'R-09',type:'Risk',t:'Q3 mesh upgrade and VPN cutover overlap the March DR game day — change collision',ini:'SEC-13',org:'PLT',L:2,I:3,owner:'Mei Lin',mit:'Change calendar locked; mesh upgrade moved to Apr 6.',due:'2027-01-10',trend:'down',st:'Mitigating',esc:'L1'},
{id:'R-10',type:'Assumption',t:'Product teams accept hard-fail policy gates without a broad exception backlog',ini:'SEC-05',org:'PE',L:2,I:2,owner:'Jonah Reyes',mit:'Exception rate tracked weekly; expire-by-default exceptions.',due:'2027-01-22',trend:'flat',st:'Open',esc:'L1'},
{id:'R-11',type:'Assumption',t:'FY27 security headcount (+4) lands by end of Q2',ini:'—',org:'SEC',L:3,I:3,owner:'Elena Park',mit:'2 offers accepted; 2 reqs in final round. Roadmap sequenced to absorb a 1-quarter delay.',due:'2027-01-31',trend:'flat',st:'Open',esc:'L1'},
{id:'R-12',type:'Risk',t:'SOC 2 Type II window opens Apr 1 with PAM control gap still open',ini:'SEC-08',org:'LGL',L:3,I:5,owner:'Hannah Feld',mit:'Interim compensating control documented; auditor pre-read scheduled Jan 20.',due:'2027-01-20',trend:'up',st:'Open',esc:'L2'}
];

// Dependencies: who needs what from whom
const DEPS=[
{id:'D-01',from:'SEC-03',to:'PLT',what:'PG16 cross-region replication for Tier-0 databases',need:'2027-01-31',commit:'2027-03-13',st:'warn',owner:'Ade Coker'},
{id:'D-02',from:'SEC-01',to:'GRO',what:'Regression suite for legacy billing services',need:'2026-12-15',commit:'2026-12-19',st:'warn',owner:'Kenji Watanabe'},
{id:'D-03',from:'SEC-02',to:'PLT',what:'JVM SME — one sprint for distroless Java base',need:'2026-12-04',commit:null,st:'bad',owner:'Tomas Wierzbicki'},
{id:'D-04',from:'SEC-02',to:'PE',what:'Service owners rebuild on golden images (41 teams)',need:'2027-02-28',commit:'2027-02-28',st:'ok',owner:'Dana Okafor'},
{id:'D-05',from:'SEC-03',to:'LGL',what:'Data-residency review for us-west-2 failover of EU tenants',need:'2027-01-15',commit:'2027-01-10',st:'ok',owner:'Owen Gallagher'},
{id:'D-06',from:'SEC-06',to:'PE',what:'Data-platform team imports 2,300 resources to Terraform',need:'2027-02-12',commit:'2027-02-12',st:'ok',owner:'Dana Okafor'},
{id:'D-07',from:'SEC-08',to:'LGL',what:'Executed PAM vendor contract',need:'2026-11-14',commit:null,st:'bad',owner:'Owen Gallagher'},
{id:'D-08',from:'SEC-09',to:'GRO',what:'Activation holdout experiment + readout',need:'2026-12-09',commit:'2026-12-09',st:'ok',owner:'Kenji Watanabe'},
{id:'D-09',from:'SEC-09',to:'TS',what:'Risk-score model v2 for adaptive step-up',need:'2027-01-22',commit:'2027-01-22',st:'ok',owner:'Imani Brooks'},
{id:'D-10',from:'SEC-10',to:'IT',what:'Google Workspace + Slack DLP admin scopes',need:'2026-11-20',commit:'2026-11-18',st:'done',owner:'Sofia Alvarez'},
{id:'D-11',from:'SEC-11',to:'PE',what:'Customer-facing key audit log UI',need:'2027-02-05',commit:'2027-02-05',st:'ok',owner:'Ravi Menon'},
{id:'D-12',from:'SEC-12',to:'IT',what:'Support + G&A device posture enrollment',need:'2027-01-15',commit:'2027-01-15',st:'ok',owner:'Sofia Alvarez'},
{id:'D-13',from:'SEC-13',to:'PLT',what:'Istio 1.24 upgrade on all clusters',need:'2027-03-31',commit:'2027-04-06',st:'warn',owner:'Ade Coker'},
{id:'D-14',from:'SEC-03',to:'SEC',what:'DR runbooks reviewed by Security IR',need:'2027-02-27',commit:'2027-02-20',st:'ok',owner:'Elena Park'}
];
// internal (initiative → initiative) links drawn on the Gantt
const LINKS=[['SEC-14','SEC-08'],['SEC-04','SEC-03'],['SEC-05','SEC-06'],['SEC-07','SEC-12'],['SEC-12','SEC-13']];

const ESC=[
{id:'ESC-01',level:'L3',t:'PAM vendor contract — liability cap & data residency',ask:'CISO + General Counsel to agree liability position, or approve interim IAM Identity Center fallback.',opened:'2026-11-21',due:'2026-12-11',owner:'tpm',ini:'SEC-08'},
{id:'ESC-02',level:'L2',t:'Step-up auth friction vs. activation',ask:'Steering to choose adaptive-threshold option (A/B/C) using Dec 9 holdout data.',opened:'2026-11-25',due:'2026-12-12',owner:'tpm2',ini:'SEC-09'}
];
const LADDER=[
['L1','Workstream','TPM + Eng lead + partner lead','Owner can resolve within plan; < 1 sprint impact','48 hours'],
['L2','Program Steering','Dir Security Eng, Dir Platform, Dir Growth Eng, Head of T&S, Program TPM','Cross-org trade-off, milestone slip > 2 weeks, or unfunded need','Weekly (Thu) · 5 business days'],
['L3','Executive sponsors','CISO, VP Eng, VP Product, General Counsel','Scope / date / budget change to a top-5 initiative, or audit / regulatory exposure','2 business days'],
['L4','Executive leadership','CTO, CEO (+ Board Risk Committee notice)','Material customer, legal or financial exposure; incident with external disclosure','Same day']];

const DECISIONS=[
{id:'DEC-01',title:'Adopt risk-based vulnerability SLAs (Crit 7d / High 30d / Med 90d)',ctx:'Flat 30-day SLA for everything produced 4,000+ overdue tickets and no prioritization.',cat:'Policy',impact:'High',status:'Decided',driver:'Chris Novak, Lauren Ebrahim',approver:'Marcus Bell',requester:'Elena Park',consulted:'Dana Okafor, 41 eng managers',final:'Adopted with CISO-approved exceptions > 30d and auto-escalation to directors at SLA +7d.',by:'Marcus Bell',date:'2026-07-15',jira:'SECPRG-112'},
{id:'DEC-02',title:'Terraform Cloud + OPA as the single policy enforcement point',ctx:'Three teams were building separate guardrail tooling.',cat:'Architecture',impact:'High',status:'Decided',driver:'Jonah Reyes',approver:'Tomas Wierzbicki',requester:'Lauren Ebrahim',consulted:'Platform architects, SRE',final:'TFC Sentinel for plan-time, conftest in CI, Gatekeeper for K8s; one shared policy repo.',by:'Tomas Wierzbicki',date:'2026-08-21',jira:'SECPRG-140'},
{id:'DEC-03',title:'Hardware keys for all admins; passkeys for everyone else',ctx:'Budget for 100% YubiKeys was not approved.',cat:'Strategy',impact:'Medium',status:'Decided',driver:'Leah Stein',approver:'Marcus Bell',requester:'Sofia Alvarez',consulted:'Finance, Legal',final:'YubiKeys for 640 privileged users; Okta FastPass passkeys for the rest. Saves $210k.',by:'Marcus Bell',date:'2026-08-05',jira:'SECPRG-131'},
{id:'DEC-04',title:'Sequence mesh upgrade after March DR game day',ctx:'Change collision risk R-09.',cat:'Execution',impact:'Medium',status:'Decided',driver:'Mei Lin',approver:'Ade Coker',requester:'Lauren Ebrahim',consulted:'Farah Haddad, Platform',final:'Istio upgrade moved to Apr 6; change freeze Mar 20–27.',by:'Ade Coker',date:'2026-11-19',jira:'SECPRG-208'},
{id:'DEC-05',title:'Step-up authentication threshold for new users',ctx:'ATO down 41% but activation down 0.8pt in step-up cohort.',cat:'Trade-off',impact:'High',status:'Under Review',driver:'Imani Brooks, Kenji Watanabe',approver:'Ravi Menon',requester:'Lauren Ebrahim',consulted:'Marcus Bell, Data Science',final:'',by:'',date:'',jira:'SECPRG-221'},
{id:'DEC-06',title:'Fund contractor JVM SME vs. accept 8-week slip on golden images',ctx:'R-03; Platform has no JVM capacity in Q2.',cat:'Resourcing',impact:'Medium',status:'Under Review',driver:'Sam Ortiz',approver:'Elena Park',requester:'Chris Novak',consulted:'Tomas Wierzbicki, Finance',final:'',by:'',date:'',jira:'SECPRG-224'},
{id:'DEC-07',title:'Interim PAM fallback if contract not signed by Dec 11',ctx:'ESC-01; SOC 2 window opens Apr 1.',cat:'Risk acceptance',impact:'High',status:'Escalated',driver:'Leah Stein, Lauren Ebrahim',approver:'Marcus Bell',requester:'Hannah Feld',consulted:'General Counsel, Platform',final:'',by:'',date:'',jira:'SECPRG-226'}
];

// AI-synthesized program signals (all human-dispositioned)
const SIGNALS=[
{tag:'BLOCKER',cls:'t-bad',area:'IAM · SEC-08',src:'Jira + Legal tracker',d:'Nov 28',conf:0.92,disp:'Accepted → ESC-01',txt:'Contract ticket LGL-4471 has had no status change for 19 days while 3 downstream Jira epics are marked "waiting on contract". Projected impact: Apr 1 SOC 2 window opens with PAM gap.'},
{tag:'RISK SIGNAL',cls:'t-warn',area:'DR · SEC-03',src:'Platform sprint board',d:'Nov 26',conf:0.81,disp:'Accepted → R-01 raised',txt:'PG16 upgrade epic re-pointed to Sprint 27 (was 24) and lost one assignee. Replication milestone (Jan 31) now has negative float of 6 weeks.'},
{tag:'DECISION NEEDED',cls:'t-info',area:'IAM · SEC-09',src:'#ato-defense Slack',d:'Nov 25',conf:0.77,disp:'Accepted → DEC-05',txt:'Growth and T&S threads disagree on step-up threshold; 4 unresolved questions extracted. Suggested owner: VP Product (approver per DACE).'},
{tag:'SCOPE ALERT',cls:'t-warn',area:'VM · SEC-02',src:'GitHub + Wiz',d:'Nov 24',conf:0.74,disp:'Accepted → R-03',txt:'Java services account for 112 of 241 non-adopted workloads; 9 PRs closed citing the same JVM agent error. Pattern suggests one shared blocker, not team-level resistance.'},
{tag:'TIP',cls:'t-ok',area:'IaC · SEC-05',src:'TFC run logs',d:'Nov 22',conf:0.88,disp:'Shared in weekly digest',txt:'1,240 risky changes blocked this quarter; top rule is open 0.0.0.0/0 security groups (31%). Candidate for a pre-built module to cut repeat violations.'},
{tag:'RISK SIGNAL',cls:'t-warn',area:'Threat · VM',src:'CISA KEV + asset inventory',d:'Nov 20',conf:0.95,disp:'Accepted → 72h path run',txt:'New KEV entry matches the ingress controller version on 3 internet-facing clusters. Emergency patch path triggered; patched in 31 hours.'},
{tag:'FALSE POSITIVE',cls:'t-ok',area:'Network · SEC-12',src:'Okta logs',d:'Nov 18',conf:0.58,disp:'Rejected by TPM',txt:'Flagged spike in VPN logins as cutover regression — was the planned Finance month-end close. Feedback added to the signal model.'}
];

// ---------- deterministic trend generator ----------
function gen(n,a,b,noise,seed,knee){const o=[];let s=seed||7;const r=()=>{s=(s*9301+49297)%233280;return s/233280-.5};
 for(let i=0;i<n;i++){let t=i/(n-1);if(knee!=null)t=i<knee?0:(i-knee)/(n-1-knee);const e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;o.push(Math.max(0,+(a+(b-a)*e+r()*noise).toFixed(1)))}o[n-1]=b;return o}

// ---------- Integrated planning ----------
const THEMES=[
{n:1,t:'Shrink the attack surface',d:'Find and fix exploitable exposure faster than attackers can use it.',pil:['vm','net'],o:'Cut exploitable exposure in half',krs:[['Critical findings past SLA','31','≤ 5','7','down'],['Internet-facing endpoints without WAF / proxy','46','0','14','down']],conf:'High'},
{n:2,t:'Identity is the perimeter',d:'Phishing-resistant authentication and zero standing privilege for people and services.',pil:['iam'],o:'Eliminate credential-based compromise paths',krs:[['Workforce on phishing-resistant MFA','18%','100%','74%','up'],['Humans with standing prod admin','188','0','112','down']],conf:'Medium'},
{n:3,t:'Secure-by-default infrastructure',d:'Everything as code, every change checked by policy before it ships.',pil:['iac'],o:'Make misconfiguration impossible to merge',krs:[['Cloud resources managed in IaC','61%','95%','86%','up'],['Prod misconfigurations per month','212','≤ 50','78','down']],conf:'High'},
{n:4,t:'Protect customer data end-to-end',d:'Know where sensitive data lives, who touches it, and keep it encrypted under keys customers can control.',pil:['data'],o:'Every sensitive store owned, classified and encrypted',krs:[['Data stores with owner + classification','22%','90%','68%','up'],['Enterprise customers on BYOK','0','60','27','up']],conf:'Medium'},
{n:5,t:'Recover from anything',d:'Ransomware- and region-resilient: immutable backups and rehearsed failover.',pil:['dr'],o:'Prove Tier-0 recovery inside 4 hours',krs:[['Tier-0 services with passing DR test','21%','100%','64%','up'],['Restore test success rate','80%','98%','94%','up']],conf:'Low'}
];
const PLANCYCLE=[['Jun 9','Threat & risk review','Top 20 risks ranked',1],['Jun 30','Partner intake','6 orgs · 48 asks',1],['Jul 21','Strategy offsite','5 themes agreed',1],['Aug 8','OKR + roadmap lock','14 initiatives funded',1],['Oct 30','Q1 QBR','2 re-plans',1],['Dec 12','H1 Steering','Trade-offs due',2],['Jan 29','Q2 QBR','',0],['Apr 30','Q3 QBR','',0],['Jun 11','FY28 planning kickoff','',0]];
const ENGAGE={cols:['FY27 Q1','FY27 Q2','FY27 Q3','FY27 Q4'],focus:['Policy + foundations','Rollout at scale','Cutovers + game day','Audit + closeout'],
 rows:[['Executive sponsors',['Consult','Involve','Consult','Involve']],['Security Eng',['Lead','Lead','Lead','Lead']],['Product Eng',['Consult','Involve','Involve','Involve']],['Platform & SRE',['Involve','Lead','Lead','Involve']],['Trust & Safety',['Consult','Involve','Lead','Involve']],['Growth',['Inform','Consult','Involve','Consult']],['IT & Workplace',['Involve','Lead','Involve','Consult']],['Legal, Privacy & GRC',['Consult','Involve','Involve','Lead']]]};
const ENGDEF={Inform:['Kept current; no decision asked','Announcements, roadmap updates, self-serve dashboards','Weekly digest + milestones'],Consult:['Input sought before decisions','Design reviews, RFCs, risk reviews','Before each decision'],Involve:['Does part of the work, owns tasks','Working sessions, named SME per team, sprint commitments','Weekly working sync'],Lead:['Owns delivery and the decisions','Workstream ownership, go / no-go gates, weekly program review','Weekly; daily at cutover']};
const CADENCE=[
['Program status digest','Weekly · Mon 9am (async)','Eng + partner leads, directors','Status by initiative, RAG changes, new risks, asks','Program TPM (AI draft → human review)'],
['Program Steering (L2)','Weekly · Thu 30 min','Directors: Security, Platform, Growth, T&S, IT','Decisions due, escalations, dependency conflicts','Program TPM'],
['Security Business Review','Monthly','CISO staff, VP Eng, VP Product','KPIs by pillar, risk posture, budget burn, hiring','Dir, Security Eng'],
['Quarterly Business Review','Quarterly','ELT','OKR scoring, roadmap re-plan, investment asks','CISO'],
['Board Risk Committee','Quarterly','Board','Top-10 risks, posture trend, material incidents','CISO'],
['Escalation / incident flash','Within 24h of trigger','Per escalation ladder','What happened, impact, ask, decision owner, by when','Initiative TPM']];
const RAG=[['bad','Blocked','Slip over 4 weeks, or blocked on a decision or dependency outside the team. Requires escalation.'],['warn','At risk','Milestone slip of 1–4 weeks, or a high risk without committed mitigation. Recovery plan is within the team\'s control.'],['ok','On track','Milestones within 1 week of plan; no unmitigated high risk; dependencies committed.'],['done','Complete','Exit criteria met, value metric baselined, handed to the operating owner.']];

// ---------- Metrics by pillar (Cloud360 style) ----------
const MET={
vm:{q:'Are we fixing exploitable exposure faster than it appears?',health:'ok',owner:'Chris Novak (Security) · eng directors own team SLAs',
 kpis:[['Critical findings past SLA','7','down from 31 in 10 weeks','g'],['High-sev within SLA','91%','target 95%','a'],['MTTR · critical','5.2d','target ≤ 7 days','g'],['KEV exposure','3','internet-facing, patched < 72h',''],['Scan coverage','97%','prod assets in Wiz + Snyk',''],['Auto-remediated','58%','eligible findings, no human touch','g']],
 trend:{t:'Critical findings past SLA',u:'',tgt:5,better:'down',v:gen(16,33,29,3,3).concat(gen(10,28,7,1.2,5))},
 dist:{t:'Where open findings sit by age',s:'Open critical + high findings by days since detection. The long tail is concentrated in two legacy billing services.',r:[['0–7 days',1204],['8–30 days',862],['31–90 days',341],['91–180 days',77],['Over 180 days',19]]},
 tbl:{t:'Accountability by org',s:[4,95,85],c:['Org','Accountable lead','Open crit','Past SLA','High in SLA','Open crit WoW'],r:[['Product Eng','Dana Okafor',18,2,'93%',-4],['Platform & SRE','Tomas Wierzbicki',9,1,'95%',-2],['Growth','Kenji Watanabe',11,4,'81%',1],['Trust & Safety','Imani Brooks',2,0,'97%',0],['IT & Workplace','Sofia Alvarez',2,0,'90%',-1]]},
 ini:['SEC-01','SEC-02'],
 defs:[['Critical findings past SLA','Count of open CVSS ≥ 9.0 or CISA-KEV findings older than 7 days','Wiz, Snyk → Jira','Daily','≤ 5 · 6–15 · > 15','Eng director of owning org'],['High-sev within SLA','High findings closed or open within 30 days ÷ all high findings','Jira SEC project','Weekly','≥ 95% · 85–94% · < 85%','Eng director of owning org'],['MTTR · critical','Median days from detection to verified fix, trailing 30 days','Wiz + Jira','Weekly','≤ 7d · 8–14d · > 14d','Security VM lead'],['Scan coverage','Prod assets with a scan in last 24h ÷ CMDB prod assets','Wiz inventory, CMDB','Daily','≥ 98% · 95–97% · < 95%','Platform']]},
dr:{q:'Could we recover our most critical services after a region loss or ransomware event?',health:'warn',owner:'Farah Haddad (Resilience) · Ade Coker (SRE)',
 kpis:[['Tier-0 with passing DR test','64%','9 of 14 · target 100% by Mar','a'],['Median RTO (tested)','3.1h','target ≤ 4h','g'],['Median RPO (tested)','12m','target ≤ 15m','g'],['Restore test success','94%','target 98%','a'],['Immutable backup coverage','88%','Vault Lock compliance mode',''],['Days since game day','47','next: Mar 26 full-region','']],
 trend:{t:'Weekly restore test success rate',u:'%',tgt:98,better:'up',v:gen(26,80,94,2.5,11)},
 dist:{t:'Where Tier-0/1 services sit on the resilience path',s:'Count of services at their highest DR readiness level. Five Tier-0 services are stuck at L2 until cross-region replication lands.',r:[['L0 No plan',6],['L1 Runbook only',11],['L2 Backups verified',19],['L3 Warm standby',9],['L4 Failover tested',9],['L5 Game-day proven',4]]},
 tbl:{t:'Accountability by org',s:[3,100,70],c:['Org','Accountable lead','Tier-0/1 svcs','DR tested','Restore success','DR tested WoW (pts)'],r:[['Platform & SRE','Ade Coker',22,'70%','97%',2],['Product Eng','Dana Okafor',26,'46%','92%',3],['Growth','Kenji Watanabe',8,'38%','90%',0],['Trust & Safety','Imani Brooks',4,'75%','100%',0],['IT (SaaS backups)','Sofia Alvarez',12,'33%','89%',-1]]},
 ini:['SEC-03','SEC-04'],
 defs:[['Tier-0 with passing DR test','Tier-0 services with a failover test meeting RTO and RPO in the last 90 days ÷ all Tier-0','DR test log, service catalog','Weekly','100% · 70–99% · < 70%','Service owner + SRE'],['Median RTO (tested)','Median minutes from declared failover to green golden signals','Game-day + test records','Per test','≤ 4h · 4–8h · > 8h','SRE lead'],['Restore success','Successful automated restores ÷ attempted, trailing 4 weeks','AWS Backup restore testing','Weekly','≥ 98% · 93–97% · < 93%','Data store owner'],['Immutable coverage','Prod data stores in a locked backup vault ÷ prod data stores','AWS Backup, CMDB','Weekly','≥ 95% · 80–94% · < 80%','Platform']]},
iac:{q:'Is every infrastructure change defined in code and checked before it ships?',health:'ok',owner:'Jonah Reyes (Cloud Security) · Tomas Wierzbicki (Platform)',
 kpis:[['Resources managed in IaC','86%','target 95% · was 61%','g'],['Policies enforced','142','62 in hard-fail mode',''],['Risky changes blocked','1,240','this quarter, pre-merge','g'],['Drift events / week','14','down from 61',''],['Orgs without console write','3 of 5','target 5 by May','a'],['Policy false-positive rate','4.1%','bar < 5%','']],
 trend:{t:'Cloud resources managed in Terraform',u:'%',tgt:95,better:'up',v:gen(26,61,86,1.2,21)},
 dist:{t:'Where AWS accounts sit on the IaC adoption path',s:'138 accounts at their highest level reached. Most are policy-guarded; the unmanaged tail is data-platform sandboxes.',r:[['L0 Unmanaged',7],['L1 Inventoried',12],['L2 Partially in IaC',18],['L3 Fully in IaC',34],['L4 Policy-guarded',41],['L5 Drift-free, no ClickOps',26]]},
 tbl:{t:'Accountability by org',s:[3,95,80],c:['Org','Accountable lead','Accounts','In IaC','Blocked (QTD)','In IaC WoW (pts)'],r:[['Platform & SRE','Tomas Wierzbicki',41,'96%',388,1],['Product Eng','Dana Okafor',64,'84%',702,2],['Data Platform','Dana Okafor',19,'61%',96,4],['Growth','Kenji Watanabe',9,'88%',41,0],['Security','Elena Park',5,'100%',13,0]]},
 ini:['SEC-05','SEC-06'],
 defs:[['Resources managed in IaC','Resources with a Terraform state owner ÷ all resources in AWS Config','AWS Config, TFC state','Daily','≥ 95% · 80–94% · < 80%','Account owner'],['Risky changes blocked','Plans failing a hard-fail policy before apply','TFC Sentinel, conftest','Weekly','Trend only','Cloud Security'],['Drift events / week','Resources changed outside Terraform detected by hourly scan','Drift detector','Weekly','≤ 10 · 11–30 · > 30','Account owner'],['Policy false-positive rate','Exceptions granted as "policy wrong" ÷ policy failures','Exception tracker','Monthly','< 5% · 5–10% · > 10%','Cloud Security']]},
iam:{q:'Can a stolen password or a standing admin role still hurt us?',health:'warn',owner:'Leah Stein (IAM) · Sofia Alvarez (IT) · Imani Brooks (T&S)',
 kpis:[['Phishing-resistant MFA','74%','workforce · target 100% Jan','g'],['Standing prod admins','112','target 0 · blocked on PAM','r'],['JIT adoption','41%','of privileged sessions','a'],['Access reviews on time','96%','Q2 certification',''],['Orphaned accounts','9','auto-disabled < 24h',''],['Customer ATO / 100k logins','2.7','down from 4.6','g']],
 trend:{t:'Workforce on phishing-resistant MFA',u:'%',tgt:100,better:'up',v:gen(26,18,74,1.5,31)},
 dist:{t:'Workforce by strongest authentication factor',s:'4,120 workforce identities. SMS and TOTP remain only for Support contractors scheduled to enroll in December.',r:[['Hardware key (FIDO2)',640],['Passkey / FastPass',2410],['Push MFA',820],['TOTP',210],['SMS',40]]},
 tbl:{t:'Accountability by org',s:[3,95,75],c:['Org','Accountable lead','People','Phish-resistant','Standing admins','Phish-resistant WoW (pts)'],r:[['Engineering','Dana Okafor',1480,'98%',96,0],['Customer Support','Sofia Alvarez',1120,'41%',0,6],['Finance & G&A','Sofia Alvarez',610,'92%',4,1],['Trust & Safety','Imani Brooks',210,'88%',12,2],['Contractors','Sofia Alvarez',700,'38%',0,5]]},
 ini:['SEC-07','SEC-08','SEC-09','SEC-14'],
 defs:[['Phishing-resistant MFA','Active workforce identities whose only allowed factors are FIDO2 / passkey ÷ active identities','Okta','Daily','≥ 95% · 75–94% · < 75%','Dir, IT'],['Standing prod admins','Humans with persistent admin to any prod account or cluster','IAM Access Analyzer, Okta groups','Weekly','0 · 1–25 · > 25','Dir, Platform'],['JIT adoption','Privileged sessions via time-boxed elevation ÷ all privileged sessions','PAM / CloudTrail','Weekly','≥ 90% · 50–89% · < 50%','IAM lead'],['Customer ATO rate','Confirmed account takeovers per 100k successful logins','T&S case system','Weekly','≤ 2 · 2–4 · > 4','Head of T&S']]},
data:{q:'Do we know where sensitive data lives, and is it protected wherever it goes?',health:'ok',owner:'Raj Patel (Data Security) · Owen Gallagher (Privacy)',
 kpis:[['Stores owned + classified','68%','target 90% · was 22%','g'],['DLP coverage','72%','of egress channels',''],['Prod PII in non-prod','0','4 copies purged in Q2','g'],['Encrypted at rest','99.2%','2 legacy volumes remain',''],['Customers on BYOK','27','$3.4M pipeline cites BYOK','g'],['DSAR on time','100%','30-day regulatory clock','']],
 trend:{t:'Data stores with owner + classification',u:'%',tgt:90,better:'up',v:gen(26,22,68,1.4,41)},
 dist:{t:'Data stores by classification',s:'2,940 stores discovered. The unclassified tail is warehouse schemas scheduled for Q3.',r:[['Restricted',214],['Confidential',588],['Internal',1102],['Public',96],['Unclassified',940]]},
 tbl:{t:'Accountability by org',s:[3,90,60],c:['Org','Accountable lead','Stores','Classified','DLP findings','Classified WoW (pts)'],r:[['Product Eng','Dana Okafor',1210,'74%',18,2],['Data Platform','Dana Okafor',940,'49%',31,5],['Growth','Kenji Watanabe',320,'81%',9,1],['IT (SaaS)','Sofia Alvarez',390,'77%',44,3],['Trust & Safety','Imani Brooks',80,'95%',2,0]]},
 ini:['SEC-10','SEC-11'],
 defs:[['Stores owned + classified','Data stores with a named owner and classification label ÷ discovered stores','Macie, custom scanners, catalog','Weekly','≥ 90% · 60–89% · < 60%','Data store owner'],['DLP coverage','Egress channels with DLP in monitor or block ÷ inventoried channels','DLP console','Monthly','≥ 90% · 70–89% · < 70%','Data Security'],['Prod PII in non-prod','Confirmed copies of production customer PII outside prod','Scanners + attestations','Weekly','0 · 1–2 · > 2','Eng director'],['Customers on BYOK','Enterprise tenants with customer-managed keys active','KMS + billing','Monthly','Trend vs plan','Product']]},
net:{q:'Is access based on identity and device, not on being inside the network?',health:'ok',owner:'Mei Lin (Network Security) · Sofia Alvarez (IT) · Ade Coker (SRE)',
 kpis:[['Users off VPN','63%','VPN retired Mar 31','g'],['Apps behind identity proxy','214','of 290 internal apps',''],['STRICT mTLS traffic','58%','east-west · was 12%','g'],['Tier-0 egress allowlisted','71%','namespaces',''],['Unprotected public endpoints','14','down from 46','a'],['WAF coverage','93%','internet-facing hosts','']],
 trend:{t:'East-west traffic on STRICT mTLS',u:'%',tgt:90,better:'up',v:gen(26,12,58,1.5,51,8)},
 dist:{t:'Internal apps by access path',s:'290 internal apps. The VPN-only set is mostly legacy finance tools moving with the G&A cutover in January.',r:[['Identity proxy only',192],['Proxy + VPN (migrating)',22],['VPN only',54],['Public SaaS w/ SSO',22]]},
 tbl:{t:'Accountability by org',s:[3,90,50],c:['Org','Accountable lead','Apps','Off VPN','Public endpoints','Off VPN WoW (pts)'],r:[['Product Eng','Dana Okafor',96,'78%',6,3],['Platform & SRE','Ade Coker',58,'86%',2,2],['IT & Workplace','Sofia Alvarez',88,'52%',3,4],['Finance & G&A','Sofia Alvarez',31,'19%',2,1],['Growth','Kenji Watanabe',17,'71%',1,0]]},
 ini:['SEC-12','SEC-13'],
 defs:[['Users off VPN','Active users with no VPN session in 14 days ÷ active users','VPN + IdP logs','Weekly','≥ 90% · 50–89% · < 50%','Dir, IT'],['STRICT mTLS traffic','Service-to-service requests over STRICT mTLS ÷ all mesh requests','Istio telemetry','Daily','≥ 90% · 50–89% · < 50%','Platform'],['Unprotected public endpoints','Internet-facing hosts without WAF or identity proxy','Attack-surface scanner','Daily','0 · 1–10 · > 10','Service owner'],['Tier-0 egress allowlisted','Tier-0 namespaces with default-deny egress ÷ Tier-0 namespaces','Network policy audit','Weekly','100% · 70–99% · < 70%','Network Security']]}
};
const PROGHEALTH=[['Milestones on time','86%','37 of 43 due this FY','g'],['Dependencies committed','79%','11 of 14 have a date','a'],['Risks with owner + mitigation','100%','12 open · 3 high',''],['Decision cycle time','6 days','median, request → decided','g'],['Escalation time to resolve','4.5 days','L2+ median, target ≤ 5','g'],['Status freshness','100%','all 14 updated in 7 days','']];

// ---------- AI utilization ----------
const AIWF=[
{n:'Security intake triage',a:'Program ops',stage:'Adopted',mode:'AI draft + human review',b:'2.4 days',af:'4 hours',hrs:9,acc:93,gate:[1,1,1,1,1,1,1,1,1]},
{n:'Weekly status synthesis → exec digest',a:'Program ops',stage:'Adopted',mode:'AI draft + human review',b:'6 h / week',af:'1.5 h / week',hrs:4.5,acc:88,gate:[1,1,1,1,1,1,1,1,1]},
{n:'Action & decision extraction (meetings)',a:'Program ops',stage:'Adopted',mode:'AI-populated, owner confirms',b:'45 min / mtg',af:'5 min / mtg',hrs:3.5,acc:93,gate:[1,1,1,1,1,1,1,1,1]},
{n:'Vulnerability dedupe & owner routing',a:'Vuln mgmt',stage:'Adopted',mode:'AI-populated',b:'3 days',af:'20 min',hrs:6,acc:96,gate:[1,1,1,1,1,1,1,1,1]},
{n:'Phishing report triage',a:'Security ops',stage:'Adopted',mode:'AI-populated, human on escalate',b:'38 min',af:'4 min',hrs:5,acc:97,gate:[1,1,1,1,1,1,1,1,1]},
{n:'Risk & dependency signal tracking',a:'Program ops',stage:'Validated',mode:'AI flags, human dispositions',b:'found at status mtg',af:'6.3 days earlier',hrs:2,acc:71,gate:[1,1,1,1,1,1,1,1,2]},
{n:'Threat intel → asset exposure match',a:'Threat mitigation',stage:'Validated',mode:'AI flags, human approves patch path',b:'2 days',af:'3 hours',hrs:1.5,acc:90,gate:[1,1,1,1,1,1,1,2,1]},
{n:'RCA first draft',a:'Incident mgmt',stage:'Pilot',mode:'AI draft + human analysis',b:'5 hours',af:'2 hours',hrs:1,acc:79,gate:[1,1,1,1,0,2,1,1,2]},
{n:'Access review anomaly detection',a:'IAM',stage:'Pilot',mode:'AI flags, human decides',b:'manual sample',af:'100% scored',hrs:0.5,acc:74,gate:[1,2,1,1,0,1,1,2,2]},
{n:'Policy & standards Q&A',a:'GRC',stage:'Pilot',mode:'AI answers with citations',b:'1 day reply',af:'instant',hrs:0.5,acc:86,gate:[1,1,1,1,0,0,1,1,2]},
{n:'Design review pre-screen',a:'AppSec',stage:'Candidate',mode:'Proposed: AI draft + human review',b:'9 days queue',af:'—',hrs:0,acc:null,gate:[2,2,1,2,0,0,2,2,2]},
{n:'Audit evidence collection',a:'GRC',stage:'Candidate',mode:'Proposed: AI-populated',b:'3 weeks / audit',af:'—',hrs:0,acc:null,gate:[2,2,1,2,0,0,2,2,2]}];
const GATES=['Data class approved','PII & secrets redaction','Approved model / vendor','Human-in-loop defined','Eval ≥ 90% on golden set','Prompt-injection test','Audit logging','Assumptions & limits doc','GRC / Privacy sign-off'];
const AIHRS=gen(26,0,33.5,1.2,61,3);
const WEEKLAB=(()=>{const e=new Date(2026,10,29);return Array.from({length:26},(_,i)=>{const d=new Date(e);d.setDate(d.getDate()-7*(25-i));return d.toLocaleDateString('en-US',{month:'short',day:'numeric'})})})();
Object.values(MET).forEach(m=>m.trend.labels=WEEKLAB);let AILAB=WEEKLAB;
const DATACLASS=[
['Restricted','Customer PII, credentials, unreleased vuln exploits, legal privileged material','Self-hosted model in Security VPC only — or not at all','Blocked at the gateway by DLP; exceptions need CISO + Privacy approval and expire in 90 days'],
['Confidential','Vuln details, architecture, incident timelines, employee names','Enterprise LLM gateway, Security-approved workflows only','Auto-redaction of secrets/keys, need-to-know scopes, human review before sharing outside Security'],
['Internal','Jira status, roadmaps, meeting notes, RAID log','Enterprise LLM gateway (zero retention, no training)','SSO, prompt + output logging, 30-day log retention'],
['Public','Docs, marketing, published advisories','Any approved AI tool','None beyond standard use policy']];
const LIMITS=[
['Status synthesis reads only tickets and threads updated in the last 14 days.','Stale epics are flagged as "no recent signal", never summarized as on track.'],
['Signal model has no access to DMs, HR or Legal-privileged channels.','Some risks will only surface through people — the weekly 1:1 rhythm stays.'],
['Signals with confidence < 0.60 are never posted automatically.','They queue for TPM triage; 22% of queued signals are later accepted.'],
['AI never accepts risk, approves exceptions or closes escalations.','Those are DACE approver actions, logged with a named human.'],
['Accuracy is measured on a 200-item golden set refreshed each quarter.','Scores can drift between refreshes; spot checks of 10% of weekly outputs cover the gap.'],
['Vendor-embedded AI features (ticketing, chat) are off by default.','Each is enabled only after passing the same nine gates.']];
const VALID=[['Human acceptance rate','89%','outputs used with light or no edits'],['Material corrections','6.8%','outputs where a fact or status was changed'],['Fabrication catches / 100 outputs','0.9','down from 3.1 at pilot start'],['Mis-routed escalations','0','since owner lookup moved to the service catalog']];

// ---------- owning teams (filterable across the app) ----------
const TEAMS=['Growth','Mobile','Search','Ads','Front End Platform','Front Door Experience','Data Eng','Data Science','MLL','Platform & SRE','Trust & Safety','IT & Workplace','Security Eng','Legal & Privacy'];
const SAMPLE_TODAY='2026-12-03';
{const t={'SEC-01':['Growth','Search','Ads','Mobile','Front End Platform'],'SEC-02':['Platform & SRE','Search','Ads','Data Eng'],'SEC-03':['Platform & SRE','Data Eng'],'SEC-04':['Platform & SRE','IT & Workplace'],'SEC-05':['Platform & SRE','Data Eng','MLL'],'SEC-06':['Platform & SRE','Data Eng','Data Science'],'SEC-07':['IT & Workplace'],'SEC-08':['Platform & SRE','Security Eng'],'SEC-09':['Front Door Experience','Growth','Trust & Safety','Mobile'],'SEC-10':['Data Eng','Data Science','MLL','IT & Workplace'],'SEC-11':['Front Door Experience','Data Eng','Growth'],'SEC-12':['IT & Workplace','Front End Platform'],'SEC-13':['Platform & SRE','Search','Ads'],'SEC-14':['Security Eng','Platform & SRE','Front End Platform']};INI.forEach(x=>x.teams=t[x.id]||[]);
 const r={'R-01':'Platform & SRE','R-02':'Security Eng','R-03':'Platform & SRE','R-04':'Growth','R-05':'Data Eng','R-06':'Front Door Experience','R-07':'Growth','R-08':'Platform & SRE','R-09':'Platform & SRE','R-10':'Front End Platform','R-11':'Security Eng','R-12':'Security Eng'};RAID.forEach(x=>x.team=r[x.id]||'');
 const d={'D-01':'Platform & SRE','D-02':'Growth','D-03':'Platform & SRE','D-04':'Front End Platform','D-05':'Legal & Privacy','D-06':'Data Eng','D-07':'Legal & Privacy','D-08':'Growth','D-09':'Trust & Safety','D-10':'IT & Workplace','D-11':'Front Door Experience','D-12':'IT & Workplace','D-13':'Platform & SRE','D-14':'Security Eng'};DEPS.forEach(x=>x.team=d[x.id]||'');
 const c={'DEC-01':['vm','Security Eng'],'DEC-02':['iac','Platform & SRE'],'DEC-03':['iam','IT & Workplace'],'DEC-04':['net','Platform & SRE'],'DEC-05':['iam','Growth'],'DEC-06':['vm','Platform & SRE'],'DEC-07':['iam','Security Eng']};DECISIONS.forEach(x=>{x.pillar=(c[x.id]||[])[0]||'';x.team=(c[x.id]||[])[1]||''});}

// ---------- Security Items ----------
// Inbound security review requests from product teams. stage: New | Triage | In review | Changes requested | Blocked | Approved
const REVIEWS=[
{id:'SR-1041',title:'Ads conversion API: third-party pixel data sharing',team:'Ads',pillar:'data',type:'Privacy & data flow review',pri:'P0',stage:'Blocked',sub:'2026-11-10',launch:'2026-12-15',reviewer:'Raj Patel',sla:10,first:1,tier:'High',note:'Waiting on vendor DPA; launch at risk. Interim: server-side events only.',triage:'AI triage: shares customer identifiers with a third party → P0. Confirmed by Raj Patel.'},
{id:'SR-1061',title:'Pricing page A/B test with new payment iframe',team:'Growth',pillar:'data',type:'Launch review (PCI scope)',pri:'P1',stage:'Blocked',sub:'2026-11-21',launch:'2026-12-10',reviewer:'Chris Novak',sla:10,first:2,tier:'High',note:'Blocked on PCI scope decision for the iframe host; GRC ruling due Dec 5.',triage:'AI triage: payment surface change → PCI scope check. Confirmed.'},
{id:'SR-1053',title:'Snowflake → BigQuery migration of customer events',team:'Data Eng',pillar:'data',type:'Data access review',pri:'P1',stage:'In review',sub:'2026-11-16',launch:'2027-02-15',reviewer:'Raj Patel',sla:10,first:2,tier:'High',note:'Past SLA: reviewer split across 3 data reviews. Asked Data Security to add a second reviewer.',triage:'AI triage: bulk customer data movement → P1.'},
{id:'SR-1059',title:'Public search API rate limits and auth',team:'Search',pillar:'net',type:'Design review',pri:'P2',stage:'In review',sub:'2026-11-14',launch:'2027-01-30',reviewer:'Mei Lin',sla:10,first:3,tier:'Medium',note:'Past SLA; waiting on traffic model from Search.',triage:'AI triage: internet-facing API → P2.'},
{id:'SR-1047',title:'Semantic search on customer documents (vector index)',team:'Search',pillar:'data',type:'Threat model',pri:'P1',stage:'Changes requested',sub:'2026-11-12',launch:'2026-12-18',reviewer:'Raj Patel',sla:10,first:3,tier:'High',note:'Per-tenant index isolation required before launch; Search re-submitting Dec 5.',triage:'AI triage: cross-tenant data in one index → P1.'},
{id:'SR-1055',title:'Experimentation platform access to raw PII',team:'Data Science',pillar:'data',type:'Data access review',pri:'P2',stage:'Changes requested',sub:'2026-11-19',launch:'2027-01-15',reviewer:'Raj Patel',sla:10,first:2,tier:'Medium',note:'Use tokenized IDs instead of raw email; resubmission expected.',triage:'AI triage: PII in analytics → P2.'},
{id:'SR-1049',title:'LLM support-agent assistant with ticket history access',team:'MLL',pillar:'data',type:'AI / LLM security review',pri:'P0',stage:'In review',sub:'2026-11-27',launch:'2027-01-12',reviewer:'Elena Park',sla:10,first:1,tier:'High',note:'Prompt-injection test and data-class gate in progress (AI governance gates 4–6).',triage:'AI triage: model reads customer tickets → P0. Confirmed by Elena Park.'},
{id:'SR-1044',title:'iOS passkey login for customers',team:'Mobile',pillar:'iam',type:'Design review',pri:'P1',stage:'In review',sub:'2026-11-25',launch:'2027-01-20',reviewer:'Leah Stein',sla:10,first:2,tier:'Medium',note:'Aligns with SEC-09 passkeys milestone.',triage:'AI triage: auth change → P1.'},
{id:'SR-1050',title:'New signup flow with social login',team:'Front Door Experience',pillar:'iam',type:'Design review',pri:'P1',stage:'In review',sub:'2026-11-24',launch:'2027-01-08',reviewer:'Leah Stein',sla:10,first:1,tier:'Medium',note:'Account-linking abuse cases under review with T&S.',triage:'AI triage: new identity provider → P1.'},
{id:'SR-1060',title:'Account recovery via support agents',team:'Trust & Safety',pillar:'iam',type:'Design review',pri:'P1',stage:'In review',sub:'2026-11-26',launch:'2027-01-22',reviewer:'Leah Stein',sla:10,first:1,tier:'High',note:'Social-engineering controls and agent step-up being designed.',triage:'AI triage: ATO vector → P1.'},
{id:'SR-1052',title:'Referral program reward payouts',team:'Growth',pillar:'iam',type:'Fraud & abuse review',pri:'P1',stage:'Triage',sub:'2026-11-30',launch:'2027-01-30',reviewer:'Imani Brooks',sla:10,first:1,tier:'Medium',note:'Scoping with T&S fraud team.',triage:'AI triage: payout abuse risk → P1.'},
{id:'SR-1062',title:'Model training on customer content: opt-out enforcement',team:'MLL',pillar:'data',type:'Privacy & data flow review',pri:'P0',stage:'Triage',sub:'2026-12-02',launch:'2027-02-01',reviewer:'Owen Gallagher',sla:10,first:null,tier:'High',note:'Privacy + Security joint review; kickoff Dec 4.',triage:'AI triage: customer content used for training → P0. Pending human confirm.'},
{id:'SR-1057',title:'Ad-serving edge workers on new CDN',team:'Ads',pillar:'net',type:'Pen test request',pri:'P2',stage:'New',sub:'2026-12-01',launch:'2027-02-20',reviewer:'Unassigned',sla:10,first:null,tier:'Medium',note:'Awaiting assignment at Thursday intake.',triage:'AI triage: new edge surface → P2.'},
{id:'SR-1058',title:'Android SDK update: new analytics vendor',team:'Mobile',pillar:'vm',type:'Third-party vendor review',pri:'P2',stage:'New',sub:'2026-12-02',launch:'2027-01-31',reviewer:'Unassigned',sla:10,first:null,tier:'Low',note:'Vendor questionnaire sent.',triage:'AI triage: new SDK in app binary → P2.'},
{id:'SR-1054',title:'CSP rollout and third-party script allowlist',team:'Front End Platform',pillar:'net',type:'Design review',pri:'P2',stage:'Approved',sub:'2026-11-02',launch:'2026-11-30',reviewer:'Mei Lin',sla:10,first:1,tier:'Medium',note:'Approved with report-only week first. Supports PCI 6.4.3 (AUD-04).',triage:'AI triage: P2.'},
{id:'SR-1056',title:'New us-west-2 Kubernetes cluster baseline',team:'Platform & SRE',pillar:'iac',type:'Infrastructure / IaC review',pri:'P1',stage:'Approved',sub:'2026-11-05',launch:'2026-11-20',reviewer:'Jonah Reyes',sla:10,first:1,tier:'Medium',note:'Approved; all policies in hard-fail.',triage:'AI triage: P1.'},
{id:'SR-1063',title:'New HR system SSO + SCIM',team:'IT & Workplace',pillar:'iam',type:'Third-party vendor review',pri:'P3',stage:'Approved',sub:'2026-11-09',launch:'2026-12-01',reviewer:'Sofia Alvarez',sla:10,first:2,tier:'Low',note:'Approved; SCIM deprovisioning tested.',triage:'AI triage: P3.'}];

// Open findings from audits and assessments. status: Open | In remediation | Pending validation | Closed | Risk accepted
const AUDIT=[
{id:'AUD-09',src:'Pen test · Sep 2026',ctl:'OWASP A01',title:'IDOR on billing invoice export endpoint',sev:'Critical',pillar:'vm',team:'Growth',owner:'Kenji Watanabe',opened:'2026-10-02',due:'2026-11-01',status:'In remediation',pct:60,plan:'Authorization check added behind flag; full rollout blocked on legacy billing regression suite (D-02).',ini:'SEC-01'},
{id:'AUD-03',src:'SOC 2 Type II · FY26',ctl:'CC6.2',title:'Quarterly access reviews incomplete for 3 SaaS apps',sev:'Medium',pillar:'iam',team:'IT & Workplace',owner:'Sofia Alvarez',opened:'2026-04-15',due:'2026-11-30',status:'In remediation',pct:85,plan:'2 of 3 apps certified; last app (finance tool) owner on leave, delegate assigned.',ini:''},
{id:'AUD-04',src:'PCI DSS 4.0',ctl:'Req 6.4.3',title:'Payment page script inventory and integrity not enforced',sev:'Critical',pillar:'net',team:'Front End Platform',owner:'Mei Lin',opened:'2026-09-20',due:'2026-12-15',status:'In remediation',pct:70,plan:'CSP approved (SR-1054); SRI hashes for 4 remaining scripts this sprint.',ini:'SEC-12'},
{id:'AUD-14',src:'PCI DSS 4.0',ctl:'Req 11.3.2',title:'Quarterly external ASV scan failed on legacy billing host',sev:'High',pillar:'vm',team:'Growth',owner:'Chris Novak',opened:'2026-11-10',due:'2026-12-08',status:'Open',pct:20,plan:'Patch TLS config and retire 2 exposed ports; rescan booked Dec 7.',ini:'SEC-01'},
{id:'AUD-10',src:'Pen test · Sep 2026',ctl:'OWASP A07',title:'Session tokens not invalidated on password change (mobile)',sev:'High',pillar:'iam',team:'Mobile',owner:'Leah Stein',opened:'2026-10-02',due:'2026-12-12',status:'In remediation',pct:40,plan:'Server-side token revocation list; app release 7.42 on Dec 10.',ini:'SEC-09'},
{id:'AUD-01',src:'SOC 2 Type II · FY26',ctl:'CC6.1',title:'Standing privileged access to production not time-bound',sev:'High',pillar:'iam',team:'Platform & SRE',owner:'Leah Stein',opened:'2026-04-15',due:'2027-03-31',status:'In remediation',pct:35,plan:'JIT PAM (SEC-08); interim IAM Identity Center time-boxed permission sets by Jan 15.',ini:'SEC-08'},
{id:'AUD-02',src:'SOC 2 Type II · FY26',ctl:'A1.3',title:'DR restore not tested for all Tier-0 systems',sev:'High',pillar:'dr',team:'Platform & SRE',owner:'Farah Haddad',opened:'2026-04-15',due:'2027-03-26',status:'In remediation',pct:64,plan:'9 of 14 Tier-0 tested; remaining 5 after PG16 replication (SEC-03).',ini:'SEC-03'},
{id:'AUD-05',src:'PCI DSS 4.0',ctl:'Req 8.4.2',title:'MFA not enforced for all access into the CDE',sev:'High',pillar:'iam',team:'IT & Workplace',owner:'Leah Stein',opened:'2026-09-20',due:'2026-12-18',status:'In remediation',pct:90,plan:'Hardware keys for CDE admins enrolled; 6 service desk accounts left.',ini:'SEC-07'},
{id:'AUD-13',src:'Internal audit · Q2',ctl:'DS-04',title:'Customer data exports lack DLP in Data Science notebooks',sev:'High',pillar:'data',team:'Data Science',owner:'Raj Patel',opened:'2026-08-01',due:'2027-01-30',status:'In remediation',pct:30,plan:'Notebook egress through DLP proxy; tokenized datasets (SR-1055).',ini:'SEC-10'},
{id:'AUD-06',src:'ISO 27001 surveillance',ctl:'A.8.9',title:'Configuration drift outside IaC in data-platform accounts',sev:'Medium',pillar:'iac',team:'Data Eng',owner:'Jonah Reyes',opened:'2026-07-10',due:'2027-02-12',status:'In remediation',pct:55,plan:'Import 2,300 resources to Terraform (D-06); hourly drift PRs live.',ini:'SEC-06'},
{id:'AUD-07',src:'ISO 27001 surveillance',ctl:'A.5.23',title:'Cloud service inventory missing owners for 31 SaaS tools',sev:'Low',pillar:'data',team:'IT & Workplace',owner:'Sofia Alvarez',opened:'2026-07-10',due:'2027-01-31',status:'Open',pct:10,plan:'Owner attestation campaign in January.',ini:''},
{id:'AUD-11',src:'Pen test · Sep 2026',ctl:'OWASP A05',title:'Verbose errors leak stack traces on search API',sev:'Low',pillar:'vm',team:'Search',owner:'Chris Novak',opened:'2026-10-02',due:'2027-01-15',status:'Open',pct:0,plan:'Generic error handler in API gateway.',ini:''},
{id:'AUD-08',src:'Internal audit · Q2',ctl:'VM-07',title:'Vulnerability exceptions approved without expiry',sev:'Medium',pillar:'vm',team:'Security Eng',owner:'Chris Novak',opened:'2026-06-30',due:'2026-11-15',status:'Pending validation',pct:100,plan:'Expire-by-default exceptions shipped; auditor evidence pack sent Nov 14.',ini:'SEC-01'},
{id:'AUD-12',src:'SOC 2 Type II · FY26',ctl:'CC8.1',title:'Emergency changes missing post-approval (4 of 25 samples)',sev:'Medium',pillar:'iac',team:'Platform & SRE',owner:'Ade Coker',opened:'2026-04-15',due:'2026-10-31',status:'Closed',pct:100,plan:'Break-glass changes now open a post-approval ticket automatically.',ini:'SEC-05'}];

// Corrective actions from incident RCAs
const RCA=[
{id:'RCA-052-1',inc:'INC-2026-052',incT:'Ads reporting job exposed other advertisers’ campaign stats',isev:'Sev-2',title:'Tenant-isolation tests in Ads reporting CI',sev:'High',pillar:'data',team:'Ads',owner:'Ads Eng lead',opened:'2026-11-14',due:'2026-11-28',status:'In remediation',pct:80,plan:'Test suite merged; 2 legacy jobs still bypass it.',ini:''},
{id:'RCA-031-3',inc:'INC-2026-031',incT:'Customer data exposed via misconfigured public S3 bucket',isev:'Sev-1',title:'Classify and tag all export buckets; DLP on export path',sev:'High',pillar:'data',team:'Data Eng',owner:'Raj Patel',opened:'2026-08-28',due:'2026-11-30',status:'In remediation',pct:70,plan:'61 of 88 buckets classified; DLP on export path in monitor mode.',ini:'SEC-10'},
{id:'RCA-049-1',inc:'INC-2026-049',incT:'us-east-1 degradation; failover took 6h 40m',isev:'Sev-1',title:'Automate DNS failover runbook for Tier-0',sev:'Critical',pillar:'dr',team:'Platform & SRE',owner:'Farah Haddad',opened:'2026-11-04',due:'2026-12-05',status:'In remediation',pct:55,plan:'Automation built for 6 of 14 services; game-day validation pending.',ini:'SEC-03'},
{id:'RCA-038-2',inc:'INC-2026-038',incT:'Credential-stuffing wave: 1,400 account takeovers',isev:'Sev-2',title:'Rate-limit login and reset by device fingerprint',sev:'High',pillar:'iam',team:'Trust & Safety',owner:'Imani Brooks',opened:'2026-10-01',due:'2026-12-12',status:'In remediation',pct:60,plan:'Login limits live; password-reset limits in canary.',ini:'SEC-09'},
{id:'RCA-055-1',inc:'INC-2026-055',incT:'Feature store served stale fraud-model features for 9h',isev:'Sev-2',title:'Freshness SLO and alerting on fraud features',sev:'High',pillar:'data',team:'MLL',owner:'MLL Eng lead',opened:'2026-11-27',due:'2026-12-16',status:'In remediation',pct:40,plan:'SLO defined; alerting wired to fraud on-call this week.',ini:''},
{id:'RCA-044-3',inc:'INC-2026-044',incT:'Leaked CI token used to read private repos',isev:'Sev-2',title:'Least-privilege scopes for CI service accounts',sev:'High',pillar:'iam',team:'Platform & SRE',owner:'Jonah Reyes',opened:'2026-10-14',due:'2026-12-20',status:'In remediation',pct:50,plan:'Scopes cut for 120 of 240 pipelines.',ini:'SEC-08'},
{id:'RCA-049-2',inc:'INC-2026-049',incT:'us-east-1 degradation; failover took 6h 40m',isev:'Sev-1',title:'Cross-region replication for orders + billing DBs',sev:'Critical',pillar:'dr',team:'Data Eng',owner:'Ade Coker',opened:'2026-11-04',due:'2027-01-31',status:'In remediation',pct:30,plan:'Tracks with PG16 upgrade (D-01, R-01).',ini:'SEC-03'},
{id:'RCA-038-3',inc:'INC-2026-038',incT:'Credential-stuffing wave: 1,400 account takeovers',isev:'Sev-2',title:'Breached-password screening on signup and reset',sev:'Medium',pillar:'iam',team:'Growth',owner:'Kenji Watanabe',opened:'2026-10-01',due:'2027-01-15',status:'Open',pct:15,plan:'k-anonymity API integration designed.',ini:'SEC-09'},
{id:'RCA-052-2',inc:'INC-2026-052',incT:'Ads reporting job exposed other advertisers’ campaign stats',isev:'Sev-2',title:'Row-level security on shared reporting warehouse',sev:'High',pillar:'data',team:'Data Eng',owner:'Raj Patel',opened:'2026-11-14',due:'2027-01-20',status:'Open',pct:20,plan:'Policy design reviewed; rollout per dataset.',ini:'SEC-10'},
{id:'RCA-049-3',inc:'INC-2026-049',incT:'us-east-1 degradation; failover took 6h 40m',isev:'Sev-1',title:'Quarterly failover game days for Tier-0',sev:'Medium',pillar:'dr',team:'Platform & SRE',owner:'Farah Haddad',opened:'2026-11-04',due:'2027-03-26',status:'Open',pct:10,plan:'First full-region game day Mar 26.',ini:'SEC-03'},
{id:'RCA-031-1',inc:'INC-2026-031',incT:'Customer data exposed via misconfigured public S3 bucket',isev:'Sev-1',title:'Block public S3 ACLs org-wide via SCP',sev:'Critical',pillar:'iac',team:'Platform & SRE',owner:'Jonah Reyes',opened:'2026-08-28',due:'2026-09-15',status:'Closed',pct:100,plan:'SCP applied to all 5 AWS orgs.',ini:'SEC-05'},
{id:'RCA-031-2',inc:'INC-2026-031',incT:'Customer data exposed via misconfigured public S3 bucket',isev:'Sev-1',title:'Hard-fail policy for public buckets in Terraform CI',sev:'High',pillar:'iac',team:'Platform & SRE',owner:'Jonah Reyes',opened:'2026-08-28',due:'2026-10-01',status:'Closed',pct:100,plan:'Policy in hard-fail since Sep 30.',ini:'SEC-05'},
{id:'RCA-038-1',inc:'INC-2026-038',incT:'Credential-stuffing wave: 1,400 account takeovers',isev:'Sev-2',title:'Risk-based step-up auth at login',sev:'High',pillar:'iam',team:'Front Door Experience',owner:'Leah Stein',opened:'2026-10-01',due:'2026-10-16',status:'Closed',pct:100,plan:'Live for all logins (SEC-09).',ini:'SEC-09'},
{id:'RCA-044-1',inc:'INC-2026-044',incT:'Leaked CI token used to read private repos',isev:'Sev-2',title:'Rotate CI tokens; move to OIDC short-lived credentials',sev:'Critical',pillar:'iam',team:'Platform & SRE',owner:'Jonah Reyes',opened:'2026-10-14',due:'2026-11-06',status:'Closed',pct:100,plan:'All long-lived CI tokens revoked.',ini:'SEC-14'},
{id:'RCA-044-2',inc:'INC-2026-044',incT:'Leaked CI token used to read private repos',isev:'Sev-2',title:'Secret-scanning push protection on all repos',sev:'High',pillar:'vm',team:'Security Eng',owner:'Chris Novak',opened:'2026-10-14',due:'2026-10-30',status:'Closed',pct:100,plan:'Enabled org-wide.',ini:'SEC-14'},
{id:'RCA-052-3',inc:'INC-2026-052',incT:'Ads reporting job exposed other advertisers’ campaign stats',isev:'Sev-2',title:'Customer notification and regulator assessment',sev:'High',pillar:'data',team:'Legal & Privacy',owner:'Owen Gallagher',opened:'2026-11-14',due:'2026-11-21',status:'Closed',pct:100,plan:'12 advertisers notified; no regulator filing required.',ini:''}];
// Open-item burndown (weekly, last 12 weeks)
const SECTREND={audit:[17,17,16,16,15,15,15,14,14,14,13,13],rca:[4,9,9,8,11,10,10,9,11,10,10,10]};
let SECLAB=(()=>{const e=new Date(2026,10,29);return Array.from({length:12},(_,i)=>{const d=new Date(e);d.setDate(d.getDate()-7*(11-i));return d.toLocaleDateString('en-US',{month:'short',day:'numeric'})})})();
