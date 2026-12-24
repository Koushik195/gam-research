// Authoring source for the Jubilant Pharmova initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (JUBLPHARMA.research.js +
// part2-6, shared JUBLPHARMA.ctx.js / JUBLPHARMA.val.js) adds the research chapters.   Usage: node tools/authoring/JUBLPHARMA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JUBLPHARMA', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/JUBLPHARMA.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('JUBLPHARMA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = fs.existsSync(path.join(__dirname, 'JUBLPHARMA.val.js')) ? require('./JUBLPHARMA.val') : null;

const FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const financials = X && (() => {
  const { A, F, n0, n1, byBase, byRep } = X;
  const i0 = A.labels.indexOf('FY22'), sl = a => a.slice(i0, i0 + 5), yrs = [2022, 2023, 2024, 2025, 2026];
  return {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue +8% a year since the 2021 demerger; margin halved in FY23 and has only partly recovered; one-offs swing reported EPS',
    blocks: [
      { p: `Jubilant Pharmova is what was left of Jubilant Life Sciences after the life-science chemicals business (Jubilant Ingrevia) was demerged in Feb-2021, so we start the history in FY22. Revenue grew from ₹${n0(A.sales[i0])} cr in FY22 to ₹${n0(A.sales[i0 + 4])} cr in FY26 (${n1(X.cagr(A.sales[i0], A.sales[i0 + 4], 4))}% a year). The EBITDA margin (Screener basis, before other income) fell from 18.8% in FY22 to 12.4% in FY23 as US generics prices fell, the solid-dosage plant at Salisbury lost money and radiopharmacies made almost nothing; it has recovered to ${n1(A.ebitdaMargin[i0 + 4])}% as radiopharmaceuticals, allergy and the Spokane injectables plant grew. **Reported EPS is not a guide:** FY25's ₹52.7 includes a ₹672 cr gain on selling the SOFIE stake, and FY23-24 carried impairments on closing Salisbury. Before one-off items (normalised PAT, company) EPS was ₹${n1(byBase[2022])} in FY22, ₹${n1(byBase[2023])} in FY23, ₹${n1(byBase[2024])} in FY24, ₹${n1(byBase[2025])} in FY25 and ₹${n1(byBase[2026])} in FY26.` },
      { pair: [
        { type: 'column', title: 'Revenue: ₹6,130 cr to ₹8,280 cr in four years', unit: 'Revenue (₹ crore)', x: FYS, series: [{ name: 'Revenue', values: sl(A.sales), fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'Screener.in (consolidated)' },
        { type: 'line', title: 'EBITDA margin: 19% → 12% → 15%', unit: 'EBITDA margin (%), Screener basis (excl. other income)', x: FYS, series: [{ name: 'EBITDA margin', values: sl(A.ebitdaMargin).map(v => Math.round(v * 10) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
      ] },
      { pair: [
        { type: 'column', title: 'Depreciation and interest absorb most of EBITDA', unit: '₹ crore', x: FYS, series: [{ name: 'EBITDA', values: sl(A.ebitda), fmt: 'num' }, { name: 'Depreciation & amortisation', values: sl(A.dep), fmt: 'num' }, { name: 'Interest', values: sl(A.interest), fmt: 'num' }], labels: 'none', source: 'Screener.in (FY23 D&A includes impairment)' },
        { type: 'column', title: 'EPS: reported vs before one-off items', unit: 'EPS (₹)', x: FYS, series: [{ name: 'Reported', values: yrs.map(y => byRep[y]), fmt: 'n1' }, { name: 'Before one-off items', values: yrs.map(y => Math.round(byBase[y] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; company decks (normalised PAT); AR FY26 note 43' },
      ] },
      { exhibit: { type: 'table', title: 'FY22 → FY26: the P&L (₹ crore)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Note'], wide: [6], rows: [
        ['Revenue', ...sl(A.sales).map(n0), 'FY26 +14%: CDMO Spokane +48%'],
        ['EBITDA (Screener)', ...sl(A.ebitda).map(n0), 'Company FY26: ₹1,326 cr incl. ₹66 cr other income'],
        ['Depreciation & amortisation', ...sl(A.dep).map(n0), 'FY26: Spokane Line 3 starts depreciating'],
        ['Interest', ...sl(A.interest).map(n0), 'FY26 after ₹33 cr capitalised'],
        ['Exceptional items (pre-tax)', ...sl(A.exceptional).map(n0), 'FY25 SOFIE gain +₹672 cr; FY26 Montreal −₹54 cr'],
        { hl: true, cells: ['**Net profit (reported)**', ...sl(A.pat).map(v => `**${n0(v)}**`), ''] },
        ['Normalised PAT (company)', ...yrs.map(y => n0(X.NORM[y])), 'Before exceptional items and their tax'],
        ['EPS reported / before one-offs (₹)', ...yrs.map(y => `${n1(byRep[y])} / ${n1(byBase[y])}`), '15.93 cr shares'],
      ], source: 'Screener.in; company Q4 decks (normalised PAT); AR FY26 note 43; GAM' } },
      { callout: `**Our view:** FY27 is a second soft year (Montreal remediation, SPECT kits missing in H1, Line 3 depreciation), then earnings step up as SPECT supply returns, Spokane Lines 3 and 4 fill and Montreal losses shrink. We forecast EBITDA of ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E: ${Math.round(X.epsCagr)}% a year from FY26's ₹${n1(byBase[2026])} before one-offs. Most of the increase comes from two places, Radiopharmaceuticals and CDMO injectables, so most of the risk sits there too.` },
    ],
  };
})();

const capital = X && (() => {
  const { A, F, n0 } = X, i0 = A.labels.indexOf('FY22'), sl = a => a.slice(i0, i0 + 5);
  return {
    id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `A ₹${n0(sl(A.capex).slice(1).reduce((s, x) => s + x, 0))} cr build-out in four years: free cash flow around zero since FY23, capital work in progress ₹4,040 cr`,
    blocks: [
      { p: `Since FY23 Jubilant has spent ₹${n0(sl(A.capex).slice(1).reduce((s, x) => s + x, 0))} cr on capex (Screener; the company reports ₹1,668 cr for FY26 alone, including ₹711 cr still owed to suppliers), roughly all its operating cash flow. The money went into: a third and fourth sterile fill-finish line at Spokane (Line 3 started in FY26; Line 4 tech transfers from Q4FY27); a new isolator line at Montreal (Line 5, US$114 m, US$35 m of it funded by Canadian concessional loans, revenue from FY29); six new PET radiopharmacy sites in the US (US$60 m+); drug-discovery capacity in India (1,000 to 2,000 scientists by FY28); and the remediation at Montreal. Capital work in progress rose from ₹1,090 cr (Mar-22) to ₹4,040 cr (Mar-26), so a large part of the capital employed earns nothing yet. **The one disposal:** the 25.8% stake in SOFIE Biosciences was sold in FY25 (₹672 cr gain; ~US$143 m including US$25.8 m contingent), which is why net debt fell that year.` },
      { pair: [
        { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: FYS, series: [{ name: 'Cash from operations', values: sl(A.cfo), fmt: 'num' }, { name: 'Capex', values: sl(A.capex), fmt: 'num' }], labels: 'none', source: 'Screener.in cash flow' },
        { type: 'column', title: 'Capital work in progress: ₹1,090 cr → ₹4,040 cr', unit: '₹ crore', x: FYS, series: [{ name: 'CWIP', values: sl(A.cwip), fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheet' },
      ] },
      { exhibit: { type: 'table', title: 'The projects (company, May-Aug 2026)', head: ['Project', 'Business', 'Status', 'What it adds'], wide: [3], rows: [
        ['Spokane Line 3', 'CDMO sterile injectables', 'Running; commercial batches from late FY27 (FDA approval)', 'US$60-80 m revenue in FY27, peak US$80-90 m by FY28'],
        ['Spokane Line 4', 'CDMO sterile injectables', 'Installed; tech transfer from Q4FY27', 'Lines 3+4 peak US$160-180 m'],
        ['Montreal Line 5', 'CDMO sterile injectables', 'Installation by FY28', 'Revenue from FY29'],
        ['Six PET sites (3 → 9)', 'Radiopharmacies', 'Fully operational FY28', 'US$60 m+ revenue'],
        ['Discovery capacity', 'Drug discovery services', '1,000 → 2,000 FTEs by FY28, 4,000 by FY30', 'US$150 m phased capex'],
      ], source: 'Q4FY26 call (27-May-2026); Q1FY27 deck (10-Aug-2026)' } },
      { callout: `**The arithmetic.** ROCE (Screener) has been 3-10% since FY23. Management's Vision 2030 asks for revenue of ₹13,500 cr, a 23-25% EBITDA margin, zero net debt and a high-teens ROCE by FY30, and says no new projects for 12-18 months. On our numbers capex falls from ₹${n0(F.capex[0])} cr in FY27E to ₹${n0(F.capex[2])} cr in FY29E, free cash flow turns positive in FY28E, and ROCE reaches ${Math.round(F.roce[2])}% in FY29E.` },
    ],
  };
})();

const balance = X && (() => {
  const { ndCo, lev, YRS, F, n0, n1, FY26, Q1 } = X;
  return {
    id: 'balance', nav: 'Debt', kicker: 'Balance sheet', title: `Net debt ₹${n0(Q1.netDebtCompany)} cr at Jun-26 (1.8x EBITDA) and still rising; we see it peaking at Mar-27`,
    blocks: [
      { p: `Borrowings were ₹3,631 cr at Mar-26 including leases (AR note 15.4), up from ₹2,755 cr a year earlier: ₹1,924 cr of new borrowing in cash plus ₹298 cr of currency movement (most debt is in US dollars). Company net debt, which it states at constant currency and net of debt-issue costs, was ₹${n0(FY26.netDebtCompany)} cr at Mar-26 and ₹${n0(Q1.netDebtCompany)} cr at Jun-26 (1.5x and 1.8x trailing EBITDA). Interest cover was 6.0x in Q1FY27. On top of that sit ₹710 cr of long-term capex creditors (payable for equipment already installed). On our numbers net debt (company basis) peaks at ₹${n0(ndCo[1])} cr at Mar-27, then falls to ₹${n0(ndCo[3])} cr by Mar-29; management targets zero by FY30.` },
      { pair: [
        { type: 'column', title: 'Net debt, company basis', unit: '₹ crore; FY27-29E = GAM', x: ['Mar-24', 'Mar-25', 'Mar-26', 'Jun-26', ...YRS], series: [{ name: 'Net debt', values: [2457, 1299, FY26.netDebtCompany, Q1.netDebtCompany, ...ndCo.slice(1).map(Math.round)], fmt: 'num' }], labels: 'all', highlight: 'Jun-26', source: 'Company decks (Q4FY25 p75, Q1FY27 p78); GAM' },
        { type: 'line', title: 'Net debt / EBITDA: peaks in FY27E', unit: 'Net debt ÷ EBITDA incl. other income (x)', x: ['Mar-26', ...YRS], series: [{ name: 'Net debt / EBITDA', values: lev.map(v => Math.round(v * 100) / 100), fmt: 'x' }], labels: 'all', min: 0, max: 2.5, source: 'Company; GAM' },
      ] },
      { exhibit: { type: 'table', title: 'Our debt path (₹ crore)', head: ['', 'Mar-26', 'Mar-27E', 'Mar-28E', 'Mar-29E'], rows: [
        { hl: true, cells: ['**Net debt, company basis**', ...ndCo.map(v => `**${n0(v)}**`)] },
        ['Net debt incl. leases (model)', n0(X.nd0), ...X.ndEngine.map(n0)],
        ['Net debt / EBITDA', ...lev.map(v => v.toFixed(2) + 'x')],
        ['Interest (year to)', n0(FY26.financeCost), ...F.interest.map(n0)],
        ['Free cash flow (model)', n0(X.A.fcf[X.b]), ...F.fcf.map(n0)],
      ], source: `AR FY26 note 15.4; Q1FY27 deck p78; GAM. The company basis is the model figure less ₹${n0(-X.DIFF)} cr (the Mar-26 gap: mainly currency).` } },
      { callout: `**What to watch.** (1) Capex: guided at about FY26's ₹1,668 cr again in FY27; any new project before Lines 4-5 are done would push the debt peak out. (2) Currency: a weaker rupee raises reported debt but also the rupee value of ~95% US-dollar revenue. (3) The contingent US$25.8 m from the SOFIE sale. (4) Our model holds other liabilities, which include the ₹711 cr of capex creditors, at the FY26 share of revenue, so they grow with sales; if the creditors are paid down as capex falls, net debt would be up to ~₹200 cr a year higher than shown. Q1FY27 interest was ₹${n0(54)} cr; we assume ₹${n0(F.interest[0])} cr for FY27E as less interest is capitalised.` },
    ],
  };
})();

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Bhartia family owns 47.7%; domestic funds have replaced foreign ones',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up, foreign down (Screener basis)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 50.7% → 47.7% (Jun-2025 bulk sale)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 55, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. History: Screener (other income net of exceptional items, as Screener shows it: FY25 includes the ₹672 cr SOFIE gain). Forecasts: GAM; EBITDA on the Screener basis (company segment EBITDA less the other income inside it); minorities ~₹1 cr a year, ignored. FY20-21 predate the Feb-2021 demerger of Jubilant Ingrevia and are not comparable with later years.' },
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } }, { key: 'dep', name: 'Depreciation & amortisation' },
      { key: 'interest', name: 'Interest' }, { key: 'otherIncome', name: 'Other income (history incl. exceptional items)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income incl. exceptional' },
      { key: 'dep', name: 'Depreciation & amortisation' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};
module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'JUBLPHARMA.research.js')) ? require('./JUBLPHARMA.research') : null;
  const report = {
    symbol: 'JUBLPHARMA', listing: 'NSE: JUBLPHARMA · BSE: 530019', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Healthcare',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements].filter(Boolean),
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
