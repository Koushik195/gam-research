// RCF report, part B-5: ownership, governance, forecasts, street view.
const X = require('./RCF.ctx');
const { F, V, C, D, M, AS, A, A26, Q1, BS, b, n0, n1, price, sh, SRC, epsSep28, peMult, ttm, ttmEps, mcap } = X;
const O = D.ownership, G = C.governance;
const rs = s => s.replace(/Rs/g, '₹');

// ---------------------------------------------------------------- Ownership
const ownership = base => ({ ...base, blocks: [
  { p: `The President of India holds exactly 75.00% (41.38 crore of 55.17 crore shares) through the Department of Fertilizers, unchanged since the June 2017 offer for sale and with no pledge. At June 2026 foreign investors held ${O.categories.FIIs}% (2.92% in December 2023), domestic institutions ${O.categories.DIIs}% and the public ${O.categories['Public and others']}%, spread over ${n0(O.shareholdersJun26)} shareholders. This is a retail-held stock: with institutions under 3%, there is no broker coverage and no anchor investor to press for returns. The free float is worth ~₹${n0(mcap * 0.25)} cr.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders at June 2026', head: ['Holder', 'Stake', 'Note'], wide: [2], rows: [
    ['President of India (Government of India)', '75.00%', '41,37,69,483 shares; 92.5% before the 2013 sale, 80% before the 2017 sale'],
    ['Foreign portfolio investors', `${O.categories.FIIs}%`, '2.92% in Dec-2023'],
    ['Domestic institutions', `${O.categories.DIIs}%`, '0.3-0.4% throughout'],
    ['Public and others', `${O.categories['Public and others']}%`, `${n0(O.shareholdersJun26)} shareholders; 2.6 lakh in Dec-2023, peak 3.6 lakh in Jun-2025`],
  ], source: 'BSE shareholding pattern for Jun-2026 (categories, via Screener.in); Annual Report FY26 (promoter holding). Named non-promoter holders above 1% were not available to us' } },
  { callout: '**Offer-for-sale risk.** SEBI requires at least 25% public shareholding, and the Government is exactly at the 75% ceiling, so it is not obliged to sell. But it has sold twice (12.5% in 2013, 5% in 2017) and in January 2021 invited bankers for a sale of up to 10% that has not happened. A sale can come at any time, usually at a discount to the market, into a shareholder base with almost no institutions. ICRA would treat a fall in the Government\'s stake below 51% as a rating negative. We treat the overhang as a reason not to pay above the history-based multiple, not as a forecast.' },
] });

// ---------------------------------------------------------------- Governance
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: run by the ministry; board seats left empty for years',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: C.management.map(x => [x.name, x.role, (x.note || '').replace(/ ?\(?ar2026\)?/, '')]), source: 'Annual Report FY26' } },
    { verdicts: [
      ['Board composition', 'Weak', 'The annual report says RCF "did not have the requisite number of Independent Directors on its Board"; there was "no Independent Director present in the Board meetings held on April 03, 2025 and April 25, 2025". Three independent directors finished their terms on 9-May-2026; one was appointed on 31-Aug-2026.', 'Directors are appointed by the Government, not the company; the gaps recur.'],
      ['Exchange fines', 'Weak', 'The annual report says "BSE & NSE had levied the fines of Rs. 2.43 Crore for the quarters ended December 2021 till March 2026" for board and committee composition; RCF has applied for a waiver.', 'Small in money; four years of non-compliance with listing rules.'],
      ['Leadership continuity', 'Moderate', 'CMD S. C. Mudgerikar left on 31-Dec-2025; the finance director held charge for six weeks; Shivakumar Subramaniam took over on 13-Feb-2026. Functional directors are career insiders.', 'Operations run on; strategy is set in Delhi.'],
      ['Capital allocation', 'Weak', '₹1,068 cr still owed to a coal-to-urea venture where RCF is now a 20.25% partner; ₹3,180 cr of capital commitments; FACT-RCF Building Products (a 50:50 venture) written off in FY26 after insolvency (₹35 cr investment and ₹38 cr of advances, provided earlier).', 'Projects serve policy aims; ten-year median ROCE is 8%.'],
      ['Shareholder returns', 'Moderate', 'Pays 30% of profit each year under government guidelines; no buyback; yield ~2%.', 'Predictable share of an unpredictable profit.'],
      ['Disclosure', 'Weak', 'No earnings calls or investor presentations since January 2023; no quarterly volumes; segment results only.', 'Investors learn of items like the norm cut from results notes.'],
      ['Audit and controls', 'Moderate', 'Auditors appointed by the Comptroller and Auditor General; clean FY26 opinion; two emphasis-of-matter paragraphs in the Q1FY27 review; old title records "not readily available".', 'No qualification; estimates of subsidy are the weak point.'],
      ['Pay and related parties', 'Strong', 'Directors are on government pay scales; dealings are with other government companies (GAIL for gas, Talcher partners).', 'No promoter enrichment risk; the risk is the opposite, an owner indifferent to returns.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY26 (directors\' report and corporate governance report, published 31-Aug-2026); Q1FY27 results' },
    { callout: '**Governance flag: AMBER.** There is no sign of money leaving the company wrongly and the audit is clean. The problems are structural: an owner that sets prices, norms, projects and board seats; listing-rule gaps the company cannot fix by itself; and almost no communication with minority shareholders.' },
  ],
};

// ---------------------------------------------------------------- Forecasts
const segRow = (k, name, field, hist, fmt = 'num') => [name, n0(hist), ...[0, 1, 2].map(i => `{{F.seg.${k}.${field}.${i}|${fmt}}}`)];
const q1Eps = Q1.eps, restEps = F.eps[0] - q1Eps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: a war-time FY27E, then EPS of ₹3.6-4.0',
  blocks: [
    { p: `We forecast each segment's revenue and result (EBIT) as RCF reports them. A bridge line adds back depreciation and takes out other income to reach EBITDA on Screener's basis. Below EBITDA: depreciation at 5.3% of gross block (₹${F.dep.map(n0).join(' / ')} cr, rising with the NPK plant), other income of ₹140 cr a year, interest entered directly (₹${AS.interest.join(' / ')} cr) because debt rises with capex and the Talcher equity, and tax at 27%. RCF gives no guidance and holds no calls, so every number here is ours.` },
    { exhibit: { type: 'table', title: 'Segment forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      { sec: 'Fertilisers (own urea and Suphala)' }, segRow('fert', 'Revenue', 'revenue', A26.fertRev), segRow('fert', 'Segment result (EBIT)', 'adjEbitda', A26.fertEbit),
      { sec: 'Industrial chemicals' }, segRow('ic', 'Revenue', 'revenue', A26.icRev), segRow('ic', 'Segment result (EBIT)', 'adjEbitda', A26.icEbit),
      { sec: 'Trading' }, segRow('trad', 'Revenue', 'revenue', A26.tradRev), segRow('trad', 'Segment result (EBIT)', 'adjEbitda', A26.tradEbit),
      { sec: 'Bridge to EBITDA' }, ['Add back depreciation, less other income and unallocated items', n0(A.ebitda[b] - A26.segEbit), '{{F.unalloc.0|num}}', '{{F.unalloc.1|num}}', '{{F.unalloc.2|num}}'],
      { hl: true, cells: ['**EBITDA**', `**${n0(A.ebitda[b])}**`, '**{{F.ebitda.0|num}}**', '**{{F.ebitda.1|num}}**', '**{{F.ebitda.2|num}}**'] },
    ], source: 'Company (FY26), GAM Research estimates. FY26 fertiliser result is as reported (₹98 cr underlying)' } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Rent', '53', '53', '53', '53'], ['Interest income', '32', '32', '32', '32'], ['Miscellaneous and others', '56', '55', '55', '55'],
      ['Derivative gains (offset foreign-exchange losses in costs)', '70', '0', '0', '0'],
      { hl: true, cells: ['**Other income (company basis)**', '**211**', '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
      ['Memo: Screener basis (adds the ₹45 cr exceptional gain, nets the joint-venture loss)', n0(A.otherIncome[b]), '', '', ''],
    ], source: 'Annual Report FY26 note 32; Screener.in; GAM Research' } },
    { callout: `**Reconciliation.** Our ₹140 cr is below FY26's ₹${n0(A.otherIncome[b])} cr and the trailing-twelve-month ₹${n0(ttm.otherIncome)} cr on Screener because those include a ₹45 cr exceptional land-rights gain and ₹70 cr of derivative gains. Q1FY27 other income was ₹35 cr, a ₹142 cr annual rate.` },
    { exhibit: { type: 'rows', title: 'Group P&L and cash flow summary (₹ crore)', from: 'FY24', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the recent run-rate (no broker estimates exist)', head: ['', 'FY26 reported', 'FY26 underlying', 'TTM to Q1FY27', 'GAM FY27E', 'GAM FY28E', 'GAM FY29E'], rows: [
      ['Revenue (₹ cr)', n0(A.sales[b]), '–', n0(ttm.sales), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA (₹ cr)', n0(A.ebitda[b]), n0(A.ebitda[b] - 132.52 - 77.28), n0(ttm.ebitda), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['Finance cost (₹ cr)', n0(A.interest[b]), '263', n0(ttm.interest), '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}'],
      ['EPS (₹)', n1(A.eps[b]), '~5.1', n1(ttmEps), '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}'],
    ], source: 'Screener.in (FY26, TTM), results notes, GAM Research. Underlying = on the new Thal norm, without earlier-year freight subsidy, the exceptional gain and one-off interest' } },
    { callout: `**The forecast in one paragraph.** FY27E EPS of ₹{{F.eps.0|n1}} is ₹${n1(q1Eps)} already reported for Q1 plus ~₹${n1(restEps / 3)} a quarter, with chemicals still earning ~24%. FY28E falls to ₹{{F.eps.1|n1}}: chemicals back to 20% on normal prices (−₹${n0(F.seg.ic.adjEbitda[0] - F.seg.ic.adjEbitda[1])} cr), depreciation up ₹${n0(F.dep[1] - F.dep[0])} cr and interest up ₹${AS.interest[1] - AS.interest[0]} cr as the NPK plant is finished and Talcher equity is paid, partly offset by a fertiliser result without the prior-year norm charge (+₹${n0(F.seg.fert.adjEbitda[1] - F.seg.fert.adjEbitda[0])} cr). FY29E is ₹{{F.eps.2|n1}}. Sep-28E EPS of ₹${n1(epsSep28)} is below the underlying FY26 figure of ~₹5.1: RCF spends ₹3,200 cr on plants over three years and, on our numbers, no profit.` },
  ],
};

// ---------------------------------------------------------------- Street
const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker covers RCF',
  blocks: [
    { p: 'We found no broker research on RCF with a target, method or estimates dated in the last several years. The only report on Trendlyne is an IDBI Capital monthly note from January 2018 (Buy, ₹125). Consensus pages show retail polls and model-generated scores, not broker numbers. There is therefore no street median target, no consensus EPS and no street method to follow; our primary method follows the published GAM Research fertiliser reports (P/E on Sep-28E EPS). The nearest thing to an outside view is ICRA\'s credit rationale of 17-Jul-2026.' },
    { exhibit: { type: 'table', title: 'Where we looked', head: ['Where', 'What we found', 'A standing broker view?'], wide: [1], rows: D.street.searched.map(s => [s.where, rs(s.found), s.standing]), source: 'Trendlyne, consensus aggregators, web search (results dated to 30-Sep-2026), ICRA' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(c => [rs(c.point), c.who.replace('ar2026', 'Annual Report FY26')]), source: 'Company filings, ICRA (17-Jul-2026), GAM Research' } },
    { callout: `**What the price implies.** At ₹${n0(price)} RCF trades on ${n1(price / ttmEps)}x reported trailing EPS (₹${n1(ttmEps)}), which looks cheap against its history. But ₹${n1(ttmEps)} contains the items listed above and a war-time quarter. On our Sep-28E EPS the price is ${n1(price / epsSep28)}x. A buyer today is assuming either that chemicals keep earning near Q1FY27 levels or that the Government gives back in fixed costs what it took in energy norms.` },
  ],
};

module.exports = { ownership, governance, forecasts, street };
