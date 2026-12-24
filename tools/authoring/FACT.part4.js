// FACT report, part B-4: ownership, governance, forecasts, street view.
const X = require('./FACT.ctx');
const { F, V, C, D, AS, A, A26, Q1, BS, b, n0, n1, n2, price, sh, mcap, epsSep28, peMult, ttmEps, sharesActual } = X;
const O = D.ownership, G = C.governance;

const ownership = base => ({ ...base, blocks: [
  { p: `The President of India holds 90.00% of FACT through the Department of Fertilizers. A second government-category holder has a further ${O.government}% (Screener showed this block as domestic institutions until June 2025; the holder's name is not in the sources we could read). At June 2026 foreign investors held ${O.fii}%, domestic institutions ${O.dii}% and the public ${O.public}%, spread over ${n0(O.shareholders)} shareholders, most of them with fewer than 100 shares (88% of holders, Annual Report FY26). Shares outside the two government holders are worth ~₹${n0(mcap * (O.fii + O.dii + O.public) / 100)} cr at the 30-Sep-2026 price.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders at June 2026', head: ['Holder', 'Stake', 'Note'], wide: [2], rows: [
    ['President of India (Government of India)', '90.00%', 'Unchanged throughout the period shown'],
    ['Government category (second holder)', `${O.government}%`, 'Shown as DIIs on Screener until Jun-2025'],
    ['Foreign portfolio investors', `${O.fii}%`, ''],
    ['Domestic institutions', `${O.dii}%`, ''],
    ['Public', `${O.public}%`, `${n0(O.shareholders)} shareholders`],
  ], source: 'BSE shareholding pattern for Jun-2026 (via Screener.in); Annual Report FY26 (distribution of shareholding)' } },
  { callout: '**A price set by ~1% of the shares.** With 99% held by government entities, a small amount of retail buying or selling moves the price a long way; there is no institution, broker or index arbitrage to anchor it to value. Two risks follow. Minimum public shareholding rules require 25% eventually, so the Government may have to sell shares into a thin market (supply). And the stock can stay far above fundamental value for years, which is a timing risk to a SELL, not a reason to change the value.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: run by the ministry; boards short of independent directors',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people (Annual Report FY26)', head: ['Name', 'Role', 'Note'], wide: [2], rows: [
      ['S. Sakthimani', 'Chairman & Managing Director, and Director (Finance)', 'Succeeded S.C. Mudgerikar (CMD up to 31-Dec-2025); signs the FY26 results in both roles'],
      ['Pradeep Kumar C.', 'Chief Financial Officer', 'Signs the results with the CMD'],
      ['Government nominee directors (2)', 'Department of Fertilizers', 'Manikkuttan R., Santosh Kumar'],
      ['Independent directors', 'Appointed by the Government', 'Exits on 30-Mar-2026, 04-May-2026 and 19-Jun-2026; two new names on the 2026 AGM agenda'],
    ], source: 'Annual Report FY26 (corporate information, Board\'s report)' } },
    { verdicts: [
      ['Board composition', 'Weak', 'Secretarial auditor: fewer than one-third independent directors from 01-Apr-2025 to 04-May-2025; the 50%-independent rule for a board without a non-executive chair not met "during the period under review"; no independent woman director until 04-May-2025; audit and nomination committees not validly constituted until early May 2025.', 'FACT replies that the Government appoints directors; the gaps recur across Government companies.'],
      ['Who decides', 'Weak', 'Capacity, land sales, the restructuring, CAPEX 2.0 and even the dividend are decided in Delhi: the FY25 dividend was raised from ₹0.20 to ₹0.39 a share after a Government committee asked for ₹25 cr (Annual Report FY25), in a year FACT earned ₹41 cr.', 'Minority interests are not part of the decision.'],
      ['Disclosure', 'Weak', 'No earnings calls or investor presentations; results are scanned PDFs; no product volumes in quarterly results.', 'Investors learn of shutdowns from a results note.'],
      ['Audit and controls', 'Moderate', 'Unmodified opinion; key audit matter on subsidy recognition; land records not reconciled; FY25 restated for "errors or omission".', 'No qualification, but weak records.'],
      ['Joint venture', 'Weak', 'FACT-RCF Building Products (50:50 with RCF) ended in insolvency; FACT is appealing at NCLAT over 11 acres of its land included in the resolution plan.', 'A small loss, already provided; shows execution outside fertiliser.'],
      ['Related parties and pay', 'Strong', 'Directors on government pay scales; main counterparties are other government companies (BPCL, MRPL, IOCL, CIL).', 'No promoter-enrichment risk.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY26 (Board\'s report incl. secretarial audit observations, published 05-Sep-2026); Annual Report FY25' },
    { callout: '**Governance flag: AMBER.** No sign of money leaving the company wrongly. The problems are structural: an owner that sets prices, projects, dividends and board seats, listing-rule gaps the company cannot fix itself, and almost no communication with minority shareholders.' },
  ],
};

const q1Eps = Q1.eps, restEps = F.eps[0] - q1Eps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: another loss in FY27E, then EPS of ₹1-1.5',
  blocks: [
    { p: `We model FACT as one line (revenue growth and EBITDA margin) because fertiliser is 99.6% of revenue. Revenue grows ${AS.revenueGrowth.map(v => v + '%').join(' / ')} in FY27-29E (₹{{F.sales.0|num}} / ₹{{F.sales.1|num}} / ₹{{F.sales.2|num}} cr): a flat FY27E with plant shutdowns after Q1, then the new NP plant. EBITDA margin ${AS.ebitdaMargin.map(v => v + '%').join(' / ')}. Below EBITDA: depreciation ₹${F.dep.map(n0).join(' / ')} cr; other income ₹${AS.otherIncome.join(' / ')} cr (deposit interest ~7.5% on ~₹1,500 cr plus rent); finance cost entered directly at ₹${AS.interest.join(' / ')} cr (13.5% on the Government loan, ~₹239 cr, plus leases and working capital); tax nil in FY27E, 25% after. FACT gives no guidance and holds no calls, so every number here is ours.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY24', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Interest and dividend income on deposits', '164', '31', '118', '108', '108'],
      ['Rent, scrap, township and sundry', '12', '3', '12', '12', '12'],
      { hl: true, cells: ['**Other income**', `**${n0(A.otherIncome[b])}**`, '**34**', '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
    ], source: 'Annual Report FY26 Note 48 (interest and dividend income ₹164.32 cr); Q1FY27 segment table (₹30.81 cr); GAM Research' } },
    { exhibit: { type: 'table', title: 'GAM vs the recent run-rate (no broker estimates exist)', head: ['', 'FY24', 'FY25', 'FY26', 'TTM to Q1FY27', 'GAM FY27E', 'GAM FY28E', 'GAM FY29E'], rows: [
      ['Revenue (₹ cr)', n0(A.sales[b - 2]), n0(A.sales[b - 1]), n0(A.sales[b]), n0(A.ttm.sales), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA (₹ cr)', n0(A.ebitda[b - 2]), n0(A.ebitda[b - 1]), n0(A.ebitda[b]), n0(A.ttm.ebitda), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['Finance cost (₹ cr)', n0(A.interest[b - 2]), n0(A.interest[b - 1]), n0(A.interest[b]), n0(A.ttm.interest), '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}'],
      ['EPS (₹)', n2(A.eps[b - 2]), n2(A.eps[b - 1]), n2(A.eps[b]), n2(ttmEps), '{{F.eps.0|n2}}', '{{F.eps.1|n2}}', '{{F.eps.2|n2}}'],
    ], source: 'Screener.in (standalone; TTM = Q2FY26 to Q1FY27), GAM Research' } },
    { callout: `**The forecast in one paragraph.** FY27E EPS of ₹{{F.eps.0|n2}} is ₹${n2(q1Eps)} already reported in Q1 plus ~₹${n2(restEps / 3)} a quarter. FY28E turns to ₹{{F.eps.1|n2}}: the NP plant and normal input prices take EBITDA to ₹{{F.ebitda.1|num}} cr, just enough to clear ~₹${AS.interest[1]} cr of interest. Sep-28E EPS is ₹${n2(epsSep28)}: at ₹${n0(price)} the stock trades at ${n0(price / epsSep28)}x it. Even FACT's best recent year, FY24 (EBITDA ₹${n0(A.ebitda[b - 2])} cr), would give EPS of only ~₹${n1((A.ebitda[b - 2] + 120 - AS.interest[1] - F.dep[1]) * 0.75 / sh)} with today's interest bill.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker covers FACT',
  blocks: [
    { p: D.street.note },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument and our answer'], wide: [0], rows: D.critiques.map(c => [c]), source: 'GAM Research; sources as in the chapters above' } },
    { callout: `**What the price implies.** At ₹${n0(price)} (market value ₹${n0(mcap)} cr) FACT trades at ${n1(price / X.bvps26)}x book value and ${n0(price / epsSep28)}x our Sep-28E EPS. On FY23's record profit (₹613 cr) the market value would still be ${n0(mcap / 613)}x earnings. A buyer is not paying for the fertiliser business; he is paying for a hope that the Government writes off the loan and unlocks land, plus the scarcity of a stock 99% held by government entities. The next chapter puts numbers on that hope.` },
  ],
};

module.exports = { ownership, governance, forecasts, street };
