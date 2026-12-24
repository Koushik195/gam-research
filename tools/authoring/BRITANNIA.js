// Authoring source for the Britannia Industries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated, Net Profit on the attributable basis via
// BRITANNIA.patch.js; FY = April-March). Part B (BRITANNIA.research.js + part2-6, shared BRITANNIA.ctx.js) adds the research
// chapters, cover, rating and statement notes. Usage: node tools/authoring/BRITANNIA.js (runs BRITANNIA.mult.js first).
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BRITANNIA', 'research');
// As-of guard (added with the Q2FY27 update, TCS.js precedent): after the as-of moves past 30-Sep-2026 the initiation text and
// its multiples stay as published; tools/publish.js runs this script, so it must not re-derive the multiple or rewrite initiation.json.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('BRITANNIA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Britannia annual reports; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const SA = SG.annual, SQ = SG.quarterly, H = C.history3, TR = C.treasury.mar26, DV = C.dividends.rows;
const n = v => Math.round(v).toLocaleString('en-IN');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Ten years: revenue +8% a year, profit +12%: margins did most of the work, and that tailwind is spent',
  blocks: [
    { p: 'Britannia\'s revenue grew from ₹8,397 cr in FY16 to ₹19,152 cr in FY26, about 8.6% a year, and attributable profit from ₹825 cr to ₹2,533 cr, about 12% a year. The gap came from margins: EBITDA margin rose from 11% in FY15 to 19% in FY21 under a long cost-efficiency programme, then swung with commodities (16% in FY22 when palm oil and wheat spiked, 19% in FY24, 18% in FY25-26). Growth slowed sharply after FY23: revenue grew only 3% in FY24 and 7% in FY25-26, with low single-digit volume growth (~2% in Q1FY26, ~5.5% in Q4FY26). Q1FY27 was the first quarter in a long while where growth came mainly from volume: net sales +9.5% on ~9% tonnage (Q1FY26: ~10%, of which only ~2% volume).' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹8,397 cr (FY16) to ₹19,152 cr (FY26); growth slowed after FY23', unit: 'Revenue from operations (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY17', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'column', title: 'Attributable profit: flat FY21-22, then up 37% in four years', unit: 'Net profit to owners (₹ crore); FY23 includes a ₹287 cr exceptional gain', x: 'fin.labels', from: 'FY17', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { pair: [
      { type: 'line', title: 'Gross margin swings with wheat, palm oil and sugar', unit: 'Gross margin (%, 100 − material cost % of revenue)', x: 'A.labels', from: 'FY16', series: [{ name: 'Gross margin', ref: 'A.grossMargin', fmt: 'pct0' }], labels: 'all', min: 30, max: 50, source: 'Screener.in' },
      { type: 'line', title: 'EBITDA margin: 11% (FY15) to 19% (FY21), 18% now; our 17.6-18.6%', unit: 'EBITDA margin (%, Screener basis after the JV loss)', x: 'fin.labels', from: 'FY16', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: SRC.est },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Sale of goods ("net sales")', n(H.fy24.saleOfGoods), n(H.fy25.saleOfGoods), n(H.fy26.saleOfGoods), '+6.0% / +7.5%'],
      ['Other operating revenue', n(H.fy24.oor), n(H.fy25.oor), n(H.fy26.oor), 'State incentives, scrap, royalty; falling'],
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', 'India 94%, outside India 6%'],
      ['EBITDA (Screener, after JV loss)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', 'Company basis FY26 ₹3,544 cr (before the ₹30 cr JV loss)'],
      ['Other income', '{{A.otherIncome.9|num}}', '{{A.otherIncome.10|num}}', '{{A.otherIncome.11|num}}', '95% treasury income'],
      ['Finance cost', '{{A.interest.9|num}}', '{{A.interest.10|num}}', '{{A.interest.11|num}}', 'Bank loans taken to pay bonus debentures and dividends'],
      ['Tax rate', '24%', '27%', '23%', 'FY26 helped by a Q4 tax write-back'],
      { hl: true, cells: ['**Net profit (owners)**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', 'FY25 after a ₹18 cr VRS charge'] },
      ['EPS (₹)', '{{A.eps.9|n1}}', '{{A.eps.10|n1}}', '{{A.eps.11|n1}}', '24.09 cr shares; no dilution'],
    ], source: 'Screener.in; AR FY25-26 consolidated notes 29-36' } },
    { callout: '**Our view:** Britannia is a mature compounder whose EPS grew only ~6% a year over FY21-26 on EPS before exceptional items, because volumes stalled and margins had already been optimised. The Q1FY27 volume rebound matters more than any margin lever. We forecast EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E, about 10% a year, below the street.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Input costs & margins', kicker: 'Profitability', title: 'Input costs decide the margin: wheat, palm oil, sugar, milk, laminates and fuel are ~58% of revenue',
  blocks: [
    { p: `Materials (wheat flour, refined palm oil, sugar, milk, cocoa, packaging laminates) cost ₹11,133 cr in FY26, 58% of revenue; gross margin was 41.9%. Britannia buys forward (palm oil was covered ~5 months and wheat ~5.5-6 months in May-2026), so costs reach the P&L with a lag. In Q1FY27 the costs it consumed were benign (flour −3%, sugar −7% YoY on its covers) and gross margin rose 120bp to 41.5%, but spot prices had turned: palm oil +20%, sugar +₹7/kg in weeks, milk at a high, laminates up and LPG/PNG for the ovens at ~1.5x February after the West Asia war. Management recovered only about half through price, mostly by cutting grammage in ₹5/₹10 packs. Advertising is the other swing: ₹${n(H.fy24.adSpend)} cr (FY24), cut to ₹${n(H.fy25.adSpend)} cr (FY25), then ₹${n(H.fy26.adSpend)} cr (FY26, 4.1% of revenue), and the new CEO says it will keep growing faster than sales.` },
    { pair: [
      { type: 'line', title: 'Quarterly: gross margin 41.5%, EBITDA margin 16.8% in Q1FY27', unit: '% of revenue', x: SQ.map(q => q.q), series: [{ name: 'Gross margin (company)', values: SQ.map(q => q.grossMarginPct ?? null), fmt: 'pct' }, { name: 'EBITDA margin (Screener)', values: SQ.map(q => q.ebitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 14, max: 45, source: 'Emkay (company data); Screener.in' },
      { type: 'column', title: 'Advertising: cut in FY25, back up 39% in FY26', unit: 'Advertising and sales promotion (₹ crore, consolidated)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'A&P', values: [H.fy24.adSpend, H.fy25.adSpend, H.fy26.adSpend], fmt: 'num' }], labels: 'all', source: 'AR FY25-26 note 35' },
    ] },
    { exhibit: { type: 'table', title: 'FY26 cost structure (consolidated, ₹ crore)', head: ['Cost line', 'FY26', '% of revenue', 'What drives it'], wide: [3], rows: [
      ['Materials and traded goods', '11,133', '58.1%', 'Wheat, palm oil, sugar, milk, cocoa, laminates; forward covers'],
      ['Conversion charges (contract packers)', '750', '3.9%', 'Asset-light: part of the output is made by third parties'],
      ['Advertising and sales promotion', '777', '4.1%', 'Stepped up after FY25\'s cut'],
      ['Carriage, freight and distribution', '683', '3.6%', 'Diesel, ocean freight (international)'],
      ['Power and fuel', '343', '1.8%', 'LPG/PNG for baking: ~2.5x in Apr-May 2026'],
      ['Employee cost (incl. phantom options ₹31 cr)', '824', '4.3%', 'Cash-settled phantom options swing with the share price'],
      ['Other expenses (rent, repairs, CSR, misc.)', '1,098', '5.7%', ''],
      { hl: true, cells: ['**EBITDA (company basis)**', '**3,544**', '**18.5%**', 'Screener deducts the ₹30 cr JV loss: ₹3,514 cr'] },
    ], source: 'AR FY26 consolidated notes 31-35; GAM' } },
    { callout: '**Why we model 17.6% / 18.3% / 18.6%:** Q1FY27 ran at 16.8%; Q2-Q3FY26 margins (19.6-19.7%) were flattered by phantom-option write-backs and cheap inputs, and Q2FY27 absorbs costlier sugar, palm oil, milk and fuel with more advertising. From FY28, price catches up and the margin returns to the FY26 level, then mix (croissant, premium, quick commerce) adds a little. Each 1pp of FY28E margin is ~₹{{F.sales.1|num}} cr × 1% ≈ ₹230 cr of EBITDA, ~₹7 of EPS.' },
  ],
};

module.exports = { financials, margins, RD, SRC, C, SG, SA, SQ, H, TR, DV, n };
Object.assign(module.exports, require('./BRITANNIA.partA2'));

if (require.main === module) {
  if (require('./BRITANNIA.mult').syncMult().changed) require('child_process').execSync('node src/model.js BRITANNIA', { cwd: path.join(__dirname, '..', '..'), stdio: 'inherit' });
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'BRITANNIA.research.js')) ? require('./BRITANNIA.research') : null;
  const base = { financials: P.financials, margins: P.margins, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'BRITANNIA', listing: 'NSE: BRITANNIA · BSE: 500825', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Staples',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(base) : Object.values(base),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
