// MAPMYINDIA report, part 3b: ownership (named holders, Jun-2026), management and governance scorecard, our forecasts vs the
// street. As of 30-Sep-2026.
const X = require('./MAPMYINDIA.ctx');
const { C, D, F, A, AS, n0, n1, n2, pc1, b, CONS, JME, BUILD, EPSX, OI, shares } = X;
const G = C.governance, ARI = D.street.estimates['Arihant Capital'];
const vs = (ours, theirs) => pc1((ours / theirs - 1) * 100);

const ownership = base => ({ ...base, blocks: [
  { p: `The founders control the company: promoters held ${D.ownership.categories.promoters}% at Jun-2026 (Rakesh Verma 41.39% and Rashmi Verma 9.50% at Mar-26). PhonePe, the payments company, is the largest outside holder at 13.7%; the annual report says it "transferred 27,21,000 equity shares to an external investor" in FY26, taking its stake from 18.74% to 13.65%, and it can nominate a director. Zenrin, the Japanese map maker, holds 3.4%. Domestic funds hold ${D.ownership.categories.diis}% (Tata Small Cap Fund 5.1%, ICICI Prudential 3.2%). Foreign portfolio investors' share has fallen from 6.41% at Jun-2024 to ${D.ownership.categories.fiis}% at Jun-2026, while the number of shareholders has stayed near 1.5 lakh.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Named holders (30-Jun-2026 unless stated)', head: ['Holder', '% of shares'], rows: D.ownership.named.map(([k, v]) => [k, n1(v) + '%']).concat([['Public and others (balance)', '–']]), source: D.ownership.src + '. ' + D.ownership.notes } },
  { callout: 'A 51% promoter block plus PhonePe and Zenrin leaves a free float of about a third, in a stock with a market value under ₹5,000 cr. PhonePe is a long-standing holder that has already reduced once; what it does with the remaining 13.7% is a supply question we cannot answer from public sources.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance flag AMBER: frugal, founder-run and cash-rich, with one episode in late 2024 that investors should remember',
  blocks: [
    { p: 'MapmyIndia is run by the family that founded it. Rakesh Verma is co-founder, managing director and group chairman; Rashmi Verma is co-founder and executive director (technology); their son Rohan Verma was chief executive until 31-Mar-2025, then a non-executive director and managing director of the government subsidiary, and has been Joint Managing Director since 1-Jul-2026. A daughter, Rakhi Prasad, is also on the board. The three executives were each paid ₹1.5 cr in FY26, modest for a company earning ₹134 cr.' },
    { h: 'The consumer-venture episode (Nov-Dec 2024)' },
    { p: `In late November 2024, as reported, the company said Rohan Verma would leave his executive role from 31-Mar-2025 to lead a new consumer (B2C) company. As reported by Entrackr on 3-Dec-2024, the board had "approved an investment of Rs 10 lakh for a 10% equity stake" in his new entity and "an additional Rs 35 crore through Compulsorily Convertible Debentures". A Business Standard headline of 3-Dec-2024 says the stock fell 12% in two days. The same day Entrackr reported that the company "has decided not to proceed with the previously announced Rs 35 crore investment", and, citing the Economic Times, that it would still take the 10% stake for ₹10 lakh. We have not read the exchange filings themselves, and our sources do not say what became of the venture or the 10% stake. What the record shows afterwards: he did step down as CEO, ran the government subsidiary in FY26, and returned as Joint MD in July 2026.` },
    { p: 'Our reading (an inference, not a finding by any regulator): the board first approved a structure in which a listed company would fund a business 90% owned by a promoter-family executive, and changed it only after minority investors objected. Nothing unlawful is alleged in our sources and the money was not spent. But it tells investors how the cash pile might be used, and that the independent directors did not stop the first version.' },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Test', 'Finding', 'Score'], wide: [1], rows: [
      ['Promoter stake and pledges', `${D.ownership.categories.promoters}% at Jun-2026; no pledge found in our sources.`, 'GREEN'],
      ['Related-party dealings', `${G.relatedParties.text}`, 'GREEN: small'],
      ['Use of company cash for promoter interests', 'The Nov-2024 plan to put ₹35 cr into the CEO\'s own venture; withdrawn after objections (reported 3-Dec-2024).', 'AMBER'],
      ['Board and succession', 'Three family executives and a fourth family director; succession from father to son is now explicit (Joint MD from 1-Jul-2026). PhonePe had a nominee director until May-2025.', 'AMBER: family-heavy'],
      ['Pay', G.pay.text, 'GREEN'],
      ['Accounts and audit', 'Unmodified opinion; auditor changed in FY26; two prior-period errors corrected (note 45).', 'AMBER'],
      ['Disclosure', 'Good unit data once a year (order book, customers, vehicles). But no order-book split by customer group, the car maker is not named, the segment framework changed in Q1FY27, and no growth guidance is given.', 'AMBER'],
      ['Capital allocation', 'Payout 14% with cash above a year\'s revenue; small strategic stakes counted as cash equivalents.', 'AMBER'],
    ], source: 'AR FY26; company calls; Entrackr and Business Standard (3-Dec-2024); GAM. Scores are our judgement.' } },
    { callout: '**Overall: AMBER.** Not a governance problem stock: the founders own half of it, pay themselves little, and there is no debt, pledge or regulatory action in our sources. But the 2024 episode, a family-dominated board and a cash pile with no stated purpose keep it short of GREEN.' },
  ],
};

const yrs = F.years, pat = k => k.patCr, row = (name, f) => [name, ...yrs.map(f)];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our EPS is ${n0(-(F.eps[1] / CONS.eps.FY28E - 1) * 100)}% below consensus for FY28E: lower growth, no margin recovery`,
  blocks: [
    { p: `We forecast revenue of ₹${F.sales.map(n0).join(' / ')} cr and EPS of ₹${F.eps.map(n2).join(' / ')} for FY27-29E. Consensus (Bloomberg, as printed in JM Financial's note of 5-Aug-2026) has revenue of ₹${yrs.map(y => n0(CONS.revenueCr[y])).join(' / ')} cr and EPS of ₹${yrs.map(y => n2(CONS.eps[y])).join(' / ')}. The gap has two parts. **Growth:** consensus assumes +27% / +24% / +18%; we assume 16-17%, the rate the order book actually supports on the FY25-26 conversion ratios. **Margin:** the street assumes 38-40%; we hold ~36% on the company's basis because the product mix is shifting to IoT. If the street is right on both, FY28E EPS is ~₹${n0(CONS.eps.FY28E)} and the stock is on ${n1(X.price / CONS.eps.FY28E)}x.` },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', ...yrs], rows: [
      { hl: true, cells: ['**Revenue (₹ cr): GAM**', ...F.sales.map(v => `**${n0(v)}**`)] },
      row('Bloomberg consensus (5-Aug-2026)', y => n0(CONS.revenueCr[y])), row('JM Financial (5-Aug-2026)', y => n0(JME.revenueCr[y])), row('Arihant (5-Jun-2026)', y => n0(ARI.revenueCr[y])),
      row('GAM vs consensus', (y, i) => vs(F.sales[i], CONS.revenueCr[y])),
      { hl: true, cells: ['**EBITDA margin: GAM (company basis)**', ...BUILD.map(r => `**${n1(r.pctCo)}%**`)] },
      row('Bloomberg consensus', y => n1(CONS.ebitdaMarginPct[y]) + '%'), row('JM Financial', y => n1(JME.ebitdaMarginPct[y]) + '%'), row('Arihant', y => n1(ARI.ebitdaMarginPct[y]) + '%'),
      { hl: true, cells: ['**Net profit (₹ cr): GAM**', ...F.pat.map(v => `**${n0(v)}**`)] },
      row('Bloomberg consensus', y => n0(pat(CONS)[y])), row('JM Financial', y => n0(pat(JME)[y])), row('Arihant', y => n0(pat(ARI)[y])),
      { hl: true, cells: ['**EPS (₹): GAM**', ...F.eps.map(v => `**${n2(v)}**`)] },
      row('Bloomberg consensus', y => n2(CONS.eps[y])), row('JM Financial', y => n2(JME.eps[y])), row('Arihant', y => n2(ARI.eps[y])),
      row('GAM vs consensus', (y, i) => vs(F.eps[i], CONS.eps[y])),
    ], source: 'JM Financial result note, 5-Aug-2026 (its own estimates and Bloomberg consensus, exhibits 6-7); Arihant Capital sales note, 5-Jun-2026; GAM. Our model margin on Screener\'s basis (after JV losses) is ' + F.ebitdaMargin.map(n1).join('% / ') + '%.' } },
    { exhibit: { type: 'table', title: 'Forecast drivers and why', head: ['Driver', 'FY26', ...yrs, 'Why'], wide: [5], rows: [
      ['Revenue growth', pc1(A.salesGrowth[b]), ...BUILD.map(r => pc1(r.growth)), X.ASJ._revenueWhy],
      ['EBITDA margin (Screener basis)', n1(A.ebitdaMargin[b]) + '%', ...F.ebitdaMargin.map(v => n1(v) + '%'), X.ASJ._marginWhy],
      ['Depreciation and amortisation (₹ cr)', n0(A.dep[b]), ...F.dep.map(n0), X.ASJ._depWhy],
      ['Capex (₹ cr)', n0(A.capex[b]), ...F.capex.map(n0), X.ASJ._capexWhy],
      ['Other income (₹ cr)', n0(A.otherIncome[b]), ...OI.map(o => n1(o.total)), 'Built from treasury yield; see the earnings-quality chapter.'],
      ['Tax rate', `${A.taxPct[b]}%`, ...AS.taxRate.map(v => v + '%'), X.ASJ._taxWhy],
      ['Payout', `${A.payout[b]}%`, ...AS.payout.map(v => v + '%'), X.ASJ._payoutWhy],
      ['EPS before other income (₹)', n2(EPSX[2].core), ...EPSX.slice(3).map(e => n2(e.core)), `EPS less other income after tax, on ${n2(shares)} cr shares.`],
    ], source: 'GAM Research (assumptions.json); FY26 from Screener.in' } },
  ],
};

module.exports = { ownership, governance, forecasts };
