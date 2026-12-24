// IDBI Bank report, part B: cover, story in charts, and the merger of part2-6 (business, history and the sale, industry,
// tailwind test, loan book, spread and NIM, asset quality, deposits, capital and the sale, ROA tree, moat, Q1FY27 and
// guidance, earnings quality, ownership and MPS, governance, forecasts, street, valuation, verdict, glossary, notes).
// Shared inputs in IDBI.ctx.js. Forecast and valuation figures are live tokens that follow assumptions.json.
const X = require('./IDBI.ctx');
const { F, V, n0, n1, n2, pc, x2, price, pbMult, bvSep28, PB21, SET, fwdPb, fwdPbNow, trailPbNow, rating, Q1, mv, deal, PE21 } = X;
const P2 = require('./IDBI.part2'), P3 = require('./IDBI.part3'), P4 = require('./IDBI.part4'), P5 = require('./IDBI.part5'), P6 = require('./IDBI.part6');

const cover = {
  headline: 'IDBI Bank: the clean-up profits are ending and the sale price is already in the share price; HOLD',
  lead: `IDBI Bank is a ₹2.59 lakh crore lender (70% retail, 30% corporate) funded by ₹3.26 lakh crore of deposits with a 43.6% CASA ratio, owned 49.24% by LIC and 45.48% by the government, which are selling 60.72% with management control. On ${X.ASOF_TXT} revised bids from Fairfax and Emirates NBD (received 13-Jul-2026) were still being evaluated; the only price in the public domain was a press-reported Fairfax bid of **₹${deal.bid} a share**, 1.5% below the ₹${n1(price)} close. No broker covers the stock. Reported profit (₹9,237 cr in FY26) was lifted by provision write-backs, bond gains and tax-refund interest; we forecast ₹${n0(F.pat[0])} cr in FY27E and ROE of ~9%. Applying **${x2(pbMult)}x to Sep-28E book of ₹${n1(bvSep28)}** (its own ${x2(PB21.med)}x median forward P/B since Apr-2021 × the PSU-bank set's ${X.pc1(SET.move)} move) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The sale sets a floor only if it closes', p: `A deal at the reported ₹${deal.bid} values the 60.72% at ~₹${n0(deal.valueCr)} cr and the bank at ${x2(deal.pbScreener)}x Mar-26 book (${x2(deal.pbBank)}x the bank's own book excluding revaluation reserves). Minority holders own only 5.28%; they would see the deal price only through the open offer that SEBI's takeover rules require of the buyer. By 30-Sep the government had named no preferred bidder and no Cabinet, RBI or CCI approval had been given; the first round in February 2026 had failed on price.` },
    { h: 'Reported profit overstates the business', p: `FY26 profit included a ₹1,088 cr net provision write-back, ₹2,795 cr of gains on investments, ₹880 cr of recoveries from written-off loans and ₹329 cr of interest on tax refunds. NII fell 8% in FY26. Q1FY27 again had a ₹637 cr write-back (₹703 cr from investment depreciation). On our numbers profit falls to ₹${n0(F.pat[0])} cr in FY27E and ROE to {{F.roe.0|pct}}, against a ${n1(V.ke)}% cost of equity.` },
    { h: 'A clean but slow franchise', p: 'Gross NPAs 2.30%, net NPAs 0.16% and a 99.3% coverage ratio (Jun-26) make it one of the cleanest books among state-owned banks. But deposits grew 10% (CASA share down from 50% in FY24 to 43.6%), the loan yield fell from 9.11% to 8.46% in a year, and management guides business growth of only 12-13%. Capital of 26.9% is far above need and drags ROE.' },
    { h: 'The multiple is where it usually is', p: `At ₹${n1(price)} the stock trades at ${x2(fwdPbNow)}x our FY28E book and ${x2(trailPbNow)}x Mar-26 book, close to its own forward median of ${x2(PB21.med)}x since Apr-2021 (forward P/E ${n1(X.fwdPeNow)}x vs a ${n1(PE21.med)}x median). Our rule-based ${x2(pbMult)}x leaves {{dcf.upside|chg}}: not enough for a BUY while the sale outcome is binary and earnings are falling.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg advances', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Government decision on the revised bids (Fairfax, Emirates NBD): naming of a preferred bidder, Cabinet (CCEA) approval, then RBI and CCI approvals and a SEBI open offer.',
    'Q2FY27 results (due by mid-November 2026): whether provision write-backs and treasury gains continue.',
    'Classification of the government\'s residual ~15% as public after a sale, and the acquirer\'s one-year path to 25% public shareholding (SEBI, Jan-2023).',
    'Dividend: none was paid for FY26; a resumption would signal how the new owner treats the surplus capital.',
    'Expected-credit-loss provisioning for banks (RBI) and the bank\'s ₹55,555 cr pool of written-off loans still under recovery.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QK = X.QK;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances doubled from FY21 to FY26', unit: 'Net advances at March (₹ \'000 crore); FY27-29E GAM', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates' },
      { type: 'line', title: 'Gross NPA: 19% in FY22, 2.3% now', unit: 'Gross and net NPA (% of advances), March', x: X.C.annualKpis.filter(r => r.gnpa != null).map(r => r.fy), series: [{ name: 'Gross NPA', values: X.C.annualKpis.filter(r => r.gnpa != null).map(r => r.gnpa), fmt: 'pct' }, { name: 'Net NPA', values: X.C.annualKpis.filter(r => r.gnpa != null).map(r => r.nnpa), fmt: 'pct' }], labels: 'all', min: 0, max: 21, source: 'Company presentations (FY22, FY24, Q4FY26)' },
    ] },
    { pair: [
      { type: 'column', title: 'Credit cost: from 2.8% to a write-back, then back up', unit: 'Provisions ÷ average advances (%); FY27-29E GAM', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', source: 'Company, Screener.in; GAM estimates' },
      { type: 'column', title: 'Other income: FY26 was swollen by bond gains', unit: 'Screener other income (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE: peak in FY26, ~9% from FY27E', unit: 'ROE and ROA on total assets (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 16, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'CASA share has slipped ~13pp since FY22', unit: 'CASA ÷ deposits (%), period-end', x: ['FY22', 'FY24', 'FY26', 'Q1FY27'], series: [{ name: 'CASA ratio', values: [X.AK.FY22.casa, X.AK.FY24.casa, X.AK.FY26.casa, Q1.casaRatio], fmt: 'pct' }], labels: 'all', min: 30, max: 60, source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${x2(fwdPbNow)}x now vs a ${x2(PB21.med)}x median`, unit: `Price ÷ next full-year book (x); orange line = our ${x2(pbMult)}x`, x: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PB21.med * 100) / 100, text: `Median since Apr-2021: ${x2(PB21.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices and book; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the reported bids and the price', unit: `₹ per share; CMP ₹${n1(price)}`, x: ['Fairfax bid (Jun report)', 'Fairfax bid (Jul report)', 'Bear', 'GAM (base)', 'Bull'], series: [{ name: 'Value', values: [X.SALE.reportedJuneBid, X.SALE.reportedBid, X.M.forecast.scenarios.bear.tp, V.tp, X.M.forecast.scenarios.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Business Today (25-Jun and 15-Jul-2026, citing Moneycontrol and The Economic Times); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P3.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
