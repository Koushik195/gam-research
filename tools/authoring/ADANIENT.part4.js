// Adani Enterprises report, part 4: moat scorecard, Q1FY27, earnings quality, ownership, governance.
const X = require('./ADANIENT.ctx');
const { C, D, F, n0, n1, pc, SQ } = X;
const q = k => SQ.find(x => x.q === k);
const Q1 = q('Q1FY27'), Q0 = q('Q1FY26');
const O = D.ownership;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Competitive advantage', title: 'A real moat in airports and mine services; none in coal trading, solar modules or copper',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Business', 'Moat', 'Why'], wide: [2], rows: D.moat, source: 'GAM Research' } },
    { callout: '**Verdict:** AEL\'s durable advantages are its concessions (airports, roads) and long contracts (mining services), plus the group\'s ability to win large projects and raise capital. The manufacturing and commodity businesses (ANIL, copper, IRM) are price-takers. If there is a moat at the AEL level, it is access to capital: and that is exactly what the 2023 crisis showed can disappear.' },
  ],
};

const q1 = {
  id: 'q1', nav: 'Q1FY27 results', kicker: 'Latest quarter', title: 'Q1FY27: record EBITDA (₹5,642 cr, +49%), a loss to owners after the OFAC penalty',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 by business (₹ crore; presentation basis)', head: ['', 'Q1FY26', 'Q1FY27', 'Change', 'Driver'], wide: [4], rows: [
      ['Consolidated EBITDA', n0(Q0.coEbitda), n0(Q1.coEbitda), pc((Q1.coEbitda / Q0.coEbitda - 1) * 100), 'Copper ramp-up, airports, coal prices'],
      ['Airports EBITDA', n0(Q0.aptEbitda), n0(Q1.aptEbitda), pc((Q1.aptEbitda / Q0.aptEbitda - 1) * 100), 'Non-aero +53%, aero yield +12%, Navi Mumbai'],
      ['ANIL EBITDA', n0(Q0.anilEbitda), n0(Q1.anilEbitda), pc((Q1.anilEbitda / Q0.anilEbitda - 1) * 100), 'Lower module prices; ₹89 cr one-off duty'],
      ['IRM EBITDA', n0(Q0.irmEbitda), n0(Q1.irmEbitda), pc((Q1.irmEbitda / Q0.irmEbitda - 1) * 100), 'Coal prices up; volume −35%'],
      ['Mining services EBITDA', n0(Q0.msEbitda), n0(Q1.msEbitda), pc((Q1.msEbitda / Q0.msEbitda - 1) * 100), 'Diesel costs; dispatch −2%'],
      ['Copper EBITDA', n0(Q0.cuEbitda), n0(Q1.cuEbitda), '–', '64.7 KT sold at ~52% utilisation (11.5 KT a year ago)'],
      ['PBT before exceptional items', '1,466', '1,295', '−12%', 'Depreciation (Navi Mumbai, copper) and interest now in the P&L'],
      ['OFAC settlement (exceptional)', '–', '(2,644)', '', 'US$275 mn, Iran-origin LPG imports'],
      { hl: true, cells: ['**PAT to owners**', '**885**', '**(1,160)**', '', 'Loss'] },
    ], source: 'Q1FY27 presentation (29-Jul-2026) and Q1FY26 presentation' } },
    { callout: `**What it means for FY27:** EBITDA of ₹5,642 cr a quarter is ~₹22,600 cr annualised, in line with our FY27E company EBITDA of ₹${n0(X.coEbitda[0])} cr; but depreciation (₹1,926 cr) and interest (₹2,421 cr) took ₹4,300 cr of it, so profit before exceptional items fell 12%. The earnings leverage comes only when Navi Mumbai, copper and the expressway fill up; until then, EBITDA growth does not reach EPS.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: one-off gains, a sanctions penalty and thin segment disclosure',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'Why it matters'], wide: [1], rows: [
      ['One-off gains', 'FY25 profit includes ₹3,946 cr (pre-tax) from the AWL stake sale; FY26 ₹9,215 cr from AWL and the cement units. FY26 profit before exceptional items was ₹4,309 cr. Screener\'s "profit for EPS" keeps the gains; our forecasts carry none.'],
      ['OFAC settlement', 'US$275 mn (₹2,644 cr) in Q1FY27 for 32 apparent Iran-sanctions violations (LPG cargoes Nov-2023 to Jun-2025). OFAC said AEL did not voluntarily disclose them. A compliance failure, not an accounting one.'],
      ['Segment disclosure', 'EBITDA is published only for airports, ANIL, IRM and mining services (copper from Q1FY27); roads, commercial mining and others show only EBIT, and no segment depreciation. We back out the rest as a residual.'],
      ['Debt definition', 'Company "net external debt" leaves out ₹13,640 cr of shareholder loans (Jun-26) and ₹19,920 cr of leases; we deduct both.'],
      ['Capitalised interest', 'Interest on Navi Mumbai, the Ganga Expressway and the copper plant was capitalised until they were commissioned; Q1FY27 interest (₹2,421 cr) shows the cost now in the P&L.'],
      ['Restatements', 'Quarters were restated for the merger of the New Energy entities; Q4FY26 profit to owners is −₹221 cr in the presentation and −₹105 cr in Screener\'s series.'],
      ['Cash conversion', 'Cash from operations was 46% of EBITDA in FY25 and 36% in FY26 (Screener), as copper inventories and receivables grew.'],
    ], source: 'Results presentations; OFAC release (18-May-2026); AR FY26; Screener.in' } },
    { callout: '**Verdict: AMBER.** We found nothing that suggests the accounts misstate the businesses, but reported profit has been flattered by asset sales, the segment disclosure is too thin to check most of the businesses, and the OFAC case shows a control weakness in the trading arm. We use EBITDA where disclosed, segment EBIT and book values elsewhere, and deduct every debt-like item.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At 30-Jun-2026 the promoter group (Gautam Adani's family trusts and entities) held ${O.promoters}%, Indian institutions ${O.dii}%, foreign investors ${O.fii}% and the public ${O.public}% (${n0(O.shareholders)} shareholders); no pledge disclosed. After the Jul-2026 QIP (5.20 cr shares; SBI MF, Capital Group's New World Fund and EUPAC were the largest buyers) the promoters hold 71.97%. GQG Partners, the group's best-known foreign backer since 2023, cut its stake from 3.90% to 2.06% in the June quarter.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Named holders', head: ['Holder', 'Stake'], rows: O.named, source: O.src } },
  { callout: '**So what:** the free float is under 30% and was ~25% before the QIP, which helps explain the high multiple and the violent swings (−62% in five weeks in 2023). Foreign funds have been sellers; the QIP widened the institutional base, and index weights rise with it.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: the Hindenburg and US cases are closed, but a sanctions penalty landed inside AEL in 2026',
  blocks: [
    { p: `Management (Sep-2026): ${C.management.map(m => `${m.name}, ${m.role}`).join('; ')}. There is no AEL-level CEO; each business has its own (e.g., Arun Bansal at the airports). ${D.governance.board}.` },
    { exhibit: { type: 'table', title: 'The governance timeline: allegations, cases and their status on 30-Sep-2026', head: ['Date', 'Event', 'Status / impact'], wide: [1, 2], rows: C.governanceEvents, source: C.governanceSrc } },
    { verdicts: [
      ['Hindenburg allegations (2023)', 'Closed', 'SEBI\'s final orders of 18-Sep-2025 found no violation on the related-party and manipulation allegations; a small settlement (₹76 lakh, 22-Sep-2026) on FY13 related-party disclosures', 'Regulatory overhang removed; the FPO it killed was replaced by a rights issue and a QIP at lower prices.'],
      ['US indictment and SEC case (2024)', 'Closed', 'Criminal case dismissed and SEC consent judgments (US$6 mn and US$12 mn, no admission) entered on 10-Aug-2026; AEL never a party', 'Legal risk gone; the judge\'s criticism keeps it in the news.'],
      ['OFAC sanctions (2026)', 'Red flag', 'US$275 mn settlement for Iran-origin LPG imports over 20 months; not voluntarily disclosed', 'A control failure inside AEL\'s trading business; watch for follow-on bank or partner reactions.'],
      ['Capital allocation', 'Watch', 'Rights issue and QIP within eight months; the QIP came ten weeks after management said it had no equity plans; dividend ₹1.30', 'Minority shareholders fund the incubation; returns must come from listings.'],
      ['Related parties', 'Watch', 'Group entities on both sides of many deals (Jaiprakash bid, the Apr-2026 merger of promoter-group companies into AEL for 90 lakh shares, data-centre land from Adani Power)', 'Value can move between AEL and the promoters\' other companies.'],
      ['Disclosure', 'Weak', 'EBITDA for only four or five businesses; no segment depreciation; shareholder loans outside net debt', 'Hard to verify most of the SOTP from outside.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; OFAC; SEBI; company announcements; press as cited' },
  ],
};

module.exports = { moat, q1, quality, ownership, governance };
