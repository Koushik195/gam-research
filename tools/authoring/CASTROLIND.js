// Authoring source for the Castrol India initiating-coverage report (as of 30-Sep-2026, Q2CY26 basis; December year-end).
// Part A (this file + CASTROLIND.partA2.js): chapters built on reported financials (Screener standalone = the whole company; no
// subsidiaries). Part B (CASTROLIND.research.js + part2-6, shared CASTROLIND.ctx.js / ctx2.js) adds the research chapters, cover,
// rating and statement notes. Usage: node tools/authoring/CASTROLIND.js (runs CASTROLIND.mult.js first).
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CASTROLIND', 'research');
// As-of guard (as in TCS.js): the initiation text is frozen at 30-Sep-2026. Once a results update moves assumptions.asOf,
// the update is written by tools/authoring/CASTROLIND.update-Q3CY26.js; neither re-derive the multiples nor rewrite initiation.json.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CASTROLIND: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Castrol India annual reports; Screener.in (standalone); GAM Research', est: 'Company, GAM Research estimates' };
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const SA = SG.annual, SQ = SG.quarterly, Y5 = C.cy25, Y4 = C.cy24, H = C.history10;
const n = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => Math.round(a / b * 1000) / 10;
const otherX = f => f.otherExp - f.advertising - f.salesPromotion - f.royalty - f.freight; // other expenses excl. the named lines

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Ten years of a 23-30% margin business: volume growth came back after 2020, but price did most of the work, and 2026 is the year of the oil shock',
  blocks: [
    { p: `Revenue went from ₹3,877 cr in CY19 to ₹${n(Y5.revenue)} cr in CY25 (+6.7% a year), but the path was uneven. COVID cut CY20 volume by 19%; CY21-22 revenue rose 40% and 14% as volumes recovered and Castrol pushed through large price increases to cover a doubling in base-oil costs after the Russia-Ukraine war. That shock is visible in the EBITDA margin: 29.8% in CY19, 23.3% in CY22, and only ~23.5-24% since, the top of the company's 21-24% band. Since CY22 the business has been steady: volume +4% / +6% / +8% (CY23-25, MOSL from company data) with flat realisation per litre (₹227-232), so revenue +6-7% a year and EPS from ₹8.24 to ₹9.60 (+5.2% a year). 2026 broke the pattern: Castrol raised prices twice after the Middle East war pushed up base oil, and Q2CY26 revenue jumped 25% with a 26.4% margin, helped by older, cheaper inventory. Management says costs show up in Q3.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹3,877 cr (CY19) to ₹5,722 cr (CY25); ₹{{F.sales.0|num}} cr in CY26E', unit: 'Revenue from operations (₹ crore); CY26-28E = GAM', x: 'fin.labels', from: 'CY17', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: ~30% before 2020, 23-24% since; we model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'CY17', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 35, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Volume (million litres): 204 (CY19) → 166 (CY20) → 252 (CY25)', unit: 'Lubricant volume, million litres (MOSL, company data)', x: SA.map(a => a.fy), series: [{ name: 'Volume', values: SA.map(a => a.volumeMnL), fmt: 'num' }], labels: 'all', source: 'Motilal Oswal (5-Aug-2026), company data' },
      { type: 'column', title: 'EPS: ₹8.36 (CY19) to ₹9.60 (CY25), then ₹{{F.eps.2|n1}} in CY28E on our numbers', unit: 'EPS (₹); CY26-28E = GAM', x: 'fin.labels', from: 'CY19', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.est },
    ] },
    { exhibit: { type: 'table', title: 'CY23 → CY25 and H1CY26: the P&L (₹ crore)', head: ['', 'CY23', 'CY24', 'CY25', 'H1CY26', 'Note'], wide: [5], rows: [
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', n(C.h1cy26.h1.revenue), 'CY25 +6.6% (volume +8%); H1CY26 +17% (two price rises)'],
      ['Gross margin (Screener)', `${SA[4].grossMarginPct}%`, `${SA[5].grossMarginPct}%`, `${SA[6].grossMarginPct}%`, '~50%', `CY19 ${SA[0].grossMarginPct}%; Q2CY26 ${SQ[5].grossMarginPct}% on low-cost stock`],
      ['EBITDA (Screener)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', n(C.h1cy26.h1.ebitda), 'H1CY26 margin 24.1% (Q1 21.3%, Q2 26.4%)'],
      ['Other income (net of exceptional items)', '{{A.otherIncome.9|num}}', '{{A.otherIncome.10|num}}', '{{A.otherIncome.11|num}}', '37', 'CY25: ₹67.4 cr less the ₹22.5 cr Labour Codes charge'],
      ['Depreciation', '{{A.dep.9|num}}', '{{A.dep.10|num}}', '{{A.dep.11|num}}', '58', 'Incl. right-of-use (leased depots and offices)'],
      { hl: true, cells: ['**Net profit**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', `**${n(C.h1cy26.h1.pat)}**`, 'H1CY26 +24%'] },
      ['EPS (₹)', '{{A.eps.9|n1}}', '{{A.eps.10|n1}}', '{{A.eps.11|n1}}', '5.97', '98.91 cr shares, unchanged since the 2017 bonus; CY25 ₹9.77 before the charge'],
    ], source: 'Screener.in; AR CY25 statement of profit and loss and notes 16-21; Q1/Q2CY26 results' } },
    { callout: '**Our view:** Castrol is a ₹5,700 cr, 24%-margin, debt-free business whose volumes grow ~5-8% a year and whose margin is set by base oil and the rupee, not by the brand alone. 2026 will be its best year for revenue (+{{F.salesGrowth.0|pct}} on our numbers) but not for margin: we model {{F.ebitdaMargin.0|pct}} for CY26E (H1 24.1%, H2 ~20.8%) and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for CY26-28E, ~9% a year from CY25.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Base oil, margins & royalty', kicker: 'Profitability', title: 'Margins: half of every rupee goes on base oil and additives; Castrol prices to keep ₹50-57 of EBITDA per litre, and pays 2.3% of revenue to its parent',
  blocks: [
    { p: `Materials and traded goods cost ₹${n(Y5.cogs)} cr in CY25, ${pct(Y5.cogs, Y5.revenue)}% of revenue (gross margin ~49%; ~55% before 2021). The inputs are base oil (Group I/II from Indian refiners, Group III mostly imported from Singapore and South Korea) and additive packages from the four global suppliers; about 45% of materials are imported, priced off Argus/ICIS and paid in dollars, with ~60 days of hedging. So Castrol's cost moves with crude, refining margins for base oil and the rupee (−5.5% in 2025, −6.5-7% YoY in Q1CY26). Its answer is price: it aims to hold gross margin per litre (₹104 in CY19-21, ₹108-113 in CY22-25) and EBITDA per litre (₹53-55 in CY22-25) rather than the percentage margin. Below gross margin the big lines are sales promotion and dealer schemes (₹${n(Y5.salesPromotion)} cr, ${pct(Y5.salesPromotion, Y5.revenue)}%), freight (${pct(Y5.freight, Y5.revenue)}%), employees (${pct(Y5.employee, Y5.revenue)}%), advertising (${pct(Y5.advertising, Y5.revenue)}%) and the royalty to Castrol Limited, UK (₹${n(Y5.royalty)} cr, ${pct(Y5.royalty, Y5.revenue)}%).` },
    { pair: [
      { type: 'column', title: 'Per litre: revenue ₹190 → ₹227, gross margin ₹104 → ₹111, EBITDA ₹57 → ₹54 (CY19-25)', unit: '₹ per litre (GAM, on MOSL volumes)', x: SA.map(a => a.fy), series: [{ name: 'Gross margin per litre', values: SA.map(a => a.gmPerLitre), fmt: 'num' }, { name: 'EBITDA per litre', values: SA.map(a => a.ebitdaPerLitre), fmt: 'num' }], labels: 'all', source: 'AR / Screener; MOSL volumes; GAM' },
      { type: 'line', title: 'Quarterly: margin 21-26%; Q2CY26 EBITDA per litre ₹71', unit: 'EBITDA margin (%) and EBITDA per litre (₹)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin (%)', values: SQ.map(q => q.ebitdaMarginPct), fmt: 'pct' }, { name: 'EBITDA per litre (₹)', values: SQ.map(q => q.ebitdaPerLitre), fmt: 'num' }], labels: 'all', source: 'Screener.in; MOSL volumes; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'The cost structure, CY24-CY25 (% of revenue from operations)', head: ['', 'CY24', 'CY25', 'CY25 ₹ cr', 'Note'], wide: [4], rows: [
      ['Materials and traded goods', `${pct(Y4.cogs, Y4.revenue)}%`, `${pct(Y5.cogs, Y5.revenue)}%`, n(Y5.cogs), 'Base oil, additives, packing; traded goods ₹254 cr'],
      ['Sales promotion and dealer schemes', `${pct(Y4.salesPromotion, Y4.revenue)}%`, `${pct(Y5.salesPromotion, Y5.revenue)}%`, n(Y5.salesPromotion), 'Mechanic loyalty, counter schemes'],
      ['Freight', `${pct(Y4.freight, Y4.revenue)}%`, `${pct(Y5.freight, Y5.revenue)}%`, n(Y5.freight), '14 depots, 3 plants'],
      ['Employees', `${pct(Y4.employee, Y4.revenue)}%`, `${pct(Y5.employee, Y5.revenue)}%`, n(Y5.employee), '627 permanent employees'],
      ['Advertising', `${pct(Y4.advertising, Y4.revenue)}%`, `${pct(Y5.advertising, Y5.revenue)}%`, n(Y5.advertising), 'Company: 3-4% of revenue incl. other brand spend'],
      ['Royalty to Castrol Ltd (UK)', `${pct(Y4.royalty, Y4.revenue)}%`, `${pct(Y5.royalty, Y5.revenue)}%`, n(Y5.royalty), 'Brand and technology licence'],
      ['Other expenses', `${pct(otherX(Y4), Y4.revenue)}%`, `${pct(otherX(Y5), Y5.revenue)}%`, n(otherX(Y5)), 'Professional and contract services ₹167 cr, power, CSR ₹25 cr'],
      { hl: true, cells: ['**EBITDA margin**', `**${pct(Y4.ebitda, Y4.revenue)}%**`, `**${pct(Y5.ebitda, Y5.revenue)}%**`, `**${n(Y5.ebitda)}**`, 'Band 21-24% (company)'] },
    ], source: 'AR CY25 statement of profit and loss and notes 18-21, 28' } },
    { callout: '**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** Q2CY26\'s 26.4% was helped by selling stock bought before base oil spiked; management said costs would be "more visible in the third quarter" and repeated the 21-24% band. We assume H2CY26 at ~20.8% (Q3 near the bottom of the band, Q4 recovering) and 22.5-23% for CY27-28E, between the band\'s midpoint and CY22-25\'s 23.3-23.8%. Each 1pp of CY28E margin is ~₹75 cr of EBITDA, ~₹0.56 of EPS (4.5%).' },
  ],
};

module.exports = { financials, margins, RD, SRC, C, SG, SA, SQ, n };
Object.assign(module.exports, require('./CASTROLIND.partA2'));

if (require.main === module) {
  if (require('./CASTROLIND.mult').syncMult().changed) require('child_process').execSync('node src/model.js CASTROLIND', { cwd: path.join(__dirname, '..', '..'), stdio: 'inherit' });
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'CASTROLIND.research.js')) ? require('./CASTROLIND.research') : null;
  const base = { financials: P.financials, margins: P.margins, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'CASTROLIND', listing: 'NSE: CASTROLIND · BSE: 500870', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Oil & Gas / Lubricants',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(base) : Object.values(base),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
