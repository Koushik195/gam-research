// Authoring source for the RHI Magnesita India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (RHIM.research.js + part2-6, shared
// RHIM.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/RHIM.js  (runs RHIM.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'RHIM', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'RHIM.json');
if (require.main === module && require('./RHIM.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js RHIM, then this script again.'); process.exit(0); }
const X = require('./RHIM.ctx');
const RAT = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keep = RAT.periods.map((p, i) => [p.match(/Mar 20(\d\d)/)?.[1], i]).filter(([y]) => y && +y >= 19 && +y <= 26);
const RL = keep.map(([y]) => 'FY' + y), rat = key => keep.map(([, i]) => RAT.rows[key][i]);
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l), b = A.labels.length - 1;
const { n0, n1, C, epsCore, SA } = X;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = 'Company filings, Screener.in (consolidated), GAM Research';
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const nd = l => A.borrowings[ix(l)] - A.cashAndInvestments[ix(l)];
const coreY = [2022, 2023, 2024, 2025, 2026];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Sales doubled in four years; profit per share halved',
  blocks: [
    { p: `Revenue went from ₹${n0(A.sales[ix('FY22')])} cr (FY22) to ₹${n0(A.sales[b])} cr (FY26). Most of the jump came in FY23-24, when the Dalmia and Hi-Tech plants were added. Since then growth has been modest: −3% in FY25, +9% in FY26. The EBITDA margin (Screener basis, before other income) fell from ${A.ebitdaMargin[ix('FY22')].toFixed(1)}% to ${A.ebitdaMargin[b].toFixed(1)}%, for three reasons: the bought plants earn less, rivals added capacity and cut prices, and imported magnesia, freight and the dollar cost more. So EBITDA rose only ${Math.round((A.ebitda[b] / A.ebitda[ix('FY22')] - 1) * 100)}% on twice the sales. Below EBITDA, depreciation went from ₹34 cr to ₹197 cr, of which ₹84 cr is the yearly write-off of customer relationships and other assets bought with the deals.` },
    { pair: [
      { type: 'column', title: 'Revenue doubled with the 2023 acquisitions', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'line', title: 'EBITDA margin: 19.5% (FY22) to 11.0% (FY26)', unit: 'EBITDA margin (%, before other income)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: SRC },
    ] },
    { pair: [
      { type: 'column', title: 'Operating EBITDA per tonne has more than halved since FY22', unit: '₹ per tonne shipped', x: SA.map(a => a.fy), series: [{ name: 'EBITDA per tonne', values: SA.map(a => a.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in EBITDA; company shipments; GAM Research' },
      { type: 'column', title: 'EPS before impairments fell every year since FY22', unit: '₹ per share', x: coreY.map(y => 'FY' + (y - 2000)), series: [{ name: 'EPS before exceptional items', values: coreY.map(y => Math.round(epsCore[y] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Annual reports FY22-26; GAM Research' },
    ] },
    { callout: `**Our view:** FY26 looks like the low point, not because the industry has healed but because Q1FY27 showed a 13.6% margin after price surcharges. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E. That is still well short of FY22, and below FY24's ${A.ebitdaMargin[ix('FY24')].toFixed(1)}%.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'The Dalmia deal: ₹2,852 cr paid, ₹1,543 cr written off',
  blocks: [
    { p: `In January 2023 RHIM bought two businesses. **Dalmia Bharat Refractories' Indian plants** came for 2.7 cr new RHIM shares (enterprise value ₹2,852 cr). **Hi-Tech Chemicals' Jamshedpur plant** came for ₹879 cr in cash. Debt jumped to ₹1,589 cr and was then cut by selling shares: ₹900 cr to institutions at ₹572.70 (April 2023) and ₹200 cr to the promoter at ₹716.83 (June 2023). The share count rose 28%, from 16.1 cr to 20.65 cr.` },
    { exhibit: { type: 'table', title: 'Three goodwill impairments in four years (₹ crore)', head: ['Year', 'Charge', 'Reason given'], wide: [2], rows: [...C.impairments.rows.map(([y, v, w]) => [y, n0(v), String(w).replace(/Rs ?(?=\d)/g, '₹')]), { hl: true, cells: ['**Total**', `**${n0(C.impairments.total)}**`, 'No Dalmia goodwill is left. ₹324 cr remains on the books, mainly for Hi-Tech (₹311 cr)'] }], source: 'AR FY23 note 28; AR FY24; AR FY26 note 28(c)' } },
    { p: `The first charge was partly an accounting effect: the shares were agreed at ₹632.50 but booked at the ₹877 market price on the day, which inflated the goodwill. The second and third were about the business: weaker exports, overcapacity and costs. Management called the FY24 charge "a one-timer" (Q4FY24 call); the FY26 charge was larger. These are non-cash, but they are shareholders' money: the shares handed over were real.` },
    { pair: [
      { type: 'column', title: 'Cash from operations now covers capex several times', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'line', title: `Return on capital fell from ${rat('ROCE %')[RL.indexOf('FY22')]}% to ${rat('ROCE %').at(-1)}%`, unit: 'Return on capital employed (%, Screener)', x: RL, series: [{ name: 'ROCE', values: rat('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 48, source: 'Screener.in' },
    ] },
    { callout: `**So what:** past capital allocation was poor. From here it is small and sensible: capex of ₹80-150 cr a year against ₹${n0(A.cfo[b])} cr of operating cash, a ₹35 cr recycling venture and a steady ₹2.50 dividend. Return on equity is only {{F.roe.1|pct}} in FY28E on our numbers, below the 12.5% cost of equity. That is the strongest argument against a high multiple.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: repaired, with net cash, but a lot of stock to fund',
  blocks: [
    { p: `At March 2026 RHIM owed ₹322 cr (₹255 cr of it a euro loan from its parent's group, ₹64 cr under a supplier-finance scheme) plus ₹127 cr of leases, against ₹${n0(A.cashAndInvestments[b])} cr of cash and mutual funds. The company counts net cash of ₹69 cr, excluding leases, rising to ₹140 cr in June 2026. Working capital is the heavy item: inventory of ₹1,099 cr is about four months of sales by the company's measure (118 days in June 2026), because magnesia comes by sea and customers want stock on site.` },
    { pair: [
      { type: 'column', title: 'Debt is down from ₹1,589 cr to ₹448 cr', unit: '₹ crore at March, including leases', x: L5, series: [{ name: 'Borrowings', values: L5.map(l => A.borrowings[ix(l)]), fmt: 'num' }, { name: 'Cash and investments', values: L5.map(l => A.cashAndInvestments[ix(l)]), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Inventory is still rising; receivables are falling', unit: '₹ crore at March', x: L5, series: [{ name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings incl. leases', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash, bank and investments', ...L5.map(l => n0(A.cashAndInvestments[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash after leases (negative = debt)**', ...L5.map(l => `**${n0(-nd(l))}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); GAM estimates for Mar-27E and Mar-28E' } },
    { callout: 'Two notes. The supplier-finance scheme (₹64 cr, started October 2025) is shown in borrowings, which is the cautious treatment. And the net worth of ₹3,560 cr still includes ₹1,256 cr of goodwill and bought intangibles, so tangible book value is about ₹112 a share.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the parent holds 56%; the biggest outside holder has just left',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic funds edging up, foreign funds edging out', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 64,000 shareholders', unit: 'Number of shareholders', x: MOD.shareholding.periods, series: [{ name: 'Shareholders', values: MOD.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./RHIM.partA2'));

if (require.main === module) {
  const B = require('./RHIM.research');
  const report = {
    symbol: 'RHIM', listing: 'NSE: RHIM · BSE: 534076', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Engineering',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes,
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
