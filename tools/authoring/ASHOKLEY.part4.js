// Ashok Leyland (ASHOKLEY) report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs street.
const X = require('./ASHOKLEY.ctx');
const { C, D, F, A, n0, n1, rup, b, shortDate, ST } = X;
const Q = C.q1fy27;
const yoy = (a, p) => X.pc1((a / p - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue +10%, EBITDA flat, margin 10.1%; demand strong, Q2 the commodity peak',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (standalone, ₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Vehicles (incl. exports)', n0(Q.unitsPrior), n0(Q.units), yoy(Q.units, Q.unitsPrior)],
      ['Revenue', n0(Q.revenuePrior), n0(Q.revenue), yoy(Q.revenue, Q.revenuePrior)],
      ['EBITDA', n0(Q.ebitdaPrior), n0(Q.ebitda), '0.0%'],
      ['EBITDA margin', `${Q.marginPrior}%`, `${Q.marginPct}%`, '−100bp'],
      ['Material cost (% of revenue)', '70.6%', `${Q.materialPct}%`, '+90bp'],
      { hl: true, cells: ['**Net profit**', `**${n0(Q.patPrior)}**`, `**${n0(Q.pat)}**`, `**${yoy(Q.pat, Q.patPrior)}**`] },
      ['Net cash (company)', '~821', n0(Q.netCash), '+₹1.4K cr'],
    ], source: 'Q1FY27 call (14-Aug-2026); MOSL and ICICI Direct result notes (14/17-Aug-2026)' } },
    { bullets: [
      '**Why the margin fell:** steel and other commodities and supply-chain costs (the West Asia conflict); 20-25% of Q1 needs came from cheaper opening inventory, and some cost was capitalised into a larger closing inventory (8,000 vs ~6,000 vehicles), so part of the hit moves into Q2.',
      '**What management is doing:** price rises of ~2-2.25% (M&HCV) and >3.5% (LCV) since April, another under consideration; discount control; the Achieve 2K cost programme; mix toward higher-horsepower trucks, defence, power solutions and LCVs.',
      '**Demand:** M&HCV industry +13% in Q1, above +20% in June and July; Q2 expected stronger; high-single-digit growth for FY27 even with a cautious H2. AL\'s own sales rose 30% in July and 38% in August 2026.',
      '**Subsidiaries:** HLF AUM +20%, PAT +37%; Switch won a 650-bus order; OHM near PAT breakeven; HLF-NDL merger awaiting NCLT.',
    ] },
    { exhibit: { type: 'table', title: 'What management said (May to Aug-2026)', head: ['When', 'Topic', 'What was said'], wide: [2], rows: C.guidance.map(g => [shortDate(g.date), g.item, rup(g.said)]), source: 'Q4FY26 call (28-May-2026), Q1FY27 call (14-Aug-2026); MOSL, JM Financial, ICICI Direct notes' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: cash backs profit; small one-offs; the risks sit in the subsidiaries',
  blocks: [
    { bullets: [
      `**Cash backs profit.** Operating cash flow was ₹${n0(A.cfo[b - 1])} cr in FY25 and ₹${n0(A.cfo[b])} cr in FY26 against profit of ₹${n0(A.pat[b - 1])} cr and ₹${n0(A.pat[b])} cr; suppliers fund working capital at year-end, so quarter-end cash swings by ₹3-4K cr.`,
      `**One-offs are modest.** ${rup(C.accounting.exceptional)}`,
      `**Contingencies and scrappage rules.** ${rup(C.accounting.contingent)}`,
      `**Guarantees.** ${rup(C.accounting.guarantees)}`,
      `**Inventory costing.** ${rup(C.accounting.inventoryCosting)}`,
      '**Standalone vs consolidated.** Consolidated revenue (₹56K cr) and "operating margin" (~19%) include HLF\'s lending income; consolidated profit attributable to shareholders (₹3,471 cr in FY26) is below standalone (₹3,566 cr) because Switch, Hinduja Tech and OHM lost money. We use standalone, as the street does.',
    ] },
    { callout: '**Accounting flag: GREEN.** Unmodified audit by Price Waterhouse & Co, simple operations, cash conversion above 100% of profit over FY25-FY26. The things to watch (guarantees, scrappage obligations, subsidiary losses) are disclosed.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Hinduja group holds ${OH.promoters}% (Jun-2026), almost all through Hinduja Automotive Ltd, UK (50.85%). Foreign portfolio investors hold ${OH.fiis}% (down from 24.6% in March), Indian institutions ${OH.diis}% (up from 13.1%), the government ${OH.government}% and ${n0(OH.holders)} retail and other holders ${OH.public}%. **${rup(OH.pledge)}**` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest shareholders', head: ['Holder', 'Stake', 'As of'], wide: [0], rows: OH.named.map(([h, p, s]) => [h, p + '%', s]), source: 'AR FY26 (Board\'s report, BRSR annexure); BSE shareholding pattern. Named institutional holders at Jun-2026 not sourced.' } },
] });

const G = D.governance;
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: competent management, but a heavily pledged promoter and money flowing to group entities',
  blocks: [
    { verdicts: [
      ['Audit and accounts', 'Strong', `Auditor ${C.management.auditor}; clear standalone/consolidated disclosures.`, 'No accounting red flags.'],
      ['Management', 'Strong', `${C.management.mdCeo}; ${C.management.cfo}.`, 'Delivered the margin turnaround and net cash.'],
      ['Promoter', 'Watch', `${C.management.chairman}; Hinduja Automotive 50.85%. ${rup(D.ownership.pledge)}`, 'A margin loan can force sales if the price falls; the pledge is at promoter level, not AL debt.'],
      ['Related parties', 'Watch', rup(C.accounting.relatedParty), 'Nil at year-end, but AL\'s cash is used as a group lender during the year.'],
      ['Capital allocation', 'Watch', rup(G.concerns[1]), 'Subsidiaries have consumed far more capital than they returned so far.'],
      ['Shareholder returns', 'Strong', 'Payout 55-56% of EPS in FY24-FY26 (incl. a ₹2.50 second interim dividend for FY26); 1:1 bonus in 2025.', 'Cash comes back to minorities.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; SAST disclosures' },
  ],
};

const st = nm => ST.find(s => s.broker.startsWith(nm));
const mo = st('Motilal'), ic = st('ICICI'), ch = st('Choice'), jm = st('JM');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} → ₹${n1(F.eps[2])}, in line with the street; the margin recovers in FY28E`,
  blocks: [
    { p: 'We forecast vehicles (domestic incl. defence + exports, built separately) × revenue per vehicle (+{{as.revPerUnitGrowth.0|n1}}% / +{{as.revPerUnitGrowth.1|n1}}% / +{{as.revPerUnitGrowth.2|n1}}%), an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, capex of ₹1,000 / 1,150 / 1,250 cr with depreciation at 5.7% of gross block, other income of 2% on Screener treasury plus ₹60-70 cr of dividends and sundry income, finance cost of ₹165 / 150 / 140 cr, tax of 25.5% and a 55% payout. No exceptional items. Every assumption and our reasoning is in the Excel model\'s Assumptions sheet.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore, standalone)', from: 'FY24', rowsRef: [
      { name: 'Vehicles', ref: 'kpi.units' }, { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' }, { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (standalone; estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'Street FY27E', 'GAM FY28E', 'Street FY28E'], rows: [
      ['EPS (₹): MOSL / ICICI Direct / Choice / JM', '{{F.eps.0|n1}}', [mo, ic, ch, jm].map(s => n1(s.eps.FY27E)).join(' / '), '{{F.eps.1|n1}}', [mo, ic, ch, jm].map(s => n1(s.eps.FY28E)).join(' / ')],
      ['EBITDA (₹ cr): MOSL / ICICI Direct / Choice / Geojit', '{{F.ebitda.0|num}}', [mo, ic, ch, st('Geojit')].map(s => n0(s.ebitda.FY27E)).join(' / '), '{{F.ebitda.1|num}}', [mo, ic, ch, st('Geojit')].map(s => n0(s.ebitda.FY28E)).join(' / ')],
      ['Revenue (₹ cr): MOSL / ICICI Direct / Geojit', '{{F.sales.0|num}}', '47,464 / 50,393 / 49,573', '{{F.sales.1|num}}', '53,910 / 55,228 / 53,494'],
      ['Street EPS median (seven sets)', '{{F.eps.0|n1}}', n1(X.D.street.consensus.FY27E), '{{F.eps.1|n1}}', n1(X.D.street.consensus.FY28E)],
    ], source: 'MOSL (14-Aug), ICICI Direct (17-Aug), Choice (15-Aug), Geojit (29-Sep), JM Financial (28-May-2026)' } },
    { callout: 'Our FY27E EPS matches the street; our FY28E sits at the median (MOSL is highest at ₹8.9 on a 14% margin, BOB Caps lowest at ₹7.6). Our FY27E revenue is a little above most because August volumes (+38%) came after several notes. The real disagreement is the multiple, not the earnings.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
