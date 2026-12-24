// Authoring source for the Colgate-Palmolive (India) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + COLPAL.partA2.js): chapters built on reported financials (Screener standalone = the whole company; no
// material subsidiaries; FY = April-March). Part B (COLPAL.research.js + part2-6, shared COLPAL.ctx.js / ctx2.js) adds the
// research chapters, cover, rating and statement notes. Usage: node tools/authoring/COLPAL.js (runs COLPAL.mult.js first).
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'COLPAL', 'research');
// As-of guard (TCS.js / DABUR.js precedent): once the model moves past the 30-Sep-2026 initiation (results updates), leave the published text and multiple alone.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('COLPAL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Colgate-Palmolive (India) annual reports; Screener.in (standalone); GAM Research', est: 'Company, GAM Research estimates' };
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const SA = SG.annual, SQ = SG.quarterly, F6 = C.fy26, F5 = C.fy25, F4 = C.fy24, F3 = C.fy23;
const n = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => Math.round(a / b * 1000) / 10;
const roy = f => f.royalty + f.royaltyWht;
const other = f => f.otherExp - f.adSpend - roy(f); // other expenses excluding advertising and royalty

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Six years in two halves: margins jumped in FY24, then growth stalled in FY26; FY27 restarts growth but spends the margin to do it',
  blocks: [
    { p: `Revenue rose from ₹4,841 cr in FY21 to ₹${n(F6.revenue)} cr in FY26, only 4.5% a year, in a category where every household already buys toothpaste. EPS did slightly better (₹38.1 to ₹48.7, 5.1% a year) because of one step-up in FY24: the EBITDA margin went from 29.6% (FY23, a year of input inflation) to 33.5% as gross margin recovered from 65.7% to ~70% on mix, local sourcing and automation; it has since slipped back to 31.0%. FY24 was the best year of the decade (revenue +8.7%, EPS +26%). Then FY26 stalled: urban demand slowed, Dabur, HUL and newer brands pushed, and the trade cut inventory ahead of the GST cut in September 2025; revenue was flat, volume fell ~1.5% (MOFSL) and EPS fell 8%. The recovery started in Q4FY26 (+9%) and Q1FY27 (+11.8%, toothpaste volume up in high single digits), but advertising rose 34% in Q1 and the EBITDA margin fell 150bp.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,841 cr (FY21) to ₹6,035 cr (FY26); ₹{{F.sales.2|num}} cr in FY29E', unit: 'Revenue from operations (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY17', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 33.5% peak in FY24; we model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY17', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 20, max: 36, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹38.1 (FY21) to ₹48.7 (FY26), then ₹{{F.eps.2|n1}} in FY29E on our numbers', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.est },
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went', unit: 'FY26, % of revenue from operations', x: ['Materials and traded goods', 'Advertising', 'Royalty to the parent (incl. withholding tax)', 'Employees', 'Freight', 'Other costs', 'Operating profit (EBITDA)'], series: [{ name: 'Share', values: [pct(F6.materials, F6.revenue), pct(F6.adSpend, F6.revenue), pct(roy(F6), F6.revenue), pct(F6.employee, F6.revenue), pct(F6.freight, F6.revenue), pct(other(F6) - F6.freight, F6.revenue), pct(F6.ebitda, F6.revenue)], fmt: 'pct' }], labels: 'all', highlight: 'Operating profit (EBITDA)', source: 'AR FY26 statement of profit and loss and note 30' },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', 'FY25 +6.3%; FY26 flat (net sales −0.3%): urban slowdown, competition, GST destocking'],
      ['Gross margin (company data, MOFSL)', '69.7%', '69.9%', '69.6%', 'FY23 65.7%; Q1FY27 70.0%'],
      ['Advertising', n(F4.adSpend), n(F5.adSpend), n(F6.adSpend), `${pct(F4.adSpend, F4.revenue)}% → ${pct(F5.adSpend, F5.revenue)}% → ${pct(F6.adSpend, F6.revenue)}% of revenue; Q1FY27 15.7%`],
      ['Royalty incl. withholding tax', n(roy(F4)), n(roy(F5)), n(roy(F6)), `~4.9% of revenue, paid to Colgate-Palmolive Company (USA)`],
      ['EBITDA (Screener)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', 'FY26 includes ~80bp of GST inverted-duty cost'],
      ['Other income (net of exceptional items)', '{{A.otherIncome.9|num}}', '{{A.otherIncome.10|num}}', '{{A.otherIncome.11|num}}', 'FY25 incl. ₹64.8 cr interest on tax refunds; FY26 ₹89.1 cr incl. ₹21.8 cr refund interest, less ₹25.0 cr exceptional'],
      ['Depreciation', '{{A.dep.9|num}}', '{{A.dep.10|num}}', '{{A.dep.11|num}}', 'Falling as older plant is fully depreciated; capex only ~₹75 cr a year'],
      { hl: true, cells: ['**Net profit**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', 'FY24 after ₹19.5 cr severance; FY26 after ₹25.0 cr labour-code and severance charges'] },
      ['EPS (₹)', '{{A.eps.9|n1}}', '{{A.eps.10|n1}}', '{{A.eps.11|n1}}', `27.20 cr shares, unchanged; before one-offs ₹49.2 / 51.1 / 48.8`],
    ], source: 'Screener.in; AR FY24 and FY26 statements and notes 26, 30, 47/48; MOFSL (gross margin)' } },
    { callout: '**Our view:** Colgate is a ₹6,000 cr business with a ~31% EBITDA margin that has grown only ~4.5% a year for five years. The FY27 restart is real (volume, premium mix), but management has chosen to put the margin back into advertising, and inflation returns from Q2FY27. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E: ~8% a year, below the July broker estimates, which were written before the Investor Day told investors to expect higher spending.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Input costs, advertising & royalty', kicker: 'Profitability', title: 'Margins: a 70% gross margin that Colgate is now choosing to spend on advertising, and a royalty that takes ~5% off the top',
  blocks: [
    { p: `Materials and traded goods cost ₹${n(F6.materials)} cr in FY26, ${pct(F6.materials, F6.revenue)}% of revenue (gross margin ~69.6%). The main inputs are crude-linked (laminated tubes, toothbrush plastics, packaging), chemicals and flavours, plus some goods bought from the Colgate group (₹128 cr in FY26). Colgate runs a "Funding the Growth" programme that saves 4-5% of sales a year (4.5% in CY2025) through local sourcing, automation and design changes; this is why gross margin moved from 65-68% (FY21-23) to 69-70% (FY24-26). Below gross margin the big lines are advertising (₹${n(F6.adSpend)} cr, ${pct(F6.adSpend, F6.revenue)}% of revenue), the royalty to the US parent (₹${n(roy(F6))} cr including the withholding tax that Colgate India bears, ${pct(roy(F6), F6.revenue)}%), employees (${pct(F6.employee, F6.revenue)}%) and freight (${pct(F6.freight, F6.revenue)}%). Since the GST cut to 5% on oral care (22-Sep-2025), inputs that still bear 18% GST leave unrecoverable credit (the "inverted duty structure"), which cost ~80bp of FY26 margin and ~60bp in Q1FY27 (Emkay); management calls it an ongoing cost.` },
    { pair: [
      { type: 'line', title: 'Quarterly: gross margin ~69-70%, EBITDA margin 30-34%, advertising rising', unit: '% of revenue', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin (Screener)', values: SQ.map(q => q.ebitdaMarginPct), fmt: 'pct' }, { name: 'Advertising', values: SQ.map(q => q.adPct), fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: 'Screener.in; Emkay (advertising, company data)' },
      { type: 'column', title: 'Advertising: ₹634 cr (FY23) to ₹819 cr (FY26); Q1FY27 +34%', unit: 'Advertising (₹ crore) and % of revenue', x: SA.filter(a => a.adSpend).map(a => a.fy), series: [{ name: 'Advertising (₹ cr)', values: SA.filter(a => a.adSpend).map(a => a.adSpend), fmt: 'num' }], labels: 'all', source: 'AR FY24 and FY26 note 30' },
    ] },
    { exhibit: { type: 'table', title: 'The cost structure, FY23-FY26 (% of revenue from operations)', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Materials and traded goods', `${pct(F3.materials, F3.revenue)}%`, `${pct(F4.materials, F4.revenue)}%`, `${pct(F5.materials, F5.revenue)}%`, `${pct(F6.materials, F6.revenue)}%`, '30.0%'],
      ['Employees', `${pct(F3.employee, F3.revenue)}%`, `${pct(F4.employee, F4.revenue)}%`, `${pct(F5.employee, F5.revenue)}%`, `${pct(F6.employee, F6.revenue)}%`, '8.1%'],
      ['Advertising', `${pct(F3.adSpend, F3.revenue)}%`, `${pct(F4.adSpend, F4.revenue)}%`, `${pct(F5.adSpend, F5.revenue)}%`, `${pct(F6.adSpend, F6.revenue)}%`, '15.7%'],
      ['Royalty incl. withholding tax', `${pct(roy(F3), F3.revenue)}%`, `${pct(roy(F4), F4.revenue)}%`, `${pct(roy(F5), F5.revenue)}%`, `${pct(roy(F6), F6.revenue)}%`, 'n.d.'],
      ['Other expenses (freight, services, power, CSR, IDS...)', `${pct(other(F3), F3.revenue)}%`, `${pct(other(F4), F4.revenue)}%`, `${pct(other(F5), F5.revenue)}%`, `${pct(other(F6), F6.revenue)}%`, '16.1% incl. royalty'],
      { hl: true, cells: ['**EBITDA margin (Screener)**', `**${pct(F3.ebitda, F3.revenue)}%**`, `**${pct(F4.ebitda, F4.revenue)}%**`, `**${pct(F5.ebitda, F5.revenue)}%**`, `**${pct(F6.ebitda, F6.revenue)}%**`, '**30.1%**'] },
    ], source: 'AR FY24 and FY26 statements and note 30; Q1FY27 from Emkay (company data); IDS = GST inverted-duty cost' } },
    { callout: '**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** management\'s message at the 17-Aug-2026 Investor Day was plain: gross margin stays at 69-70%, advertising goes higher than Q1\'s ~16%, and EBITDA is "not" a target. We hold advertising near 16% of revenue (₹1,060 cr in FY27E vs ₹819 cr), assume gross margin ~69.5% as crude-linked packaging and a weak rupee (₹95.6/US$ in late July) offset the May-2026 price rise, and let operating leverage add ~0.3pp a year. Each 1pp of FY28E margin is ~₹{{F.sales.1|num}} cr × 1% ≈ ₹72 cr of EBITDA, ~₹2.0 of EPS (~3.5%).' },
  ],
};

module.exports = { financials, margins, RD, SRC, C, SG, SA, SQ, n };
Object.assign(module.exports, require('./COLPAL.partA2'));

if (require.main === module) {
  if (require('./COLPAL.mult').syncMult().changed) require('child_process').execSync('node src/model.js COLPAL', { cwd: path.join(__dirname, '..', '..'), stdio: 'inherit' });
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'COLPAL.research.js')) ? require('./COLPAL.research') : null;
  const base = { financials: P.financials, margins: P.margins, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'COLPAL', listing: 'NSE: COLPAL · BSE: 500830', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Staples',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(base) : Object.values(base),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
