// IDFC First Bank report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in IDFCFIRSTB.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./IDFCFIRSTB.ctx');
const { F, V, SG, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, PB, fwdPb, fwdPbNow, rating, ST, Q1, mv, setMove, SENS, tpMed, tpLo, tpHi, bvpsJun26, ownTrail } = X;
const P2 = require('./IDFCFIRSTB.part2'), P3 = require('./IDFCFIRSTB.part3'), P4 = require('./IDFCFIRSTB.part4'), P5 = require('./IDFCFIRSTB.part5'), P6 = require('./IDFCFIRSTB.part6');

const cover = {
  headline: 'The turnaround is real and the rule says BUY, but the price already assumes returns IDFC First has never earned',
  lead: `IDFC First Bank is a ₹3.05 lakh crore lender built by merging Capital First's retail-loan engine with IDFC Bank's licence in 2018: 79% of loans are retail, rural and small-business, half of deposits are current and savings accounts, and the bank still spends ~71% of its income on costs. After the microfinance crisis (FY25) and a ₹590 cr fraud (Feb-2026), Q1FY27 delivered a record ₹1,075 cr profit and management raised its FY27 guidance to a ~1% ROA. The street values banks on **P/B or P/ABV (1.4-1.55x FY28E book; targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)})**. Our house rule takes the stock's own forward P/B median since 2021 (${PB.med}x) and lifts it by the mid-size private-bank set's re-rating (${pc1(setMove)}): **${pbMult}x Sep-28E book of ₹${n1(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** We flag it: the set re-rated while IDFC First did not (${pc1(ownTrail.moveTrail)} vs its own median), and on returns the stock is fully priced (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}). The value we would underwrite is ~₹${SENS.allNine.tp} (all nine banks' move, near the street). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A genuine retail franchise, finally with cheap deposits', p: `Customer deposits grew from ₹38,455 cr at the merger to ₹${n0(Q1.customerDeposits)} cr (Jun-2026); the CASA ratio rose from 8.7% to ${Q1.casaRatio}% and the cost of funds fell to ${Q1.costOfFunds}%. Retail, rural and MSME loans have run at ~2% gross NPA for 15 years. Gross NPA is at a record low of ${Q1.gnpa}% (net ${Q1.nnpa}%).` },
    { h: 'Operating leverage is the whole case', p: `Revenue grows ~20% a year; management guides cost growth of 13-14% and a cost-to-income ratio below 70% (70.7% in Q1). With credit cost at ~1.5-1.6% (guided, cut from 1.7-1.8%), our EPS goes from ₹1.87 (FY26) to ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} (FY27-29E) and ROE from ~4% to {{F.roe.2|pct}}.` },
    { h: 'But returns stay below the cost of equity', p: `Even in FY29E our ROE ({{F.roe.2|pct}}) is below a ${n1(V.ke)}% cost of equity, and ~20% loan growth consumes capital faster than ~10-12% ROE replaces it: CET1 (${Q1.cet1}%) drifts down and another raise is likely (₹7,500 cr was raised at ₹60 in 2025). Justified P/B and residual income (₹${n0(mv('jpb').value)}-₹${n0(mv('ri').value)}) sit below the price; the market already prices a long-run ROE of ~{{dcf.impliedRoe|pct0}}.` },
    { h: 'The rule-based target leans on other banks\' re-rating', p: `At ₹${n1(price)} the stock is ${n2(fwdPbNow)}x our FY28E book, in line with its ${PB.med}x median since 2021. Our ${pbMult}x comes from that median times the ${pc1(setMove)} re-rating of Federal, AU, City Union and Karur Vysya, which earn 1.2-2.0% ROA. Without the sector factor the target is ~₹${SENS.noFactor.tp}; with the large banks' de-rating ~₹${SENS.large.tp}. We publish on the rule and flag it.` },
  ],
  keyRows: [['Loans (₹ cr)', 'aum', 'num'], ['Loan growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['Cost-to-income', 'costToIncome', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether opex growth stays near 13-14% and credit cost near the 1.5-1.6% guide without the Q1 one-offs (tax-refund interest, ₹181 cr treasury gain).',
    'Microfinance: the book (₹6,698 cr, 93% CGFMU-guaranteed) stopped shrinking; disbursements doubled year on year in Q1.',
    'Capital: CET1 13.33% at Jun-2026; any equity raise would dilute book per share (₹7,500 cr was raised at ₹60 in 2025).',
    'ECL transition: RBI\'s final expected-credit-loss rules for banks; management expects a "quite neutral" capital impact.',
    'Recoveries from the ₹590 cr Haryana fraud (none booked by Q1FY27) and the outcome of the investigation.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), keys = SG.lines.map(l => l.key);
const nm = Object.fromEntries(SG.lines.map(l => [l.key, l.name.replace(/ \(.*\)$/, '')]));
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Loans: ~23% a year since FY22, ~20% ahead', unit: 'Loans incl. credit investments at March (₹ \'000 crore); FY27-29E GAM', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Loans', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates' },
      { type: 'hbar', title: 'A retail bank now: wholesale is 21% of loans', unit: 'Share of loans, Jun-2026 (%)', x: keys.map(k => nm[k]), series: [{ name: 'Share', values: keys.map(k => Math.round(QN[k] / QN.total * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p31' },
    ] },
    { pair: [
      { type: 'column', title: 'Credit cost: the MFI spike is passing', unit: 'Provisions ÷ average loans (%); FY27-29E GAM', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 3, source: 'Company, Screener.in; GAM estimates' },
      { type: 'line', title: 'Cost-to-income falls only slowly', unit: 'Opex ÷ (NII + fees), %', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Cost-to-income', ref: 'fin.costToIncome', fmt: 'pct' }], labels: 'all', min: 55, max: 85, source: 'Company, Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Book per share: +80% since Mar-2021, helped by issues above book', unit: 'Book value per share at March (₹)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'ROE and ROA: recovering, still below the cost of equity', unit: 'ROE and ROA on total assets (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 14, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${n2(PB.now)}x now, at its ${PB.med}x median since 2021`, unit: `Price ÷ next-but-one March book (x); orange line = our ${pbMult}x`, x: fwdPb.filter(x => x[0] >= '2019-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2019-04-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: PB.med, text: `Median since 2021: ${PB.med}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices and book value; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (post-Q1FY27 targets)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and Business Today (26-28 Jul 2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
