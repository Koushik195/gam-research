// Authoring source for the Eris Lifesciences initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit on the attributable basis,
// see ERIS.patch.js). Part B (ERIS.research.js + part2-6, shared ERIS.ctx.js / ERIS.val.js) adds the research chapters.
// Usage: node tools/authoring/ERIS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ERIS', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/ERIS.update-Q2FY27.js instead, and initiation.json is left as published.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ERIS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X =fs.existsSync(path.join(__dirname, 'ERIS.val.js')) ? require('./ERIS.val') : null;

const FYS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const financials = X && (() => {
  const { A, n0, n1, byBase, byPreAm, epsRep, ownersEps, preAmEps, AMORT, ix } = X;
  const i0 = ix('FY20'), sl = a => a.slice(i0, i0 + 7);
  const yrs = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
  return {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue ×2.9 since FY20, margins steady at 35-36%; acquisitions took EPS sideways for four years, then FY26 broke out',
    blocks: [
      { p: `Eris's revenue grew from ₹1,074 cr in FY20 to ₹3,129 cr in FY26 (19.5% a year), but most of that came from buying brands and companies: ₹1,265 cr of dermatology deals in FY23 (Oaknet, then Glenmark's and Dr Reddy's brands), Biocon's nephrology and dermatology brands (₹366 cr) and 51% of Swiss Parenterals (₹638 cr) in FY24, and Biocon's insulin, oncology and critical-care business (₹1,242 cr) in FY25. EBITDA margin has stayed in a 32-36% band throughout (Screener basis). **Profit is where the deals show.** EPS was ₹29.9 in FY22 and ₹25.8 in FY25: brand amortisation rose from ₹45 cr to ₹224 cr, and interest from ₹4 cr to ₹231 cr. FY26 EPS jumped to ₹${n1(epsRep[2026])}, but ₹${n1(epsRep[2026] - byBase[2026])} of that was one-off (a ₹150 cr deferred-tax credit, less a labour-code charge): before them it was ₹${n1(byBase[2026])}, up ${Math.round((byBase[2026] / byBase[2025] - 1) * 100)}% as interest fell and the acquired businesses earned a full year.` },
      { pair: [
        { type: 'column', title: 'Revenue: ₹1,074 cr to ₹3,129 cr in six years', unit: 'Revenue (₹ crore)', x: FYS, series: [{ name: 'Revenue', values: sl(A.sales), fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'Screener.in (consolidated)' },
        { type: 'line', title: 'EBITDA margin: a 32-36% band, no trend', unit: 'EBITDA margin (%), before exceptional items', x: FYS, series: [{ name: 'EBITDA margin', values: sl(A.ebitdaMargin).map(v => Math.round(v * 10) / 10), fmt: 'pct' }], labels: 'all', min: 20, max: 45, source: 'Screener.in' },
      ] },
      { pair: [
        { type: 'column', title: 'D&A and interest: from 5% to 15% of revenue', unit: '₹ crore', x: FYS, series: [{ name: 'Depreciation & amortisation', values: sl(A.dep), fmt: 'num' }, { name: 'Interest', values: sl(A.interest), fmt: 'num' }], labels: 'none', source: 'Screener.in' },
        { type: 'column', title: 'EPS: flat FY21-25, then up; one-offs flatter FY26', unit: 'EPS (₹)', x: FYS, series: [{ name: 'Reported', values: yrs.map(y => epsRep[y]), fmt: 'n1' }, { name: 'Before one-off items', values: yrs.map(y => Math.round(byBase[y] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY26 notes 35C-D; GAM' },
      ] },
      { exhibit: { type: 'table', title: 'FY22 → FY26: what the acquisitions did to the P&L (₹ crore)', head: ['', 'FY22', 'FY24', 'FY25', 'FY26', 'Note'], wide: [5], rows: [
        ['Revenue', '{{A.sales.7|num}}', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', 'Biocon insulin from Apr-2024; Swiss from Feb-2024'],
        ['EBITDA', '{{A.ebitda.7|num}}', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', 'Company FY26: ₹1,128 cr before exceptional items'],
        ['Brand amortisation (in D&A)', n0(AMORT[2022]), n0(AMORT[2024]), n0(AMORT[2025]), n0(AMORT[2026]), 'Acquired brands, ₹4,298 cr gross at Mar-26'],
        ['Depreciation & amortisation', '{{A.dep.7|num}}', '{{A.dep.9|num}}', '{{A.dep.10|num}}', '{{A.dep.11|num}}', ''],
        ['Finance cost', '{{A.interest.7|num}}', '{{A.interest.9|num}}', '{{A.interest.10|num}}', '{{A.interest.11|num}}', 'Borrowings ₹84 cr (Mar-22) → ₹2,781 cr (Mar-24)'],
        { hl: true, cells: ['**Profit to shareholders**', '**{{A.pat.7|num}}**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', 'FY26 incl. +₹150 cr DTL credit'] },
        ['EPS reported / before one-offs / before amortisation (₹)', `${epsRep[2022]} / ${n1(byBase[2022])} / ${n1(byPreAm[2022])}`, `${epsRep[2024]} / ${n1(byBase[2024])} / ${n1(byPreAm[2024])}`, `${epsRep[2025]} / ${n1(byBase[2025])} / ${n1(byPreAm[2025])}`, `${epsRep[2026]} / ${n1(byBase[2026])} / ${n1(byPreAm[2026])}`, 'Amortisation added back after that year\'s tax rate'],
      ], source: 'Screener.in; AR FY23, FY25, FY26 (note 2: amortisation; note 35: one-offs); GAM' } },
      { callout: `**Our view:** the operating engine is steady (DBF EBITDA margin ~36-37%), and the acquisitions are now paying their way at the EPS line as debt falls. We forecast EPS to shareholders of ₹${n1(ownersEps[0])} / ${n1(ownersEps[1])} / ${n1(ownersEps[2])} for FY27-29E (₹${n1(preAmEps[0])} / ${n1(preAmEps[1])} / ${n1(preAmEps[2])} before brand amortisation): ${Math.round(X.epsCagr)}% a year from FY26's ₹${n1(byBase[2026])} before one-offs, about a fifth of the increase from lower interest and the rest from revenue growth of ~12% a year and a slightly higher margin.` },
    ],
  };
})();

const capital = X && (() => {
  const { n0 } = X;
  return {
    id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Four years, ~₹4,300 cr of acquisitions, mostly with debt: ROCE fell from 27% to 14%',
    blocks: [
      { p: 'Until FY22 Eris was a cash machine: ROCE above 25%, net cash, dividends of 13-21% of profit, little capex. It then spent about ₹4,300 cr in four years (FY23-26) buying brands and businesses, ₹3,830 cr of it in cash, largely borrowed: Oaknet (₹655 cr, May-2022), Glenmark\'s and Dr Reddy\'s derma brands (₹615 cr, FY23), Biocon\'s nephro-derma brands (₹366 cr, Nov-2023), 51% of Swiss Parenterals (₹638 cr, Feb-2024), Biocon\'s insulin, oncology and critical-care business (₹1,242 cr, Apr-2024), 19% more of Swiss from its own promoters (₹237.5 cr, Apr-2024), Chemman/Bionxt and 30% of Levim (₹78 cr). The last 30% of Swiss (₹423 cr) was paid for in shares in Jan-2026. At Mar-26 the balance sheet carried ₹912 cr of goodwill (₹532 cr of it Swiss Parenterals) and ₹3,562 cr of acquired brands net of amortisation (₹4,298 cr gross).' },
      { pair: [
        { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: FYS, series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: 'Screener.in cash flow (FY23 capex includes brand purchases)' },
        { type: 'line', title: 'ROCE: from 27% to 14%', unit: 'Return on capital employed (%)', x: FYS.slice(1), series: [{ name: 'ROCE', values: [27, 25, 17, 11, 12, 14], fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in (company-reported FY26 ROCE: 15%)' },
      ] },
      { exhibit: { type: 'table', title: 'The acquisitions (₹ crore)', head: ['When', 'What', 'Price', 'How paid', 'Goodwill at Mar-26'], wide: [1], rows: [
        ['May-2022', 'Oaknet Healthcare (derma, women\'s health)', '655', 'Cash and debt', '238'],
        ['Jan-Mar 2023', 'Glenmark (9 derma brands) and Dr Reddy\'s (9 brands)', '340 + 275', 'Debt', '–'],
        ['Nov-2023', 'Biocon Biologics: India nephrology and dermatology brands', '366', 'Debt', '3'],
        ['Feb-2024 / Apr-2024 / Jan-2026', 'Swiss Parenterals: 51% / 19% (from Eris\'s promoters) / 30% (from its founder)', '638 / 237.5 / 423', 'Cash / cash / 23.06 lakh new shares', '532'],
        ['Apr-2024', 'Biocon Biologics: India insulin, oncology, critical care', '1,242', 'Debt', '29'],
        ['Oct-2024 / Feb-2025', 'Chemman Labs (Eris Bionxt) / 30% of Levim Lifetech (JV)', '27 / 51', 'Cash', '16'],
        ['Mar-2026', 'Velbiom probiotics brands', '50', 'Cash', '–'],
      ], source: 'AR FY23 notes 27.1-27.5; AR FY25 note 27.3; AR FY26 notes 2(f), 27.2-27.6' } },
      { callout: `**The arithmetic.** EBITDA rose 2.3x from FY22 to FY26, but the capital the deals tied up rose faster, so ROCE (Screener) fell from 25% to 14%. Management targets 23-25% by FY28 as EBITDA grows and debt is repaid; on our numbers ROE reaches ${Math.round(X.F.roe[2])}% by FY29E. The insulin deal is the one that has clearly worked: market share 9% → 16% and growth of 26% in a flat market. Swiss Parenterals (₹1,299 cr paid for 100%) is the open question: FY26 EBITDA ₹110 cr, an EU-GMP setback and guidance cut to flat growth for FY27.` },
    ],
  };
})();

const balance = X && (() => {
  const { ndCo, lev, intBuild, YRS, F, n1, ND_HIST, FY26, KD, n0 } = X;
  return {
    id: 'balance', nav: 'Debt & deleveraging', kicker: 'Balance sheet', title: `Net debt ₹2,255 cr (2.0x EBITDA) at Mar-26; on our numbers it falls below ₹400 cr by Mar-29`,
    blocks: [
      { p: `Borrowings were ₹${n0(FY26.borrowings.total)} cr at Mar-26 (excluding ₹49 cr of leases): ₹1,250 cr of unsecured NCDs at 8.73% (repayable in two equal parts in Dec-2026 and Dec-2027), ~₹606 cr of bank term loans amortising quarterly (T-bill or repo-linked), ₹401 cr of working-capital loans and a ₹52 cr book overdraft, against ₹67 cr of cash. Net debt was ₹2,255 cr (company), 2.0x EBITDA, down from ~₹3,000 cr (3.9x) at Mar-24. India Ratings rates the company IND AA/Stable. Management's target is net debt below 1.5x TTM EBITDA by Dec-2026. On our path (all free cash after dividends repays debt) net debt is ₹${n0(ndCo[1])} cr at Mar-27, ₹${n0(ndCo[2])} cr at Mar-28 and ₹${n0(ndCo[3])} cr at Mar-29.` },
      { pair: [
        { type: 'column', title: 'Net debt: ₹3,000 cr → ₹2,255 cr in two years', unit: 'Net debt (₹ crore), company basis; FY27-29E = GAM', x: [...Object.keys(ND_HIST), ...YRS], series: [{ name: 'Net debt', values: [...Object.values(ND_HIST), ...ndCo.slice(1).map(Math.round)], fmt: 'num' }], labels: 'all', highlight: 'Mar-26', source: 'Company decks (Q2FY26 p15, Q4FY26 p16); GAM' },
        { type: 'line', title: 'Net debt / EBITDA: 3.9x → 2.0x → below 1x by FY28E', unit: 'Net debt ÷ EBITDA (x)', x: ['Mar-24', 'Mar-25', 'Mar-26', ...YRS], series: [{ name: 'Net debt / EBITDA', values: [3.9, 2.2, ...lev.map(v => Math.round(v * 100) / 100)], fmt: 'x' }], labels: 'all', min: 0, max: 4.5, source: 'Company decks; GAM' },
      ] },
      { exhibit: { type: 'table', title: 'Our deleveraging path (₹ crore)', head: ['', 'Mar-26', 'Mar-27E', 'Mar-28E', 'Mar-29E'], rows: [
        { hl: true, cells: ['**Net debt, company basis**', ...ndCo.map(v => `**${n0(v)}**`)] },
        ['Net debt / EBITDA', ...lev.map(v => v.toFixed(2) + 'x')],
        ['NCDs outstanding (face)', '1,250', '625', '–', '–'],
        ['Interest (year to; model)', n0(FY26.financeCost), ...F.interest.map(n0)],
        ['EBITDA / interest', n1(1120 / FY26.financeCost) + 'x', ...F.ebitda.map((e, i) => n1(e / F.interest[i]) + 'x')],
      ], source: `AR FY26 note 13; GAM. Interest = ${KD}% (FY26 finance cost ÷ average borrowings) on average gross debt (net debt + ~₹70 cr of cash), checked against the model in ERIS.ctx.js.` } },
      { callout: '**What to watch.** (1) Working capital: receivables rose from ₹459 cr to ₹680 cr in FY26 (debtor days ~79) and inventory from ₹335 cr to ₹437 cr; management targets ~60 days within two quarters, and Q1FY27 OCF was 77% of EBITDA. (2) Capex: ₹750-800 cr guided over FY26-28 (₹297 cr spent in FY26). (3) Up to ₹100 cr more for the Levim joint venture, and the end of the "no acquisitions" pause once leverage is below 1x: Eris has bought something almost every year since 2022.' },
    ],
  };
})();

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: four founder-promoters own 54%, no pledges; domestic funds have replaced foreign ones',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up, foreign down (Screener basis)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: ~54-55% for three years', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Net profit is profit attributable to shareholders (after minorities; ERIS.patch.js). FY26 includes a ₹150 cr one-off deferred-tax credit and a ₹17 cr exceptional labour-code charge (shown in other income by Screener). Forecast profit includes ~₹6-8 cr a year of minorities\' share (no minority line in the engine); our EPS to shareholders deducts it.' },
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } }, { key: 'dep', name: 'Depreciation & amortisation (incl. brands)' },
      { key: 'interest', name: 'Interest' }, { key: 'otherIncome', name: 'Other income (history incl. exceptional items)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners; forecasts before minorities)', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income incl. exceptional' },
      { key: 'dep', name: 'Depreciation & amortisation' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

const statementNotes = {};
module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'ERIS.research.js')) ? require('./ERIS.research') : null;
  const report = {
    symbol: 'ERIS', listing: 'NSE: ERIS · BSE: 540596', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Healthcare',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements].filter(Boolean),
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
