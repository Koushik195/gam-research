// IKS report, part 2b: the market and US policy (Medicare, Medicaid and the 2025 budget law, rural hospitals) and the AI
// question (ambient scribes, autonomous coding: opportunity and deflation). Shared inputs in IKS.ctx.js. As of 30-Sep-2026.
const X = require('./IKS.ctx');
const { C, Q1, n0, n1 } = X;
const px = d => (X.MX.chart.find(r => r[0] === d) || [])[1];

const industry = {
  id: 'industry', nav: 'Market & US policy', kicker: 'Industry', title: 'A huge, under-outsourced market, but IKS\'s clients are squeezed by Washington',
  blocks: [
    { p: '**The market.** The US spends about US$5 trillion a year on healthcare (CY2024), and a large share goes on administration: documentation, coding, billing, claims fights with insurers, prior approvals. IKS quotes Zinnov\'s estimate of a US$260 bn addressable market for the work it does, of which only ~US$34 bn is outsourced today, with the outsourced part growing ~12% a year (CY23-28E) against ~8% for the whole. Providers outsource because their own margins are thin: Medicare physician fees have lagged inflation for two decades, clinical and billing staff are scarce, and insurers deny more claims. Each of those pressures makes outsourcing more attractive, and each also makes clients harder on price.' },
    { p: '**The 2025 budget law (OBBBA, signed 4-Jul-2025).** It cuts federal Medicaid spending by roughly US$0.9-1.0 trillion over ten years (CBO), mainly through work requirements for expansion adults (from end-2026; states may ask for delays to 2028), eligibility checks every six months, and limits on the provider taxes and state-directed payments that many states use to pay hospitals more (phasing in from FY2028). CBO expects about 10 m more uninsured people by 2034. The law also created a US$50 bn Rural Health Transformation Program (FY2026-30) and gave Medicare physicians a one-off 2.5% fee increase for 2026. For IKS the effects run in both directions:' },
    { exhibit: { type: 'table', title: 'US policy: who it hits and what it means for IKS', head: ['Policy', 'Who it hits', 'Effect on IKS'], wide: [1, 2], rows: [
      ['Medicaid cuts and work requirements (OBBBA)', 'Rural and community hospitals with many Medicaid patients: TruBridge\'s ~700-hospital base (~30% rural share, 40%+ in 0-50-bed hospitals)', 'Negative for TruBridge budgets (IT and outsourcing spend); positive for demand for eligibility, billing and collections help as rules get more complex. Net: a headwind to TruBridge growth, which we model flat in FY28E'],
      ['Rural Health Transformation Program (US$50 bn, FY2026-30)', 'Rural hospitals, via states', 'Partial offset; some of it is meant for technology and new care models, which TruBridge sells'],
      ['Medicare physician fee schedule (one-off +2.5% for 2026)', 'Physician groups (IKS\'s legacy clients)', 'Small relief; the long-run squeeze on physician pay continues, which keeps outsourcing attractive but keeps prices tight'],
      ['Medicare Advantage audits, denials, electronic prior-authorisation rules', 'Providers and insurers', 'More work in coding accuracy, denial management and prior authorisation: IKS products'],
      ['Uninsured rise (~10 m by 2034, CBO)', 'All providers (bad debt)', 'More uncompensated care and harder collections: more RCM work, but weaker clients'],
    ], source: 'One Big Beautiful Bill Act (Public Law 119-21, 4-Jul-2025); Congressional Budget Office estimates (2025); TruBridge data from the IKS deal call (24-Apr-2026); GAM' } },
    { p: '**Competition.** Offshore revenue-cycle and documentation specialists (Omega Healthcare, AGS Health, GeBBS, Access Healthcare; listed Sagility; Firstsource\'s healthcare arm), US revenue-cycle firms (R1 RCM, Ensemble, Optum\'s services arm), EHR vendors moving into services and AI (Epic, Oracle Health), and a wave of AI start-ups. IKS differentiates on clinical depth (its staff include ~1,900 clinically trained people), on owning its software and on doing many tasks for one client ("delegate all chores"), rather than on price.' },
    { callout: '**Our view:** the market is big enough that IKS will not run out of room. The policy risk is real but sits mostly in the business IKS just bought: TruBridge\'s rural hospitals are the most Medicaid-dependent part of US healthcare, and the cuts land from late 2026 through 2028, exactly when IKS needs TruBridge to grow and lift margins.' },
  ],
};

const aiq = {
  id: 'ai', nav: 'The AI question', kicker: 'AI', title: 'AI is IKS\'s product, its best margin lever, and the biggest long-run threat to its revenue per task',
  blocks: [
    { p: `**Where AI bites.** Three of IKS's core services are directly in the path of generative AI. (1) Documentation: ambient AI scribes listen to the visit and write the note, replacing the human (often offshore) scribes that built IKS; Abridge, Microsoft and Epic itself are pushing these tools hard. (2) Coding: autonomous coding engines assign billing codes without a human for routine visits. (3) Revenue-cycle tasks: AI agents now draft appeals, check eligibility and chase claims. If clients pay IKS per scribe, per chart or per person, every gain in automation is a price cut waiting to happen.` },
    { p: `**Why IKS may win anyway.** It sells the AI itself (IKS Scribble, autonomous coding, prior-authorisation and patient-access tools; a US patent for its engagement engine) and keeps humans in the loop for the hard cases; it says it has 5 m+ longitudinal patient records to train its own small language models; and it pushes outcome-linked pricing so that automation shows up as margin, not lost revenue. The numbers so far support that: revenue rose ${n1(Q1.inrQoQPct)}% QoQ in Q1FY27 while headcount fell from ${n0(C.profile.employees.mar26)} to ${n0(C.profile.employees.jun26)}, and annualised adjusted EBITDA per employee rose from ₹${X.n1(Q1.ebitdaPerEmployeeQ1Fy26Mn * 10)} lakh to ₹${X.n1(Q1.ebitdaPerEmployeeMn * 10)} lakh in a year. It also owned a stake in Abridge, the best-known AI-scribe company, worth ₹220 cr at Mar-26 (part sold for US$10.0 m in Aug-2026, implying ~US$26 m for the whole stake): a hedge that has paid off.` },
    { exhibit: { type: 'table', title: 'AI exposure by service line (GAM judgement)', head: ['Service', 'AI risk to revenue per task', 'What protects IKS', 'Net'], wide: [1, 2], rows: [
      ['Clinical documentation (virtual scribes)', 'High: ambient AI already replaces human scribes', 'Own AI scribe; human review for complex specialties', 'Revenue at risk; margin can rise'],
      ['Medical coding', 'High for routine visits; lower for inpatient and risk coding', 'Autonomous coding product; clinical coders for audits', 'Mixed'],
      ['Billing, denials and collections (RCM)', 'Medium: agents speed up work, insurers use AI too', 'Fees linked to collections; complexity rising with Medicaid rules', 'Positive if priced on outcomes'],
      ['Prior authorisation, patient access, care management', 'Medium', 'Workflow software plus clinically trained staff', 'Positive'],
      ['EHR (TruBridge) and IT services', 'Low-medium: EHR vendors embed AI', 'Installed base of ~700 hospitals', 'Neutral'],
    ], source: 'GAM, from IKS presentations and calls' } },
    { pair: [
      { type: 'line', title: `The Feb-2026 IT sell-off cut IKS's forward P/E from ${X.n1(px('2026-02-20'))}x to ${X.n1(px('2026-03-13'))}x in three weeks`, unit: 'Forward P/E (x), weekly', x: X.MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: X.MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, source: 'Screener.in prices; GAM EPS (standalone before 23-Apr-2026, consolidated after)' },
      { type: 'column', title: 'EBITDA per employee: +22% in a year', unit: 'Annualised adjusted EBITDA per employee (₹ lakh)', x: X.SG.quarterly.q, series: [{ name: 'EBITDA per employee', values: X.SG.quarterly.adjEbitdaPerEmployeeMn.map(v => v * 10), fmt: 'n1' }], labels: 'all', source: 'IKS Q1FY27 presentation' },
    ] },
    { callout: '**Our view:** over the next two to three years AI helps IKS more than it hurts: it lifts margins, and the hospitals TruBridge brings are years behind in automation, which is exactly the opportunity. Over five-plus years the risk is that documentation and routine coding become cheap software features bundled into the EHR, and IKS\'s revenue per task falls faster than it can add new tasks. We therefore model legacy dollar growth of 11-12% (below FY26\'s 15%) and only a slow rise in margin, and fade the long-run margin in the DCF.' },
  ],
};

module.exports = { industry, aiq };
