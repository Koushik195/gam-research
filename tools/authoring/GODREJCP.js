// Authoring source for the Godrej Consumer Products initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A
// (this file + GODREJCP.partA2.js): chapters built on reported financials (Screener, consolidated; FY = April-March; revenue
// on the new basis from FY25, promotional spends netted from revenue; FY24 and earlier as reported). Part B
// (GODREJCP.research.js + part2-6, shared GODREJCP.ctx.js) adds the research chapters, cover, rating and statement notes.
// Usage: node tools/authoring/GODREJCP.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GODREJCP', 'research');
// The initiation text and multiples are frozen at 30-Sep-2026 (TCS.js precedent). Once the model rolls to a results-update date,
// the update is written by tools/authoring/GODREJCP.update-<Q>.js, and initiation.json is left as published.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('GODREJCP: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC ={ co: 'GCPL annual reports; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const SQ = SG.quarterly, EX = C.exceptional.rows, F6 = C.fy26, F5 = C.fy25, F4 = C.fy24;
const n = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, c) => Math.round(a / c * 1000) / 10;
const { capital, balance } = require('./GODREJCP.partA2');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five years of ~4% EPS growth: revenue grew ~7% a year, but price cuts, A&P, Africa and new categories absorbed the gains; FY24 showed a loss on ₹2,477 cr of Africa write-offs',
  blocks: [
    { p: `On the new revenue basis (promotional spends netted from sales), GCPL's net sales rose from ₹10,736 cr in FY21 to ₹15,100 cr in FY26, 7.1% a year: India compounded ~9%, Latin America ~9%, while Indonesia (2%) and Africa (5%, after selling East Africa in Mar-2024) lagged. Profit did not keep up. EPS before exceptional items was ₹17.1 in FY21 and ₹20.5 in FY26, only 3.6% a year: palm-oil inflation in FY22-23 cut the gross margin to ~49-50%, the Raymond brands (bought for ₹2,825 cr cash in May-2023) and stepped-up media diluted returns, and interest rose as GCPL moved from ₹2,290 cr of net cash (Mar-23) to ₹727 cr of net debt (Mar-26). FY24 reported a loss (EPS −₹5.5) because of ₹2,477 cr of exceptional items in Africa: a ₹1,391 cr impairment of goodwill and brands, an ₹822 cr loss on selling Godrej East Africa Holdings and a ₹105 cr loss on the Kenya dry-hair business, none of it tax-deductible. FY25 profit then carried a ₹373 cr deferred-tax charge (incl. MAT credit written off), so the tax rate was 31%.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹11,029 cr (FY21) to ₹15,178 cr (FY26), ₹{{F.sales.2|num}} cr in FY29E', unit: 'Revenue from operations (₹ crore); FY25 onward new basis (promotions netted), FY24 and earlier as reported; FY27-29E = GAM', x: 'fin.labels', from: 'FY17', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 18-22% band; we model 19.9% → 20.7%', unit: 'EBITDA margin on revenue (%); FY25 onward ~0.5pp higher because of the revenue restatement', x: 'fin.labels', from: 'FY17', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 14, max: 26, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went', unit: 'FY26, % of revenue from operations (consolidated, new basis)', x: ['Materials and traded goods', 'Employees', 'Advertising & promotion', 'Other costs (freight, power, rent, overheads)', 'EBITDA'], series: [{ name: 'Share', values: [pct(F6.materials, F6.revenue), pct(F6.employeeCost, F6.revenue), F6.aAndPPct, pct(F6.otherExpenses - F6.aAndP, F6.revenue), pct(F6.ebitdaSegments, F6.revenue)], fmt: 'pct' }], labels: 'all', highlight: 'EBITDA', source: 'AR FY26 consolidated P&L and notes 30-35; A&P (restated) from the Q4FY26 deck' },
      { type: 'column', title: 'EPS: reported vs before exceptional items; FY24 loss was Africa write-offs', unit: 'EPS (₹); before exceptional items = (PAT + exceptional items) ÷ shares', x: EX.map(e => e.fy), series: [{ name: 'Reported', values: EX.map(e => e.epsReported), fmt: 'n1' }, { name: 'Before exceptional items', values: EX.map(e => e.epsBei), fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY25-26 note 36; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', `FY24 old basis; FY25 restated (−₹${n(F6.restatementFy25)} cr vs ₹${n(F6.revenueOldBasisFy25)} cr reported); FY26 +8.4%`],
      ['EBITDA (before other income)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', `AR segment results: ₹${n(F4.ebitdaSegments)} / ${n(F5.ebitdaSegments)} / ${n(F6.ebitdaSegments)} cr`],
      ['Other income (company)', n(F4.otherIncome), n(F5.otherIncome), n(F6.otherIncome), 'Treasury income on ~₹3,700-4,100 cr of deposits, bonds and funds'],
      ['Finance cost', n(F4.financeCost), n(F5.financeCost), n(F6.financeCost), 'Commercial paper in India, bank loans abroad; FY25 incl. ₹27 cr Argentina hyperinflation loss'],
      ['Exceptional items', `(${n(-F4.exceptional)})`, `(${n(-F5.exceptional)})`, `(${n(-F6.exceptional)})`, 'FY24 Africa impairment and East Africa exit; FY26 restructuring, litigation, labour codes'],
      ['Tax', n(F4.tax), n(F5.tax), n(F6.tax), 'FY24-25 deferred-tax charges ₹364 / 373 cr; FY26 incl. ₹37 cr prior-period tax'],
      { hl: true, cells: ['**Net profit (attributable)**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', `Before exceptional items: ₹${n(F4.patBei)} / ${n(F5.patBei)} / ${n(F6.patBei)} cr`] },
      ['EPS (₹): reported / before exceptional items', `${EX[4].epsReported} / ${EX[4].epsBei}`, `${EX[5].epsReported} / ${EX[5].epsBei}`, `${EX[6].epsReported} / ${EX[6].epsBei}`, '102.3 cr shares; no minorities'],
    ], source: 'Screener.in; AR FY25 and FY26 consolidated statements and notes 10, 29, 33, 36' } },
    { callout: '**Our view:** GCPL is a ₹15,000 cr business whose profit has compounded at low single digits for five years even as it rebuilt its portfolio. FY27 starts well on revenue (Q1 +19%, UVG 9%) but carries a cost shock, a CEO change, a distributor-inventory correction and a step-up in media. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E: ~12% a year on EPS before exceptional items, faster than the last five years but below consensus.' },
  ],
};

const mq = SQ.filter(q => q.mCons != null);
const margins = {
  id: 'margins', nav: 'Margins & input costs', kicker: 'Profitability', title: 'Margins: hostage to palm oil and crude derivatives; India below its 24-26% "normative" range in two successive first halves',
  blocks: [
    { p: `Materials take ~49% of revenue (FY26). Three baskets matter: palm-oil derivatives for soaps (Cinthol, Godrej No.1; palm went from ~4,000 to ~4,500 ringgit a tonne in early 2026), crude derivatives for household insecticides, air fresheners and liquid detergent (kerosene, LPG propellant, LABSA), and packaging. The gross margin was ~49-50% in FY22-23 (palm spike after the Ukraine war), recovered to ~54% in FY24 and slipped to ~51% in FY26 as palm rose again. Q1FY27 was the worst cost quarter in years: LPG, kerosene and LABSA trebled after the West Asia war (LPG ₹60/kg before, ₹190 at the peak, ~₹90 by August), India's cost impact was ~6% over plan (9-10% in all) against ~5% price, and India's gross margin fell 280bp to 47.8% (consolidated 48.1%, −260bp, MOSL). GCPL protects EBITDA by cutting media (−7-8% in Q1FY27) and costs, then pricing in steps; India's operating margin was 21.6% in Q1 against a stated "normative" 24-26% a year.` },
    { pair: [
      { type: 'line', title: 'Operating EBITDA margin by quarter: India 21.6% in Q1FY27', unit: 'Company operating EBITDA margin after adjusting royalty and business-support charges (%); Q1FY26 on the old revenue basis', x: mq.map(q => q.q), series: [{ name: 'Consolidated', values: mq.map(q => q.mCons), fmt: 'pct' }, { name: 'India', values: mq.map(q => q.mIn), fmt: 'pct' }, { name: 'GAUM', values: mq.map(q => q.mAf), fmt: 'pct' }], labels: 'all', min: 5, max: 30, source: 'GCPL results decks Q1FY26-Q1FY27' },
      { type: 'line', title: 'Gross margin: 49% (FY23) → 54% (FY24) → 51% (FY26)', unit: 'Gross margin (%), Screener; FY25 onward on the restated revenue basis', x: 'A.labels', from: 'FY19', series: [{ name: 'Gross margin', ref: 'A.grossMargin', fmt: 'pct' }], labels: 'all', min: 40, max: 60, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'column', title: 'A&P spend by quarter (restated): cut when costs spike', unit: 'Consolidated advertising & promotion (₹ crore), new revenue basis', x: SQ.filter(q => q.aAndP).map(q => q.q), series: [{ name: 'A&P', values: SQ.filter(q => q.aAndP).map(q => q.aAndP), fmt: 'num' }], labels: 'all', source: 'Q4FY26 deck (restated A&P Q1FY25-Q4FY26); Q1FY27 not disclosed (media −7-8%)' } },
    { callout: `**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** H1FY27 India margins stay below normative (Q2 still consumes high-cost LPG and kerosene), H2 recovers, but the new CEO is adding ~₹200 cr a year of media and correcting ₹125-150 cr of distributor inventory. A&P fell from 9.5% of revenue (FY24) to 7.7% (FY26); it has to go back up for the new categories, so we do not model a return to the top of the range. Each 1pp of FY28E EBITDA margin is ~₹191 cr of EBITDA, ~₹1.4 of EPS (~5.5%).` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Godrej family 53.1%, Indian institutions 19.6% and rising, foreign funds 12.3% and falling',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds selling, Indian institutions buying', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 63.0% → 53.1% after the Dec-2024 reclassification', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts. Revenue for FY25-FY26 is on the new basis (customer promotional spends netted from revenue, ICAI EAC opinion of Feb-2026; FY25 restated by ₹368 cr); FY15-FY24 are as originally reported, so FY25 growth is understated. Quarterly revenue to Q3FY26 is on the old basis and Q4FY26 onward on the new basis. Screener\'s "other income" line includes exceptional items. Net profit is attributable to GCPL\'s shareholders (no minorities since FY18). Forecast years (FY27-29E) are GAM estimates.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 40 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items, Screener)', flag: { type: 'pct', th: 60 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
    ] } },
  ],
};

module.exports = { financials, margins, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'GODREJCP.research.js')) ? require('./GODREJCP.research') : null;
  const report = {
    symbol: 'GODREJCP', listing: 'NSE: GODREJCP · BSE: 532424', date: '30 September 2026', rating: B?.rating || 'BUY', analysts: 'GAM Research — Consumer',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, margins, capital, balance, ownershipBase, statements }) : [financials, margins, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
