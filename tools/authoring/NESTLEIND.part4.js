// Nestlé India report, part 4: Q1FY27 & momentum, earnings quality, ownership, governance.
const X = require('./NESTLEIND.ctx2');
const { C, D, n0, n1, Q1, FY26, PXF, price, mcap, NOP } = X;
const g = (a, c) => `${c >= a ? '+' : '−'}${Math.abs((c / a - 1) * 100).toFixed(1)}%`;
const P26 = PXF.filter(([d]) => d >= '2026-01-01'), PEAK = P26.reduce((m, x) => (x[1] > m[1] ? x : m)), fromPeak = (price / PEAK[1] - 1) * 100;
const Q0 = { netSales: 5074.0, revenue: 5096.2, rm: 2285.4, emp: 515.7, oth: 1194.8, ebitda: 1100.3, oi: 4.0, fin: 46.9, dep: 156.9, pbt: 900.5, tax: 241.2, assoc: -12.6, pat: 646.6 }; // Q1FY26, ICICI Direct exhibit 1
const Q = { netSales: Q1.netSales, revenue: Q1.revenue, rm: Q1.rawMaterial, emp: Q1.employee, oth: Q1.otherExp, ebitda: Q1.ebitdaCompany, oi: Q1.otherIncome, fin: Q1.financeCost, dep: Q1.dep, pbt: 1330.6, tax: 350.8, assoc: Q1.associate, pat: Q1.patAdj };

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: revenue +25%, EBITDA +40%, profit +49%; volume ~18-19%, margin 24.1% despite advertising +40%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated, company definitions)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Net sales (domestic +25.0%, exports +35.6%)', n0(Q0.netSales), n0(Q.netSales), g(Q0.netSales, Q.netSales)],
      ['Revenue from operations', n0(Q0.revenue), n0(Q.revenue), g(Q0.revenue, Q.revenue)],
      ['Gross margin', `${(100 - Q0.rm / Q0.revenue * 100).toFixed(1)}%`, `${(100 - Q.rm / Q.revenue * 100).toFixed(1)}%`, '+2.1pp'],
      ['Employee cost', n0(Q0.emp), n0(Q.emp), g(Q0.emp, Q.emp)],
      ['Other expenses (incl. advertising +40%+)', n0(Q0.oth), n0(Q.oth), g(Q0.oth, Q.oth)],
      { hl: true, cells: ['**EBITDA (company)**', `**${n0(Q0.ebitda)}**`, `**${n0(Q.ebitda)}**`, `**${g(Q0.ebitda, Q.ebitda)}**`] },
      ['  margin', `${(Q0.ebitda / Q0.revenue * 100).toFixed(1)}%`, `${(Q.ebitda / Q.revenue * 100).toFixed(1)}%`, '+2.5pp'],
      ['Other income / finance cost / depreciation', `${n0(Q0.oi)} / ${n0(Q0.fin)} / ${n0(Q0.dep)}`, `${n1(Q.oi)} / ${n0(Q.fin)} / ${n0(Q.dep)}`, ''],
      ['Tax / share of associate', `${n0(Q0.tax)} / ${Q0.assoc}`, `${n0(Q.tax)} / ${Q.assoc}`, ''],
      { hl: true, cells: ['**Net profit before exceptional items**', `**${n0(Q0.pat)}**`, `**${n0(Q.pat)}**`, `**${g(Q0.pat, Q.pat)}**`] },
      ['Reported net profit / EPS (₹)', `${n0(Q0.pat)} / 3.35`, `${n1(Q1.patReported)} / 4.97`, ''],
    ], source: 'ICICI Direct (23-Jul-2026) exhibit 1, from the company\'s results; Screener.in (EPS); press summary of the release (domestic, exports)' } },
    { bullets: [
      `**A clean beat.** PL Capital had expected ₹6,014 cr of net sales and ₹1,401 cr of EBITDA; actuals were 6% and 10% higher. Brokers estimate domestic volume growth of 18-19% (real internal growth 19%), with the rest from price and mix. All four product groups and all channels grew at double digits; rural outgrew urban; quick commerce led e-commerce.`,
      `**Margins.** Gross margin rose 2.1pp to 57.2%, mainly on lower coffee prices; staff costs grew 10.6% against revenue +25%; advertising rose more than 40% for the third quarter running, yet EBITDA margin rose 2.5pp to 24.1%.`,
      `**Commodity outlook (management).** Coffee well supplied; cocoa and sugar under pressure (weather, lower crop estimates, El Niño); edible oil elevated; wheat and milk range-bound; dairy proteins inflationary.`,
      `**Since the quarter.** The ₹5 final dividend (₹964 cr) followed the 3-Jul-2026 AGM. At the 4-Aug analyst meet the chairman refused to guide but called the growth "secular"; brokers raised targets by 3-9%. The stock peaked at ₹${n0(PEAK[1])} (weekly close, ${X.shortDate(PEAK[0])}) and closed at ₹${n0(price)} on 30-Sep-2026, ${Math.abs(Math.round(fromPeak))}% lower, as FMCG stocks de-rated.`,
    ] },
    { exhibit: { type: 'table', title: 'What management says about the future (analyst meet, 4-Aug-2026)', head: ['Statement'], rows: C.guidance.map(s => [s]), source: 'Transcript of the analyst and institutional investor meet (4-Aug-2026); presentation' } },
    { callout: '**Why it matters:** Q1FY27 had the easiest base of the year (Q1FY26 revenue +5.9%); Q2FY27 is the last quarter before the GST cut (22-Sep-2025) enters the base, and from Q3 the comparisons are +18% and +23%. Management did not guide and flagged a slowing market, food inflation and rising costs. The momentum is real; its persistence beyond FY27 is the debate, and we assume growth roughly halves.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: conservative accounts and strong cash conversion, but one-offs in each of the last two years and ₹${n0(NOP.contingencies)} cr of litigation provisions`,
  blocks: [
    { bullets: [
      `**One-offs moved EPS by 5-7% in each of FY25 and FY26.** FY25: ₹183 cr of gains on selling the nutraceutical business (to the Dr. Reddy's associate) and the shared-services division (to a Nestlé S.A. subsidiary). FY26: ₹312 cr of income-tax provisions written back after old cases closed (₹202 cr in exceptional items, not taxable, and ₹110 cr in the tax line), less ₹82 cr of restructuring and new-labour-code charges. Reported FY26 EPS ₹${FY26.epsReported} vs ₹16.84 before one-offs. Screener's "excluding exceptional" profit (₹3,403 cr) leaves the ₹110 cr tax write-back in; we follow the company's note and value on ₹16.84.`,
      `**Other income is tiny** (₹${n0(FY26.otherIncome)} cr, ~1% of profit before tax), so profit is almost entirely operating. It will rise with the cash pile.`,
      `**Provisions.** Contingency provisions of ₹${n0(NOP.contingencies)} cr cover indirect-tax and other litigation; the auditor (S.R. Batliboi) makes them its only key audit matter. Releases are a recurring source of one-off income (₹363 cr reversed in FY26). The unfunded pension obligation (₹${n0(NOP.pensionNonCurrent)} cr non-current) adds ~₹74 cr a year of interest to finance cost.`,
      `**Cash conversion.** Operating cash flow ₹${n0(FY26.cfo)} cr in FY26 (144% of reported profit; 116% of EBITDA before tax, Screener) was flattered by a ₹281 cr fall in inventory and a ₹593 cr rise in payables; FY25 was the mirror image (83%). Over FY24-26 pre-tax operating cash flow averaged ~98% of EBITDA (Screener).`,
      '**The associate.** The 49% stake in Dr. Reddy\'s and Nestlé Health Science is losing money (Nestlé India\'s share: ₹24 cr in FY25, ₹46 cr in FY26, ₹16 cr in Q1FY27); Screener nets it into operating profit.',
    ] },
    { callout: '**Accounting flag: GREEN.** No debt, no capitalised development costs, no acquisitions of note, exceptional items disclosed separately, and an unmodified audit opinion. The items to read are outside the operating line: provision releases that recur as "one-offs", the pension obligation, and related-party flows with the parent.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `Nestlé S.A. and its group companies own ${OH.promoters}%, unchanged for a decade; the free float is ${OH.freeFloatPct}% (~₹${n0(mcap * OH.freeFloatPct / 100)} cr at the 30-Sep close). Indian institutions hold ${OH.diis}% (up from 9.0% in Mar-24), foreign portfolio investors ${OH.fiis}% (down from 12.1%) and individuals and others ${OH.public}% (${n0(OH.shareholders)} shareholders, Jun-2026), more than double the number before the 2024 split. There is no pledge.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Nestlé India (Jun-2026)', head: ['Holder', 'Stake', 'Comment'], wide: [2], rows: [
    { hl: true, cells: ['**Nestlé S.A. (promoter group)**', `**${OH.promoters}%**`, 'Unchanged for a decade; split between group entities not on file'] },
    ['Domestic institutions (mutual funds, insurers)', `${OH.diis}%`, 'Up from 9.0% (Mar-24); 12.4% at Mar-26'],
    ['Foreign portfolio investors', `${OH.fiis}%`, 'Down from 12.1% (Mar-24)'],
    ['Individuals and others', `${OH.public}%`, `${n0(OH.shareholders)} shareholders`],
  ], source: 'BSE shareholding pattern via Screener.in (Jun-2026)' } },
  { callout: '**Liquidity: good.** Average daily trading was ~₹270-335 cr in mid-2026 (HDFC Securities, PL Capital), ~0.1% of market value, so a ₹100 cr position is well under a day\'s volume. The parent cannot raise its stake without an open offer, and has not bought or sold in a decade.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: a new chairman and CFO within eight months; a parent that decides strategy, a minority that can veto the royalty',
  blocks: [
    { p: 'Manish Tiwary, previously Amazon India\'s country manager, became Chairman and Managing Director on 1-Aug-2025 (five-year term), succeeding Suresh Narayanan, who ran the company for a decade and led it through the 2015 MAGGI crisis. CFO Svetlana Boldina left for another Nestlé affiliate in Jan-2026; Edouard Mac Nab became Executive Director - Finance & Control and CFO on 1-Mar-2026. The board has nine members: the executive chairman, two other executive directors, one non-independent non-executive director and five independent directors (three of them women). Nestlé India holds an analyst meet once or twice a year rather than quarterly calls, but publishes product-group tonnes and sales every year.' },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'Evidence'], wide: [2], rows: [
      ['Control and board', 'AMBER', '62.76% parent; executive chairman appointed by Nestlé; five of nine directors independent'],
      ['Related parties', 'AMBER', 'Royalty 4.5% of net sales plus tax (₹1,127 cr); group imports up sharply; shared services sold to a group company (₹76.6 cr, FY25)'],
      ['Minority protection', 'GREEN', 'Minorities rejected the royalty increase in May-2024 and the company complied'],
      ['Disclosure and communication', 'AMBER', 'Annual product-group data; analyst meets once or twice a year (latest Aug-2026); no quarterly calls; no brand or channel shares'],
      ['Capital allocation', 'GREEN', '66-91% payouts; capex funded from cash flow; borrowings repaid within a year'],
      ['Accounts and audit', 'GREEN', 'S.R. Batliboi & Co.; unmodified opinion; key audit matter: provision for contingencies'],
      ['Management stability', 'AMBER', 'New chairman (Aug-2025) and new CFO (Mar-2026); long-serving CMD retired'],
      ['Pay', 'GREEN', 'CMD 134x the median employee (part year); median pay +7.3%'],
    ], source: 'AR26 (board, directors\' report, remuneration annexure, auditor\'s report, notes 5, 31, 41); press (royalty vote, MD appointment)' } },
    { callout: '**Overall: AMBER.** Minorities have been treated well on cash (high payouts) and have used their vote. But strategy, brands, imports and the royalty are set by Nestlé S.A., and the new leadership\'s aggressive spending is untested over a full cycle.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, PEAK, fromPeak };
