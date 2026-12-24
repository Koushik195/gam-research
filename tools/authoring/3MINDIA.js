// Authoring source for the 3M India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener standalone = the whole company since the subsidiary merged;
// FY18-FY23 on the old consolidated basis, 3MINDIA.patch.js). Part B (3MINDIA.research.js + part2-6, shared ctx.js / ctx2.js) adds
// the research chapters. Usage: node tools/authoring/3MINDIA.js (runs 3MINDIA.val.js first; if multiples change, rebuild and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', '3MINDIA', 'research');
// The initiation text and multiples are frozen at 30-Sep-2026 (TCS.js precedent). Once the model rolls to a results-update date,
// the update is written by tools/authoring/3MINDIA.update-<Q>.js, and neither initiation.json nor the multiples are re-derived.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('3MINDIA: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
if (require.main === module && require('./3MINDIA.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js 3MINDIA, then this script again.'); process.exit(0); }
const X = require('./3MINDIA.ctx');
const { C, A, F26, ONE, AS, M, n0, n1, b, ix, cleanPat, cleanEps } = X;
const CON = JSON.parse(fs.readFileSync(path.join(RD, 'screener-consolidated.json'), 'utf8')).tables.ratios, STA = X.S.tables.ratios;
const RL = A.labels, per = l => `Mar 20${l.slice(2)}`;
const ratio = r => RL.map(l => { const T = +l.slice(2) < 24 ? CON : STA, i = T.periods.indexOf(per(l)); return i < 0 ? null : T.rows[r][i]; });
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = 'Screener.in (FY18-23 consolidated, FY24 onwards merged company); GAM Research';
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], RP = C.relatedParty;
const clean = l => cleanEps[l] || A.eps[ix(l)];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit before one-offs is up 2.6 times since FY22; reported EPS hides it',
  blocks: [
    { p: `Revenue went nowhere from FY18 to FY21, then nearly doubled: ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[b])} cr in FY26 (${Math.round(cg('sales', 'FY22', 'FY26'))}% a year since FY22). EBITDA margin rose from ${n1(A.ebitdaMargin[ix('FY21')])}% to ${n1(A.ebitdaMargin[b])}% as material cost fell from a peak of 63% of sales (FY22) to 58% and overheads were spread over more revenue.` },
    { p: `Reported EPS fell from ₹${n0(A.eps[ix('FY24')])} in FY24 to ₹${n0(A.eps[ix('FY25')])} and ₹${n0(A.eps[b])}, but only because the company settled two decades of tax disputes. **FY25** carries ₹${n1(ONE.vsvFY25)} cr of tax for FY05-FY14 (Vivad se Vishwas scheme). **FY26** carries ₹${n1(ONE.apaTotal)} cr of tax and interest for FY15-FY23 (Advance Pricing Agreement) and a net ₹${n1(ONE.labourNet)} cr labour-code charge. Without them EPS was ₹${n0(cleanEps.FY25)} in FY25 and ₹${n0(cleanEps.FY26)} in FY26.` },
    { pair: [
      { type: 'column', title: 'Revenue: flat to FY21, then 14% a year', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'line', title: 'EBITDA margin: 10% in FY21 to 19% in FY26', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 6, max: 22, source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'From reported to clean net profit (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Reported net profit', n1(A.pat[ix('FY25')]), n1(F26.pat)],
      ['Tax for FY05-FY14 (Vivad se Vishwas); small reversal in FY26', `+${n1(ONE.vsvFY25)}`, `−${n1(ONE.vsvReversalFY26)}`],
      ['Tax for FY15-FY23 (Advance Pricing Agreement)', '–', `+${n1(ONE.apaTax)}`],
      ['Interest on that tax (treated as not tax-deductible)', '–', `+${n1(ONE.apaInterest)}`],
      [`Labour-code gratuity charge: ₹${n1(ONE.labourQ3)} cr in Q3, ₹${n1(ONE.labourQ4Reversal)} cr reversed in Q4, after tax`, '–', `+${n1(ONE.labourNet * 0.74832)}`],
      { hl: true, cells: ['**Clean net profit**', `**${n1(cleanPat.FY25)}**`, `**${n1(cleanPat.FY26)}**`] },
      { hl: true, cells: ['**Clean EPS (₹)**', `**${n1(cleanEps.FY25)}**`, `**${n1(cleanEps.FY26)}**`] },
    ], source: 'AR FY26 (income-tax note, p212; exceptional items); Q3 and Q4FY26 filings; GAM calculations' } },
    { callout: `**Our view:** the company earns about ₹${n0(cleanEps.FY26)} a share, not ₹${n0(A.eps[b])}. ICICI Securities makes a similar adjustment (₹621 for FY26 before the year closed). The settlements cover years to FY23, so the old disputes are largely behind it; we forecast a normal ${AS.taxRate[0]}% tax rate.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & payouts', kicker: 'Capital allocation', title: 'Capital allocation: from paying nothing to paying out almost everything',
  blocks: [
    { p: `3M India paid no dividend before FY23, when it distributed ₹957.5 cr in one interim payment. Since then it has paid ₹950, ₹685, ₹535 and ₹506 a share for FY23 to FY26. In FY25 and FY26 only ₹160 a share was the "final" dividend; the rest was called special. Cash has halved from its FY24 peak: ₹${n0(A.cash[ix('FY24')])} cr to ₹${n0(A.cash[b])} cr at Mar-2026, before the ₹${n0(F26.dividendTotal)} cr FY26 dividend went out in Q2FY27.` },
    { pair: [
      { type: 'column', title: 'Dividend per share: first paid for FY23, lower each year since', unit: '₹ per share, by year declared for', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Dividend', values: [0, ...C.dividends.map(d => d[2])], fmt: 'num' }], labels: 'all', source: 'Annual reports FY23-FY26' },
      { type: 'line', title: 'ROCE: 12% in FY21 to 50% in FY26', unit: 'Return on capital employed (%)', x: RL.slice(1), series: [{ name: 'ROCE', values: ratio('ROCE %').slice(1), fmt: 'pct0' }], labels: 'all', min: 0, max: 60, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ...[['Cash from operations', 'cfo'], ['Net profit', 'pat'], ['Capex', 'capex'], ['Dividends paid', 'dividendsPaid']].map(([t, k]) => [t, n0(sumR(k, 'FY22', 'FY23')), n0(sumR(k, 'FY24', 'FY26')), n0(sumR(k, 'FY22', 'FY26'))]),
      { hl: true, cells: ['**Left over (before interest received and leases)**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow' } },
    { callout: `**So what:** high payouts suit a business that needs only ~1% of revenue in capex, and they explain a ROE near 40% in our forecasts. But interest income shrinks with the cash: ₹${n1(F26.interestIncomeFY25)} cr in FY25, ₹${n1(F26.interestIncome)} cr in FY26, about ₹${n0(M.forecast.F.otherIncome[0])} cr of total other income in our FY27E. We assume an 80% payout; the company has no stated policy that commits to it.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'No debt beyond leases; inventory is the line to watch',
  blocks: [
    { p: `The only borrowings are lease liabilities (₹${n0(A.borrowings[b])} cr). Working capital is creeping up: inventories rose 27% to ₹${n0(F26.inventory)} cr in FY26 against 14% revenue growth, which we read as dearer imported goods and more safety stock (the company does not explain it). Trade payables were ₹${n0(A.payables[b])} cr, of which ₹${n0(RP.payablesGroup)} cr is owed to 3M group companies: the parent's credit funds much of the stock.` },
    { pair: [
      { type: 'column', title: 'Inventories jumped in FY25 and FY26', unit: '₹ crore (year end)', x: L5, series: [['Trade receivables', 'receivables'], ['Inventories', 'inventories'], ['Trade payables', 'payables']].map(([name, k]) => ({ name, values: L5.map(l => A[k][ix(l)]), fmt: 'num' })), labels: 'none', source: 'Screener.in' },
      { type: 'line', title: 'Cash cycle: 19 days in FY24, 60 in FY26', unit: 'Days', x: RL, series: [['Debtor days', 'Debtor Days'], ['Inventory days', 'Inventory Days'], ['Payable days', 'Days Payable']].map(([name, r]) => ({ name, values: ratio(r), fmt: 'num' })), labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Lease liabilities', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank deposits', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash (cash less leases)**', ...L5.map(l => `**${n0(A.cash[ix(l)] - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
    ], source: 'Screener.in; AR FY26; GAM estimates' } },
    { p: `**Foreign exchange.** Unhedged foreign-currency payables were ₹${n0(C.fx.unhedgedPayables)} cr at Mar-2026, and a 1% move in the dollar changes pre-tax profit by ₹${n1(C.fx.sens1pct)} cr on those balances alone (AR FY26). The larger effect is on the cost of future imports. The annual report says the exposure is not material and that it does not hedge; FY26's exchange loss of ₹${n1(F26.fxLoss)} cr (₹${n1(F26.fxLossFY25)} cr in FY25) and the Q1FY27 margin suggest otherwise.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: 3M Company 75%, the most it may hold; a 25% free float',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutional holdings have barely moved in three years', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: '3M Company: 75% throughout', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

if (require.main === module) {
  const B = require('./3MINDIA.research');
  const report = {
    symbol: '3MINDIA', listing: 'NSE: 3MINDIA · BSE: 523395', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Diversified Industrials & Consumer',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: require('./3MINDIA.partA2').statements }),
    statementNotes: B.statementNotes,
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
module.exports = { financials, capital, balance, ownershipBase };
