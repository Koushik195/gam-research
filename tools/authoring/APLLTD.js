// Authoring source for the Alembic Pharmaceuticals initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; APLLTD.patch.js sets Net Profit to
// profit attributable to owners): financial trajectory, margins and R&D. APLLTD.partA2.js: capital allocation, balance
// sheet and cash, ownership base, annotated statements. Part B (APLLTD.research.js + part2-6, shared APLLTD.ctx.js) adds
// the research chapters. Usage: node tools/authoring/APLLTD.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'APLLTD', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/APLLTD.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('APLLTD: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = fs.existsSync(path.join(__dirname, 'APLLTD.ctx.js')) ? require('./APLLTD.ctx') : null;
const SRC = { est: 'Company, Screener.in (consolidated), GAM Research estimates' };
const FYS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = X && (() => {
  const { A, b, ix, n0, n1, pc, epsRep, epsAdj, epsU, cagr, F, FY26 } = X;
  const i20 = ix('FY20'), mg = FYS.map(f => Math.round(A.ebitdaMargin[ix(f)] * 10) / 10);
  return {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue 1.6x since FY20, but EPS still below FY20: the plant-building years took margins from 27% to 12%, and the climb back has reached only 15%',
    blocks: [
      { p: `Alembic's revenue grew from ₹${n0(A.sales[i20])} cr in FY20 to ₹${n0(A.sales[b])} cr in FY26 (${n1(cagr(A.sales[i20], A.sales[b], 6))}% a year). Profit did not follow. EPS was ₹${n1(epsRep[2020])} in FY20 and ₹${n1(epsRep[2021])} in FY21, when COVID-era US demand (sartans, azithromycin) lifted the operating margin to ${n1(A.ebitdaMargin[ix('FY21')])}%. Then the bill for the 2015-21 build-out arrived: new FDA plants for oncology, injectables, dermatology and oral solids started depreciating while they were still under-used, US prices fell and R&D stayed high. The margin dropped to ${n1(A.ebitdaMargin[ix('FY23')])}% in FY23 and EPS to ₹${n1(epsRep[2023])} (after a one-time write-off on the Aleor dermatology assets). Since then the recovery has been slow: margin ${mg.slice(4).join('% / ')}% in FY24-26, EPS ₹${n1(epsRep[2024])} / ${n1(epsRep[2025])} / ${n1(epsRep[2026])}. FY26's ₹${n1(epsRep[2026])} is flattered by a ₹${FY26.oneOffTaxCredit} cr one-time tax credit and depressed by ₹${n0(-FY26.exceptional.total)} cr of exceptional charges (labour codes, a Sikkim plant write-down): ₹${n1(epsAdj[2026])} without both.` },
      { pair: [
        { type: 'column', title: `Revenue: ₹${n0(A.sales[i20])} cr to ₹${n0(A.sales[b])} cr in six years`, unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY17', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
        { type: 'line', title: 'Operating margin: from 27% (FY21) to 12% (FY23), 15% since', unit: 'EBITDA margin (%), Screener operating profit (after R&D)', x: FYS, series: [{ name: 'EBITDA margin', values: mg, fmt: 'pct' }], labels: 'all', min: 0, max: 32, highlight: 'FY26', source: 'Screener.in (annual operating profit)' },
      ] },
      { pair: [
        { type: 'column', title: 'EPS: the FY21 peak is still ahead of FY29E', unit: 'EPS (₹), reported; FY27-29E = GAM', x: [...FYS, ...F.years], series: [{ name: 'EPS', values: [...FYS.map(f => Math.round(epsRep[2000 + +f.slice(2)] * 10) / 10), ...epsU.map(v => Math.round(v * 10) / 10)], fmt: 'n1' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM Research' },
        { type: 'hbar', title: 'Where each rupee of FY26 revenue went', unit: 'FY26, % of revenue (Screener cost split)', x: ['Materials', 'Employees', 'Other expenses (incl. R&D ~10%)', 'EBITDA'], series: [{ name: 'Share', values: [A.materialPct[b], A.employeePct[b], 100 - A.materialPct[b] - A.employeePct[b] - A.ebitdaMargin[b], A.ebitdaMargin[b]].map(v => Math.round(v * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'EBITDA', source: 'Screener.in; Q4FY26 presentation (R&D)' },
      ] },
      { exhibit: { type: 'table', title: 'FY24 → FY27E (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'Note'], wide: [5], rows: [
        ['Revenue', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', '{{F.sales.0|num}}', 'FY27E: US +18%, ex-US +15%, API +12%, India +8%'],
        ['EBITDA (after R&D)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', '{{F.ebitda.0|num}}', `R&D ₹${n0(FY26.rnd)} cr in FY26 (${n1(FY26.rndPct)}%); ₹750-800 cr guided`],
        ['Other income (Screener: net of exceptional items)', '{{A.otherIncome.9|num}}', '{{A.otherIncome.10|num}}', '{{A.otherIncome.11|num}}', '{{F.otherIncome.0|num}}', `FY26: ₹${n1(FY26.otherIncome.total)} cr incl. ₹${n1(FY26.otherIncome.fx)} cr FX gain, less ₹${n1(-FY26.exceptional.total)} cr exceptional; FY27E excludes FX`],
        ['Depreciation & amortisation', '{{A.dep.9|num}}', '{{A.dep.10|num}}', '{{A.dep.11|num}}', '{{F.dep.0|num}}', 'Utility Therapeutics intangibles from Q4FY26'],
        ['Finance cost', '{{A.interest.9|num}}', '{{A.interest.10|num}}', '{{A.interest.11|num}}', '{{F.interest.0|num}}', 'Gross debt ₹1,361 cr Mar-26, ~₹1,600 cr Jun-26'],
        ['Effective tax rate', '{{A.taxPct.9|pct}}', '{{A.taxPct.10|pct}}', '{{A.taxPct.11|pct}}', '22%', `FY26 after a ₹${FY26.oneOffTaxCredit} cr one-time credit; new regime from FY27`],
        { hl: true, cells: ['**Net profit (to owners)**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', '**{{F.pat.0|num}}**', 'Minorities tiny (loss-making subsidiaries)'] },
        ['EPS (₹)', n1(epsRep[2024]), n1(epsRep[2025]), n1(epsRep[2026]), n1(epsU[0]), `FY27E ${pc(epsU[0] / epsRep[2026] * 100 - 100)} reported, ${pc(epsU[0] / epsAdj[2026] * 100 - 100)} vs FY26 before one-offs`],
      ], source: 'Screener.in; AR FY26 notes 22, 27; Q4FY26 and Q1FY27 presentations and calls; GAM' } },
      { callout: `**Our view:** this is a recovery that has been "next year" for four years. Revenue has grown steadily (8-10% a year); the problem has been what sits between revenue and profit: R&D at 8-11% of sales, depreciation on plants built ahead of demand, and now a US branded launch. We forecast EPS of ₹${n1(epsU[0])} / ${n1(epsU[1])} / ${n1(epsU[2])} for FY27-29E, a ${Math.round(X.epsCagr)}% CAGR from FY26's ₹${n1(epsAdj[2026])} before one-offs: real growth, but below both brokers who publish estimates, because we give less credit to the US after Bosutinib's exclusivity and to the promised margin step-up.` },
    ],
  };
})();

const margins = X && (() => {
  const { SQ, QL, Q1, FY26, n1, n0, F, AS, SHARES } = X;
  return {
    id: 'margins', nav: 'Margins & R&D', kicker: 'Profitability', title: 'Margins: gross margin fell from 76% to 71% on mix, R&D runs at 9-11% of sales, and a US branded launch costs ~150bp this year',
    blocks: [
      { p: `Alembic keeps 70-75 paise of every rupee of sales after materials (company guidance range; ${Q1.grossMarginPct}% in Q1FY27 vs ${Q1.grossMarginPrevPct}% a year earlier) — far below the ~80% of a mainly branded company, because half its sales are US generics and API. It then spends heavily on R&D: ₹${n0(FY26.rnd)} cr in FY26 (${n1(FY26.rndPct)}% of sales; 11% in Q4FY26 on peptide exhibit batches) and ₹${Q1.rnd} cr in Q1FY27 (${Q1.rndPct}%), with ₹750-800 cr guided for FY27. Before R&D the business earned 25% in FY26 (₹${n0(FY26.ebitdaBeforeRnd)} cr, company); after R&D, on Screener's basis, ${n1(X.A.ebitdaMargin[X.b])}%. Q1FY27's gross margin fell five points because the mix moved to US generics and API (up 49% and 33%), solvent prices rose with the Middle East conflict and an ophthalmic line was shut for debottlenecking. The new cost is the US branded business (Alembic Therapeutics, Pivya): the CFO guided ~150bp of FY27 margin dilution, front-loaded, and breakeven as a trend by the end of FY27.` },
      { pair: [
        { type: 'line', title: 'Gross margin 70-76%; EBITDA margin 12-16%', unit: 'Quarterly (%)', x: QL, series: [{ name: 'Gross margin (company)', values: SQ.map(q => q.grossMarginPct ?? null), fmt: 'pct' }, { name: 'EBITDA margin (Screener)', values: SQ.map(q => q.ebitdaMarginPct), fmt: 'pct' }], labels: 'last', min: 0, max: 85, source: 'Company presentations; Screener.in' },
        { type: 'column', title: 'Our margin path: 16.0% → 17.8%, below the ~20% the MD talks about', unit: 'EBITDA margin (%), Screener basis; FY27-29E = GAM', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EBITDA margin', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.round(X.A.ebitdaMargin[X.ix(f)] * 10) / 10), ...F.ebitdaMargin.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM' },
      ] },
      { exhibit: { type: 'table', title: 'Q1FY27 cost lines (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'YoY', 'What drives it'], wide: [4], rows: [
        ['Materials', '407', '620', '+52%', 'US generics and API mix; solvent prices; ophthalmic-line shutdown'],
        ['Employees', '423', '474', '+12%', 'Increments; US branded field force'],
        ['R&D', String(Q1.rndPrev), String(Q1.rnd), '+28%', 'Peptides, exhibit batches, more filings (4 ANDAs, 3 DMFs in Q1)'],
        ['Other expenses ex R&D', '454', '538', '+18%', 'US branded launch marketing; freight'],
        { hl: true, cells: ['**EBITDA (margin)**', `${Q1.ebitdaPrev} (${Q1.ebitdaMarginPrevPct}%)`, `${Q1.ebitda} (${Q1.ebitdaMarginPct}%)`, '+18%', 'Operating leverage offsets the gross-margin fall'] },
      ], source: 'Q1FY27 presentation p.12; BOBCAPS (4-Aug-2026) fig 2' } },
      { callout: `**So what:** the margin lever is real but slow. Each 1pp of EBITDA margin is ~₹${n0(F.sales[1] / 100)} cr of FY28E EBITDA and ~₹${n1(F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES)} of EPS. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E: Bosutinib and fuller plants help in FY27, the US branded business turns from cost to contribution in FY28, but Bosutinib's exclusivity ends in Nov-2026 and R&D stays near 9% of sales. BOBCAPS has 18.1% for FY28E; the MD's "around 20%" is a two-to-three-year aim we do not bank.` },
    ],
  };
})();

const PA = require('./APLLTD.partA2');
const { capital, balance, ownershipBase, statements, statementNotes } = PA;
module.exports = { financials, margins, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'APLLTD.research.js')) ? require('./APLLTD.research') : null;
  const report = {
    symbol: 'APLLTD', listing: 'NSE: APLLTD · BSE: 533573', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Healthcare',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, margins, capital, balance, ownershipBase, statements }) : [financials, margins, capital, balance, ownershipBase, statements].filter(Boolean),
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
