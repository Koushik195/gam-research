// Authoring source for the Emami initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + EMAMILTD.partA2.js): chapters built on reported financials (Screener consolidated, Net Profit on the
// owners' basis via EMAMILTD.patch.js; FY = April-March). Part B (EMAMILTD.research.js + part2-6, shared EMAMILTD.ctx.js) adds
// the research chapters, cover, rating and statement notes. Usage: node tools/authoring/EMAMILTD.js (runs EMAMILTD.mult.js first).
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'EMAMILTD', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/EMAMILTD.update-Q2FY27.js instead, and initiation.json is left as published.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('EMAMILTD: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Emami annual reports; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const SA = SG.annual, SQ = SG.quarterly, F6 = C.fy26, F5 = C.fy25, DV = C.dividends.rows, E = C.eps.rows;
const n = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => Math.round(a / b * 1000) / 10;
const cg = (a, z, y) => ((Math.pow(z / a, 1 / y) - 1) * 100).toFixed(1);
const e21 = E.find(r => r.fy === 'FY21'), e26 = E.find(r => r.fy === 'FY26');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'EMAMILTD.json'), 'utf8')), FF = M.forecast.F, TAX = M.forecast.assumptions.taxRate;
const eps29vs26 = Math.round((FF.eps[2] / e26.reported - 1) * 100), pp28 = FF.sales[1] / 100, pp28eps = pp28 * (1 - TAX[1] / 100) / FF.shares;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five years in which EBITDA barely grew: EPS rose 12% a year only because brand amortisation and tax fell; tax now goes back up',
  blocks: [
    { p: `Emami's revenue rose from ₹2,881 cr in FY21 to ₹3,780 cr in FY26 (5.6% a year, helped by Dermicool and the start-ups), but EBITDA moved only from ₹880 cr to ₹960 cr (1.8% a year): the margin fell from 30.5% in the Covid year to 25-27%. Reported EPS still rose from ₹${e21.reported} to ₹${e26.reported} (${cg(e21.reported, e26.reported, 5)}% a year) for two reasons that have nothing to do with selling more. First, the amortisation of Kesh King ran off: depreciation and amortisation fell from ₹367 cr to ₹177 cr. Second, the tax charge fell to 6-10% of profit as MAT credit was booked each year. Strip both out and the picture is flat: the company's own adjusted (cash) EPS went from ₹${e21.adjusted} to ₹${e26.adjusted} (${cg(e21.adjusted, e26.adjusted, 5)}% a year). FY26 itself was a poor year: revenue −1%, EBITDA −5%, with domestic volume down in three of four quarters. Q1FY27 looked better on the top line (+15%, +9% like-for-like) but EBITDA grew 6% and profit fell 16% as the tax rate jumped to 29%.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,881 cr (FY21) to ₹3,780 cr (FY26); ₹{{F.sales.2|num}} cr in FY29E with the acquisitions', unit: 'Revenue from operations (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY17', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 30.5% (FY21) to 25.4% (FY26); we model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY17', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 20, max: 34, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹17.8 in FY26, ₹{{F.eps.0|n1}} in FY27E as tax normalises', unit: 'Reported EPS (₹, owners); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.est },
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went', unit: 'FY26, % of revenue from operations (consolidated)', x: ['Materials', 'Advertising and promotion', 'Employees', 'Admin and other expenses', 'Operating profit (EBITDA)'], series: [{ name: 'Share', values: [pct(F6.materials, F6.revenue), pct(F6.adSpend, F6.revenue), pct(F6.employee, F6.revenue), pct(F6.otherExp, F6.revenue), pct(F6.ebitda, F6.revenue)], fmt: 'pct' }], labels: 'all', highlight: 'Operating profit (EBITDA)', source: 'Q4FY26 performance update (21-May-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', 'FY26 −1%: summer range −16%, the rest of domestic +8%, international +3%'],
      ['EBITDA (Screener)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', `Company EBITDA ₹${n(F5.ebitda)} cr and ₹${n(F6.ebitda)} cr less the share of associates' losses; FY26 includes a ₹23.65 cr write-down of the Axiom stake`],
      ['Other income', '{{A.otherIncome.9|num}}', '{{A.otherIncome.10|num}}', '{{A.otherIncome.11|num}}', `Screener nets exceptional items; company figure ₹${F5.otherIncome} cr and ₹${F6.otherIncome} cr`],
      ['Depreciation and amortisation', '{{A.dep.9|num}}', '{{A.dep.10|num}}', '{{A.dep.11|num}}', `Of which acquired brands ₹${F5.brandAmortisation} cr and ₹${F6.brandAmortisation} cr (mostly Dermicool)`],
      ['Finance cost', '{{A.interest.9|num}}', '{{A.interest.10|num}}', '{{A.interest.11|num}}', 'Working-capital loans and leases'],
      ['Profit before tax', '{{A.pbt.9|num}}', '{{A.pbt.10|num}}', '{{A.pbt.11|num}}', 'FY26 after a ₹10.15 cr labour-code charge'],
      ['Tax, % of PBT', '8.5%', '10.2%', '8.4%', 'MAT less the credit booked; ~26% from FY27'],
      { hl: true, cells: ['**Net profit (owners)**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', 'At a 26% tax rate FY26 profit would have been ~₹626 cr'] },
      ['EPS (₹) / company adjusted EPS (₹)', '{{A.eps.9|n1}} / 18.6', '{{A.eps.10|n1}} / 20.6', '{{A.eps.11|n1}} / 20.0', '43.65 cr shares; adjusted adds back all amortisation'],
    ], source: 'Screener.in; AR FY26 consolidated statements and ten-year summary; Q4FY26 performance update' } },
    { callout: `**Our view:** Emami is a ₹3,800 cr business whose old brands throw off cash but have not grown operating profit for five years. Growth from here is bought: the strategic investments add ~12 points to FY27E revenue growth, about 10 of them from consolidating Axiom and IncNut. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}, but EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E: FY29E EPS is only ~${eps29vs26}% above FY26, because a ~26% tax rate replaces ~8%.` },
  ],
};

const margins = {
  id: 'margins', nav: 'Gross margin, A&P & margins', kicker: 'Profitability', title: 'Margins: a 66-70% gross margin, a fifth of sales spent on advertising, and a new low-margin leg that now sets the direction',
  blocks: [
    { p: `Materials cost ₹${n(F6.materials)} cr in FY26, ${pct(F6.materials, F6.revenue)}% of revenue: a gross margin of ${F6.grossMarginPct}% (${F5.grossMarginPct}% in FY25, 64.7% in the inflation year FY23). The inputs are crude-linked (light liquid paraffin for hair oils, menthol, plastic packaging) plus herbs and vegetable oils. Emami spends that gross margin on brands: advertising and promotion was ₹${n(F6.adSpend)} cr, ${pct(F6.adSpend, F6.revenue)}% of revenue (${pct(F5.adSpend, F5.revenue)}% in FY25), of which ~14 points on the old brands and ~6 points on the investee companies. Margins follow the seasons: the winter quarter (Q3) earns 32-33% EBITDA, Q1 and Q4 20-24%. Two things changed in 2026. Crude and packaging costs rose with the West Asia conflict (about 200bp of the 360bp fall in Q1FY27 gross margin), and the acquired businesses, which earn 55-70% gross margins but no EBITDA, diluted the mix (the other 160bp).` },
    { pair: [
      { type: 'line', title: 'Quarterly: gross margin 66-71%; EBITDA margin swings 20-33% with the seasons', unit: '% of revenue', x: SQ.map(q => q.q), series: [{ name: 'Gross margin (company)', values: SQ.map(q => q.grossMarginPct), fmt: 'pct' }, { name: 'EBITDA margin (Screener)', values: SQ.map(q => q.ebitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 15, max: 75, source: 'Motilal Oswal (company data, 4-Aug-2026); Screener.in' },
      { type: 'column', title: 'Advertising: 16-23% of revenue a quarter, rising', unit: 'Advertising and promotion, % of revenue', x: SQ.map(q => q.q), series: [{ name: 'A&P', values: SQ.map(q => q.adPct), fmt: 'pct' }], labels: 'all', source: 'Company quarterly updates (Q2FY26, Q4FY26, Q1FY27); GAM derivation for Q1FY25 and the Q3 quarters' },
    ] },
    { exhibit: { type: 'table', title: 'Cost structure, % of revenue', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27', 'What moved'], wide: [5], rows: [
      ['Materials', `${pct(F5.materials, F5.revenue)}%`, `${pct(F6.materials, F6.revenue)}%`, '30.6%', '34.2%', 'Crude-linked inputs and packaging; start-ups with lower gross margins (Axiom juices)'],
      ['Advertising and promotion', `${pct(F5.adSpend, F5.revenue)}%`, `${pct(F6.adSpend, F6.revenue)}%`, '19.9%', '19.6%', 'Digital is 50%+ of media spend; Brillare launch spending in Q4FY26 (22.9%)'],
      ['Employees', `${pct(F5.employee, F5.revenue)}%`, `${pct(F6.employee, F6.revenue)}%`, '13.2%', '13.1%', 'Up 7% in a year of flat sales'],
      ['Admin and other', `${pct(F5.otherExp, F5.revenue)}%`, `${pct(F6.otherExp, F6.revenue)}%`, '12.6%', '11.4%', 'FY26 includes the ₹23.65 cr Axiom write-down'],
      { hl: true, cells: ['**EBITDA margin (company)**', `**${F5.ebitdaPct}%**`, `**${F6.ebitdaPct}%**`, '**23.7%**', '**21.8%**', 'Q1FY27 −190bp'] },
    ], source: 'Q4FY26 and Q1FY27 performance updates' } },
    { callout: `**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** the old business (core domestic brands plus international) earned ~29.6% in FY26 before start-up losses and the Axiom write-down; we take it to 28.1% in FY27E (first-half inflation only partly priced) and 28.6-28.9% after. The strategic investments, ~16% of FY27E revenue rising to ~20%, earn nothing today; management aims for a high-single-digit margin in about three years and we model 0% / 3% / 6%. The blend is ~24%, below every year since FY15. Each 1pp of FY28E EBITDA margin is ~₹${n(pp28)} cr of EBITDA, ~₹${pp28eps.toFixed(2)} of EPS (~${(pp28eps / FF.eps[1] * 100).toFixed(1)}%).` },
  ],
};

module.exports = { financials, margins, RD, SRC, C, SG, SA, SQ, DV, n };
Object.assign(module.exports, require('./EMAMILTD.partA2'));

if (require.main === module) {
  if (require('./EMAMILTD.mult').syncMult().changed) require('child_process').execSync('node src/model.js EMAMILTD', { cwd: path.join(__dirname, '..', '..'), stdio: 'inherit' });
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'EMAMILTD.research.js')) ? require('./EMAMILTD.research') : null;
  const base = { financials: P.financials, margins: P.margins, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'EMAMILTD', listing: 'NSE: EMAMILTD · BSE: 531162', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Staples',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(base) : Object.values(base),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
