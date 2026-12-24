// Authoring source for the Godfrey Phillips India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + GODFRYPHLP.partA2.js): chapters built on reported financials (Screener consolidated; Net Profit = owners'
// profit; all per-share figures on the post-bonus basis, 15.598 cr shares; FY = April-March). Part B (GODFRYPHLP.research.js +
// part2-6, shared GODFRYPHLP.ctx.js / ctx2.js) adds the research chapters, cover, rating and statement notes.
// Usage: node tools/authoring/GODFRYPHLP.js (runs GODFRYPHLP.mult.js first, which rebuilds the model if inputs moved).
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GODFRYPHLP', 'research');
// As-of guard (as in TCS.js / 3MINDIA.js): after a results update moves assumptions.asOf, the 30-Sep-2026 initiation text is frozen.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('GODFRYPHLP: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
const SRC = { co: 'Godfrey Phillips annual reports FY22-FY26; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(a => a.fy === fy);
const n = v => Math.round(v).toLocaleString('en-IN');
const FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Four golden years: EPS rose 3.5x in FY22-26 on share gains, leaf exports and the Marlboro associate; the Feb-2026 tax takes a third of it away in FY27E',
  blocks: [
    { p: `Between FY22 and FY26 Godfrey's revenue net of excise rose from ₹${n(sa('FY22').revenue)} cr to ₹${n(sa('FY26').revenue)} cr and owners' profit from ₹${n(sa('FY22').pat)} cr to ₹${n(sa('FY26').pat)} cr; EPS went from ₹${sa('FY22').eps} to ₹${sa('FY26').eps} (post-bonus), about 3.5x. Four engines did it. **Domestic cigarettes:** volume more than doubled, from 930 to 2,001 million sticks a month (~20% a year), while net realisation per stick rose from ₹1.50 to ₹1.73. **Leaf exports:** unmanufactured-tobacco exports went from ₹442 cr to ₹2,010 cr (FY25), two-thirds of them to Philip Morris group companies. **The Marlboro associate:** Godfrey's 24.8% share of Philip Morris India Trading's profit went from nil (FY22) to ₹283 cr (FY26), almost a fifth of profit. **Housekeeping:** the loss-making 24Seven stores (₹62 cr after-tax loss in FY22) were closed in FY25. Then on 1-Feb-2026 the cigarette tax was reset. Q1FY27 revenue fell 19%, EBITDA 46% and profit 44%.` },
    { pair: [
      { type: 'column', title: 'Revenue net of excise: ₹2,688 cr (FY22) to ₹6,391 cr (FY26); FY27E falls ~11%', unit: 'Revenue from operations less excise (₹ crore); FY22-23 include 24Seven retail; FY27-29E = GAM', x: 'fin.labels', from: 'FY20', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'EPS: ₹28 (FY22) to ₹98 (FY26), ~₹{{F.eps.0|num}} in FY27E', unit: 'EPS (₹, post-bonus, owners; FY22-25 after 24Seven losses)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.est },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 21-25% for years, 15% in Q1FY27, {{F.ebitdaMargin.0|pct}} in FY27E', unit: 'EBITDA ÷ revenue net of excise (%)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: SRC.est },
      { type: 'stacked', title: 'Revenue by business line: leaf exports grew fastest until FY25', unit: '₹ crore, net of excise (AR revenue notes)', x: FYS, series: [{ name: 'Domestic cigarettes', values: FYS.map(f => sa(f).domCig), fmt: 'num' }, { name: 'Leaf and exports', values: FYS.map(f => sa(f).leaf), fmt: 'num' }, { name: 'Retail, chewing, others', values: FYS.map(f => (sa(f).other || 0) + (sa(f).retail || 0) + (sa(f).chewing || 0)), fmt: 'num' }], minLabel: 400, source: 'AR FY23-FY26 revenue notes; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'FY22 → FY26: where the profit came from (₹ crore)', head: ['', 'FY22', 'FY24', 'FY26', 'FY26 vs FY22'], wide: [4], rows: [
      ['Revenue net of excise', n(sa('FY22').revenue), n(sa('FY24').revenue), n(sa('FY26').revenue), '2.4x (FY22 incl. ₹336 cr of retail)'],
      ['EBITDA', n(sa('FY22').ebitda), n(sa('FY24').ebitda), n(sa('FY26').ebitda), '2.5x'],
      ['Other income excl. associates (treasury etc.)', n(sa('FY22').otherIncome), n(sa('FY24').otherIncome - sa('FY24').associates), n(sa('FY26').otherIncome - sa('FY26').associates), 'Mutual-fund gains on a bigger treasury'],
      ['Share of Philip Morris India Trading (24.8%)', '0', n(sa('FY24').associates), n(sa('FY26').associates), 'From nothing to 19% of profit'],
      ['24Seven retail (loss after tax)', '−62', '−42', '+1', 'Closed in FY25'],
      { hl: true, cells: ['**Net profit (owners)**', `**${n(sa('FY22').pat)}**`, `**${n(sa('FY24').pat)}**`, `**${n(sa('FY26').pat)}**`, '**3.5x**'] },
      ['EPS (₹, post-bonus)', String(sa('FY22').eps), String(sa('FY24').eps), String(sa('FY26').eps), 'Continuing operations: ₹32.1 → ₹97.8'],
    ], source: 'Screener.in; AR FY23-FY26 consolidated P&L, segment and discontinued-operation notes; retail FY22 = segment loss ₹82.7 cr less tax at 25.17% (GAM)' } },
    { callout: '**Our view:** Godfrey compounded EPS at more than 30% a year on a rare mix of share gains, an export boom and a fast-growing associate, under stable taxes. The Feb-2026 tax change removes the last of those conditions. Our FY27E EPS of ₹{{F.eps.0|n1}} is ~35% below FY26, and FY29E (₹{{F.eps.2|n1}}) is roughly back to FY26: two lost years, not a broken business, but no longer a 30%-a-year story either.' },
  ],
};

const unitEcon = {
  id: 'economics', nav: 'Per-stick economics & costs', kicker: 'Profitability', title: 'Per-stick economics: realisation rose ~4% a year to FY26, then fell ~8% in Q1FY27 as Godfrey absorbed part of the tax',
  blocks: [
    { p: `Godfrey does not publish brand or price data, so we rebuild the economics from the annual-report revenue notes and the decks. **Domestic cigarette revenue net of excise** (cigarette revenue less excise and NCCD, less cigarette exports) was ₹${n(sa('FY26').domCig)} cr in FY26 on 24.0 bn sticks: **₹${sa('FY26').realisation} a stick**, up from ₹${sa('FY22').realisation} in FY22 as Marlboro and premium variants grew. That is Godfrey's (and, for Marlboro, the manufacturer's) share of the retail price after GST, excise and the trade margin. In Q1FY27 it fell to ~₹1.58 (−8% year on year) on volume down only 2%: the company chose to "phase" price increases (Q1FY27 deck), so the tax rise came out of its margin first. The cigarette segment result fell 54% to ₹139 cr (consolidated) against a 35% fall in ITC's cigarette EBIT.` },
    { pair: [
      { type: 'column', title: 'Domestic volume: 930 → 2,001 million sticks a month (FY22-26)', unit: 'Million sticks per month (company)', x: ['FY21', ...FYS], series: [{ name: 'Volume', values: [C.volumes.annual.FY21, ...FYS.map(f => C.volumes.annual[f])], fmt: 'num' }], labels: 'all', source: 'Q1FY26 and Q1FY27 decks' },
      { type: 'line', title: 'Net realisation per stick: ₹1.50 → ₹1.73, then ~₹1.58 in Q1FY27', unit: '₹ per stick, domestic cigarette revenue net of excise ÷ volume (GAM)', x: [...FYS, 'Q1FY27'], series: [{ name: '₹ per stick', values: [...FYS.map(f => sa(f).realisation), 1.575], fmt: 'n2' }], labels: 'all', min: 1.3, max: 1.9, source: 'AR revenue notes; decks; GAM (Q1FY27 from the results: net revenue less ₹264 cr international, ₹40 cr others and ~₹20 cr domestic leaf)' },
    ] },
    { exhibit: { type: 'table', title: 'FY26 cost structure (consolidated, ₹ crore)', head: ['Cost line', 'FY26', '% of net revenue', 'What drives it'], wide: [3], rows: [
      ['Materials consumed (leaf, paper, filters, packaging)', '1,892', '29.6%', 'Own leaf and purchased tobacco; FY26 includes the Prakasam fire loss, claimed from insurers'],
      ['Purchases of stock-in-trade (leaf for export, Marlboro bought back, Ferrero goods)', '1,901', '29.7%', 'Leaf exports and resale volumes'],
      ['Change in inventories', '−251', '−3.9%', 'Finished goods now carry the new excise'],
      ['Employee cost (incl. ₹30 cr share-based pay)', '453', '7.1%', '~1,100 employees plus field force'],
      ['Other expenses (marketing, freight, power, royalty to PMI ₹21 cr)', '811', '12.7%', 'Trade marketing within COTPA limits'],
      { hl: true, cells: ['**EBITDA**', '**1,585**', '**24.8%**', 'Q1FY27: ₹182 cr, 15.1%'] },
    ], source: 'AR FY26 consolidated notes 29-34; Q4FY26 deck (gross profit ₹2,848 cr, 15.5% of gross sales value)' } },
    { callout: '**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** Q1FY27 ran at 15.1%; price increases in May (pocket Marlboro ₹70 → ₹85) and later rounds lift realisation through the year, so we assume ~17%, ~20% and ~21% for Q2-Q4 (FY26 quarters were 21-31%). FY28E assumes most of the pre-tax profit per stick is back on ~2% fewer sticks than FY26 and lower leaf exports; FY29E reaches 23.5%, still below FY26\'s 24.8% (which included a 31% fourth quarter we treat as a peak). Each 1pp of FY28E margin is ~₹63 cr of EBITDA, ~₹3 of EPS.' },
  ],
};

module.exports = { financials, unitEcon, RD, SRC, C, SG, SA, SQ, n };
Object.assign(module.exports, require('./GODFRYPHLP.partA2'));

if (require.main === module) {
  require('./GODFRYPHLP.mult').syncMult();
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'GODFRYPHLP.research.js')) ? require('./GODFRYPHLP.research') : null;
  const base = { financials: P.financials, unitEcon: P.unitEcon, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'GODFRYPHLP', listing: 'NSE: GODFRYPHLP · BSE: 500163', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Staples',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(base) : Object.values(base),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
