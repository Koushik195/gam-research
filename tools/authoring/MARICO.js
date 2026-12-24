// Authoring source for the Marico initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated; Net Profit on the attributable basis and
// FY26 revenue restated for the Q1FY27 A&P netting, both via MARICO.patch.js; FY = April-March). Part B (MARICO.research.js +
// part2-6, shared MARICO.ctx.js) adds the research chapters, cover, rating and statement notes.
// Usage: node tools/authoring/MARICO.js (runs MARICO.mult.js first, which rebuilds the model if inputs change).
const fs = require('fs');
const path = require('path');
// As-of guard (TCS.js precedent; Team A, 24-Dec-2026): tools/publish.js runs this script before it records a results update.
// Past the 30-Sep-2026 initiation as-of it must not rewrite initiation.json or let MARICO.mult.js re-derive the multiples
// (that re-derivation put a target different from the Q2FY27 note into the history event on 22-Dec-2026).
if (require.main === module && JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'MARICO', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('MARICO: model is past the initiation as-of; initiation.json and the multiples left unchanged (frozen text).'); process.exit(0); }
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MARICO', 'research');
const SRC = { co: 'Marico annual reports; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const SA = SG.annual, SQ = SG.quarterly, F6 = C.fy26;
const n = v => Math.round(v).toLocaleString('en-IN');
const yr = fy => SA.find(r => r.fy === fy);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Ten years: revenue +8% a year, profit +9%; FY26 revenue jumped 24% on copra prices while the margin fell to a decade low',
  blocks: [
    { p: 'Marico\'s revenue grew from ₹6,017 cr in FY16 to ₹13,478 cr in FY26 (restated; ₹13,611 cr as first reported), about 8.4% a year, and attributable profit from ₹711 cr to ₹1,762 cr, about 9.5% a year. Growth was slow and steady until FY25 (revenue flat at ~₹9,500-9,800 cr in FY22-24, as copra fell and Parachute prices came down with it), then exploded in FY26: copra prices rose 57%, Marico raised Parachute prices by ~60%, and revenue grew 26% as reported. That growth was mostly price: India volumes grew 8% and Parachute volumes fell ~2%. Profit grew only 8% because the EBITDA margin fell from 19.7% to 17.1% (17.3% on the restated base). Q1FY27 (Jun-2026 quarter) was the first quarter of the down-cycle: revenue +23%, EBITDA +25%, profit +25%.' },
    { pair: [
      { type: 'column', title: 'Revenue: flat FY22-24, then +12% and +24% as copra drove prices up', unit: 'Revenue from operations (₹ crore; FY26 restated); FY27-29E = GAM', x: 'fin.labels', from: 'FY17', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'column', title: 'Attributable profit: ~9% a year; we forecast ~16% a year to FY29E', unit: 'Net profit to owners (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY17', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { pair: [
      { type: 'line', title: 'Gross margin follows copra: 50.8% (FY24) → 43.9% (FY26)', unit: 'Gross margin (%, company basis; FY26 restated)', x: SA.filter(r => r.grossMarginPct).map(r => r.fy), series: [{ name: 'Gross margin', values: SA.filter(r => r.grossMarginPct).map(r => r.grossMarginPct), fmt: 'pct' }], labels: 'all', min: 40, max: 55, source: 'AR FY25-26 MD&A; Q1FY27 deck (restatement)' },
      { type: 'line', title: 'EBITDA margin: 21% (FY24), 17.3% (FY26); our 18.0-19.2%', unit: 'EBITDA margin (%, Screener basis; FY26 restated)', x: 'fin.labels', from: 'FY16', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 14, max: 23, source: SRC.est },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', `FY26 restated (₹${n(F6.revenueReported)} cr reported): India ₹${n(F6.india)} cr, International ₹${n(F6.intl)} cr`],
      ['India volume growth', '–', `${yr('FY25').inVolPct}%`, `${yr('FY26').inVolPct}%`, 'Underlying; FY26 a seven-year high'],
      ['Gross margin (company)', `${yr('FY24').grossMarginPct}%`, `${yr('FY25').grossMarginPct}%`, `${yr('FY26').grossMarginPct}%`, 'Copra +57% in FY26'],
      ['Advertising and promotion', n(yr('FY24').aAndP), n(yr('FY25').aAndP), n(yr('FY26').aAndP), 'FY26 restated (₹1,300 cr reported)'],
      ['EBITDA', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', '+9% in FY26 on +26% revenue'],
      ['Other income', '{{A.otherIncome.9|num}}', '{{A.otherIncome.10|num}}', '{{A.otherIncome.11|num}}', 'Mostly debt-fund gains and interest'],
      ['Effective tax rate', '22.5%', '21.6%', '20.4%', 'Tax ÷ PBT; ~18% guided for FY27'],
      ['Minority interest', n(yr('FY24').minority), n(yr('FY25').minority), n(yr('FY26').minority), 'Bangladesh 10% public, Plix 40%'],
      { hl: true, cells: ['**Net profit (owners)**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', 'FY25 recurring ₹1,593 cr'] },
      ['EPS (₹)', '{{A.eps.9|n1}}', '{{A.eps.10|n1}}', '{{A.eps.11|n1}}', '~129.8 cr shares; small ESOP dilution'],
    ], source: 'Screener.in (consolidated, attributable); AR FY25-26 MD&A, notes 19-20, 30; Q1FY27 deck slide 24' } },
    { callout: '**Our view:** Marico\'s FY26 revenue growth was a copra price wave, not a step-change in demand, and FY27-28 will show the reverse: Parachute revenue growth fades and turns negative as prices come down, while margins recover. The business underneath is growing ~8-11% a year in volume-plus-mix terms. We forecast EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E, ~16% a year, below the street on margin, tax and other income.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Copra and margins', kicker: 'Profitability', title: 'Copra decides the margin: materials went from 49% to 56% of revenue in two years, and are only now coming back',
  blocks: [
    { p: `Materials (copra, refined vegetable oils, liquid paraffin, HDPE bottles and other packaging) cost ₹7,559 cr in FY26, ${F6.materialPctRestated}% of restated revenue, up from 49.2% in FY24. Copra, the dried coconut kernel that becomes Parachute, rose 57% in FY26 after rising through FY25; management called it "unprecedented": a ~100% cost increase met with a ~60% price rise. The gross margin fell from 52.3% in Q1FY25 to 42.1% in Q2FY26. The cycle turned in early 2026: copra fell ~35% from its peak, Marico cut Parachute prices by ~10% on its larger "loyalty" packs in Q4FY26, and the Q1FY27 gross margin recovered to 46.6%. The relief is partial: liquid paraffin and HDPE rose 65-97% year-on-year in Q1FY27 after the West Asia conflict, vegetable oils are dearer, and copra was already ~15% off its bottom by August (PL). Advertising is the other lever: it fell to 8.7% of revenue in FY26 (restated) as Marico protected profit, and rose 25% in Q1FY27.` },
    { pair: [
      { type: 'line', title: 'Quarterly gross margin: 52.3% → 42.1% → 46.6%; EBITDA margin 20.7% in Q1FY27', unit: '% of revenue', x: SQ.map(q => q.q), series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMarginPct), fmt: 'pct' }, { name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 12, max: 56, source: 'Screener.in (GPM matches the company decks); FY26 quarters restated' },
      { type: 'column', title: 'Advertising: 9.9% of revenue (FY24) → 8.7% (FY26) → 8.3% in Q1FY27', unit: 'Advertising and sales promotion (₹ crore; FY26 restated)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'A&P', values: [yr('FY24').aAndP, yr('FY25').aAndP, yr('FY26').aAndP], fmt: 'num' }], labels: 'all', source: 'AR FY25-26 MD&A; Q1FY27 deck' },
    ] },
    { exhibit: { type: 'table', title: 'FY26 cost structure (consolidated, restated revenue, ₹ crore)', head: ['Cost line', 'FY26', '% of revenue', 'What drives it'], wide: [3], rows: [
      ['Materials (raw + packing, incl. traded goods)', '7,559', '56.1%', 'Copra (+57%), rice bran and other oils (+16%), liquid paraffin, HDPE'],
      ['Advertising and sales promotion', '1,167', '8.7%', 'Restated (₹1,300 cr before netting customer promotions)'],
      ['Employee cost', '916', '6.8%', 'Includes stock options'],
      ['Other expenses (freight, power, rent, IT, CSR)', '1,508', '11.2%', 'Distribution under Project SETU'],
      { hl: true, cells: ['**EBITDA**', '**2,328**', '**17.3%**', 'India ~17.2%, International ~26.6%, corporate costs −2.1%'] },
    ], source: 'Q4FY26 deck annexure 1; Q1FY27 deck slides 24-26; AR FY26 note 30; GAM segment split' } },
    { callout: '**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** management guides +140-150bp in FY27 (to ~18.7%) with gross margin "held" and more advertising. We are a little lower in FY27 because Q2 absorbs dearer crude-linked inputs, copra has turned up from its bottom and A&P grows ~20%+. From FY28, mix (Foods, premium personal care, digital-first brands moving to double-digit margins) and operating leverage add ~50bp a year, still below FY24\'s 21%, a low-copra year. Each 1pp of FY28E margin is ~₹{{F.sales.1|num}} cr × 1% ≈ ₹170 cr of EBITDA, ~₹1.0 of EPS.' },
  ],
};

module.exports = { financials, margins, RD, SRC, C, SG, SA, SQ, n, yr };
Object.assign(module.exports, require('./MARICO.partA2'));

if (require.main === module) {
  require('./MARICO.mult').syncMult();
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'MARICO.research.js')) ? require('./MARICO.research') : null;
  const base = { financials: P.financials, margins: P.margins, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'MARICO', listing: 'NSE: MARICO · BSE: 531642', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Staples',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(base) : Object.values(base),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
