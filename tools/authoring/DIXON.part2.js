// Dixon Technologies report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./DIXON.ctx');
const { C, D, SA, SQ, QL, n0, n1, A, b } = X;
const B = C.business, ST = C.structure, rup = s => String(s).replace(/Rs ?/g, '₹');
const f26 = SA.find(r => r.fy === 'FY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A contract manufacturer: 91% phones, telecom and IT hardware; TVs, fridges and washing machines the rest',
  blocks: [
    { p: `Dixon builds electronics that carry other companies' brands. It does not sell to consumers. In FY26 it made ~32-33 mn smartphones (Motorola, Xiaomi, Transsion's brands through Ismartu, Samsung job work and others), two-thirds of India's feature phones, telecom and networking equipment (₹~5,000 cr), laptops and desktops (₹~1,300 cr), hearables and wearables (with boAt), LED TVs, refrigerators and washing machines. Three customers were 62% of revenue. Exports rose from ₹1,742 cr in FY25 to ₹5,421 cr in FY26 (11% of revenue). Most of the work is **OEM** (the brand designs, Dixon assembles and buys components it passes on at cost, plus a fee); washing machines and a growing share of refrigerators and TVs are **ODM** (Dixon designs and owns the product, which earns double the margin).` },
    { exhibit: { type: 'table', title: 'What it makes (FY26)', head: ['Segment', 'Revenue (₹ cr)', 'Share', 'Operating margin', 'Products and customers'], wide: [4], rows: [
      ['Mobile & Other EMS', n0(f26.mobRev), `${n1(f26.mobRev / f26.rev * 100)}%`, `${n1(f26.mobMargin)}%`, 'Smartphones and feature phones, telecom and networking (Dixon Electro Appliances, 51%), IT hardware (Padget, Inventec JV), hearables and wearables (Califonix, with boAt), camera modules (Q-Tech, 51%)'],
      ['Consumer Electronics & Appliances', n0(f26.ceaRev), `${n1(f26.ceaRev / f26.rev * 100)}%`, `${n1(f26.ceaMargin)}%`, 'LED TVs (OEM and ODM), refrigerators (direct-cool, mini bars, frost-free from Q4FY27)'],
      ['Home Appliances', n0(f26.haRev), `${n1(f26.haRev / f26.rev * 100)}%`, `${n1(f26.haMargin)}%`, 'Washing machines, 100% ODM (semi-automatic, fully automatic, front-load from Q3FY27); robotic vacuums'],
      ['Lighting (to Jul-2025)', n0(f26.ligRev), `${n1(f26.ligRev / f26.rev * 100)}%`, '–', 'Moved into Lightanium, a 50:50 JV with Signify, on 1-Aug-2025; now equity-accounted'],
    ], source: 'Q4FY26 presentation (12-May-2026); AR FY26 notes 36, 55, 57; lighting FY26 derived as the residual' } },
    { pair: [
      { type: 'donut', title: 'Phones and other EMS are nine-tenths of revenue', unit: '% of FY26 revenue', x: ['Mobile & Other EMS', 'Consumer Electronics & Appliances', 'Home Appliances', 'Lighting'], series: [{ name: 'Share', values: [f26.mobRev, f26.ceaRev, f26.haRev, f26.ligRev].map(v => Math.round(v / f26.rev * 1000) / 10), fmt: 'pct' }], source: 'Company presentations' },
      { type: 'column', title: 'Mobile & EMS revenue quadrupled in two years', unit: 'Segment revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Mobile & Other EMS', values: SA.map(a => a.mobRev), fmt: 'num' }, { name: 'Consumer Electronics & Appliances', values: SA.map(a => a.ceaRev), fmt: 'num' }, { name: 'Home Appliances', values: SA.map(a => a.haRev), fmt: 'num' }], labels: 'none', source: 'Q4FY25 and Q4FY26 presentations' },
    ] },
    { exhibit: { type: 'table', title: 'Group structure: where profit is shared', head: ['Entity', 'Dixon\'s share', 'What it does'], wide: [2], rows: [...ST.subsidiaries, ...ST.jvs.map(([n, s, w]) => [`${n} (JV)`, s, w]), ['Vivo JV (pending at 30-Sep-2026)', '51%', 'Smartphones for Vivo India; Press Note 3 approval 8-Jul-2026; closing expected within ~2 months of 31-Jul-2026']].map(r => r.map(rup)), source: 'AR FY26 consolidated note 57 and Board\'s report; Q1FY27 call; press reports on the Vivo approval (9-Jul-2026)' } },
    { callout: '**How it makes money:** an EMS company earns a conversion fee on top of a bill of materials it mostly passes through. When memory chips double in price, revenue rises and the margin percentage falls, with little change in rupee profit (Q1FY27: revenue +21%, operating profit −4%). Profit per phone depends on scale, plant utilisation, government incentives and how much of the phone (displays, cameras, batteries, enclosures) Dixon makes itself. That is why management is chasing components and why the PLI schemes matter so much.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From TV assembler to phone giant in six years, through acquisitions and partnerships',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1993', 'Incorporated in Noida by Sunil Vachani (CIN L32101UP1993PLC066581)', 'TVs, lighting and appliances for brands for two decades'],
      ['Sep-2017', 'Listed on NSE and BSE (price history from 22-Sep-2017)', 'Revenue ₹2,457 cr in FY17'],
      ['FY21-FY24', 'Mobile PLI 1.0 (Padget Electronics); telecom PLI (from Oct-2021); IT hardware PLI 2.0 approval (Nov-2023)', 'Mobile & EMS from ₹10,919 cr (FY24) to ₹44,257 cr (FY26)'],
      ['13-Aug-2024', '50.1% of Ismartu India (Transsion\'s Indian maker) for ₹322 cr', 'Ismartu revenue ₹4,045 cr in FY25; 49.9% minority'],
      ['FY25', '50% of the AIL Dixon security-camera JV swapped for 6.5% of Aditya Infotech', 'Fair-value gains ₹460 cr (FY25), ₹665 cr (FY26), ₹519 cr (Q1FY27); stake ~₹1,081 cr at the 30-Sep-2026 close'],
      ['1-Aug-2025', 'Lighting business moved to Lightanium, a 50:50 JV with Signify', '~₹860 cr of revenue leaves the consolidated accounts; ₹22-28 cr gain'],
      ['26-Sep-2025', '51% of Kunshan Q Tech Microelectronics (India), camera modules', 'Goodwill ₹580 cr at Mar-2026; ~₹500 cr a quarter of revenue'],
      ['FY26', 'Inventec IT JV (60:40); Longcheer smartphone JV (74:26, closed 3-Mar-2026); HKC display agreement; ECMS approvals (Jan and Mar-2026)', 'Capital commitments ₹294 cr; more minorities'],
      ['31-Mar-2026', 'Mobile PLI 1.0 ends', 'Mobile & EMS margin 3.4% in Q1FY26, 2.6% in Q1FY27'],
      ['8-Jul-2026', 'Press Note 3 approval for the 51:49 Vivo JV', 'Up to 20-22 mn extra phones a year; revenue guided from Q3FY27'],
      ['Mar-2025 to Jun-2026', 'Promoter group stake 32.27% to 28.55%', 'More free float; a governance signal (see ownership)'],
    ].map(r => r.map(rup)), source: 'AR FY26 notes 57, 59, 62 and Board\'s report; presentations; BSE shareholding; Q1FY27 call' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian electronics: sixfold in a decade on policy; the next leg needs components and exports',
  blocks: [
    { p: rup(D.industry.text) },
    { p: `**Who else does this.** ${rup(D.industry.rivals)} Dixon is the only one with large-scale Android phone, TV, washing-machine, laptop and telecom lines under one roof; the listed EMS peers are smaller and work mostly in other niches (Kaynes: industrial and auto electronics; Syrma: industrial and consumer boards; Amber: air-conditioner components; PG Electroplast: AC and washing-machine assembly).` },
    { callout: '**So what:** the industry tailwind is genuine and policy-backed (ECMS outlay ₹40,000 cr in the Union Budget 2026-27), but the value an assembler captures is small and depends on scheme design. The FY27 smartphone market is shrinking in volume; Dixon\'s growth this year comes from share gains, new customers and prices, not from the market.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Dixon? Revenue yes; profit only partly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Dixon\'s revenue?', 'Reaches Dixon\'s profit?', 'Evidence'], wide: [3], rows: [
      ['Mobile PLI 1.0 (FY21-FY26)', 'Yes', 'Partly', 'Revenue 11x since FY20; but operating margin 3.5% in FY25-26 and 2.6% once it ended; much of the incentive was passed to brands'],
      ['Mobile PLI 2.0 / manufacturing scheme', 'Yes (exports)', 'Unknown', '2.5-5% on incremental output plus ~1.5% for components (management\'s reading); guidelines awaited; retention not known'],
      ['ECMS (components)', 'From FY28', 'Yes, if it works', 'Camera modules (Q-Tech) and display modules (HKC plant) are higher-margin; approvals Jan and Mar-2026'],
      ['China-plus-one exports', 'Yes', 'Similar margin', 'Exports ₹5,421 cr in FY26; management: export margins "similar" to domestic'],
      ['Memory-price inflation', 'Yes (prices)', 'No', 'Revenue +21% in Q1FY27, operating profit −4%; domestic phone volumes −10-12%'],
    ], source: 'Q1FY27 call (31-Jul-2026); AR FY26; company presentations' } },
    { pair: [
      { type: 'column', title: 'Mobile & EMS revenue by quarter', unit: '₹ crore', x: QL, series: [{ name: 'Mobile & Other EMS', values: SQ.map(q => q.mobRev), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Mobile & EMS operating profit: no step-up despite 2.7x revenue', unit: '₹ crore', x: QL, series: [{ name: 'Operating profit', values: SQ.map(q => q.mobOp), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { callout: '**Verdict:** the policy tailwind reaches Dixon\'s revenue in full and its profit in part. Q1FY27 revenue was 2.7x Q1FY25 and operating profit 2.2x, and four quarters of flat operating profit (₹337-472 cr) show how much depends on the next scheme.' },
  ],
};

module.exports = { business, history, industry, tailwind };
