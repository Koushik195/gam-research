// Authoring source for the Hindustan Unilever initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A (this
// file): chapters built on reported financials (Screener, consolidated; FY = April-March; FY25-26 continuing operations after
// the Dec-2025 ice-cream demerger, earlier years as reported). Part B (HINDUNILVR.research.js + part2-6, shared
// HINDUNILVR.ctx.js) adds the research chapters, cover, rating and statement notes. Usage: node tools/authoring/HINDUNILVR.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HINDUNILVR', 'research');
const SRC = { co: 'HUL annual reports; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SQ = SG.quarterly, TR = C.treasury, DV = C.dividends.rows, EX = C.exceptional.rows, F6 = C.fy26;
const n = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => Math.round(a / b * 1000) / 10;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five years of 4-5% EPS growth: HUL grew revenue mostly through price, then had to give some back; FY26 profit is flattered by a ₹4,611 cr demerger gain',
  blocks: [
    { p: `HUL's revenue rose from ₹47,028 cr in FY21 to ₹64,468 cr in FY26 (6.5% a year), but most of that came in FY22-FY23, when commodity inflation forced double-digit price increases. From FY24 the story stalled: underlying sales growth (USG, which excludes acquisitions) was ~2% in both FY24 and FY25 as HUL cut prices to pass on falling palm-oil and crude costs and urban demand slowed; turnover excluding ice cream was roughly flat between FY24 and FY26. FY26 then improved through the year (USG 3% in the first half, 5% in Q3, 7% in Q4) and Q1FY27 delivered 10%, the best in 13 quarters. Earnings tell the same story: EPS before exceptional items was ₹34.8 in FY21 and only ₹43.9 in FY26 (4.7% a year), because the EBITDA margin peaked at ~25% in FY21-22 and settled near 23-24%. Reported EPS of ₹64.0 in FY26 is not a guide: it includes the ₹4,611 cr non-cash gain on demerging the ice-cream business.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹47,028 cr (FY21) to ₹64,468 cr (FY26), ₹{{F.sales.2|num}} cr in FY29E', unit: 'Revenue from operations (₹ crore); FY21-24 incl. ice cream, FY25 onward continuing; FY27-29E = GAM', x: 'fin.labels', from: 'FY17', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: ~25% peak in FY21-22, ~23% since; we model 22.8-23.3%', unit: 'EBITDA margin on revenue from operations (%)', x: 'fin.labels', from: 'FY17', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 28, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went', unit: 'FY26, % of revenue from operations (consolidated, continuing)', x: ['Materials and traded goods', 'Advertising and promotion', 'Freight', 'Employees', 'Royalty + central services to Unilever', 'Other costs', 'EBITDA'], series: [{ name: 'Share', values: [pct(F6.materials, F6.revenue), pct(F6.aAndP, F6.revenue), 3.4, pct(F6.employeeCost, F6.revenue), pct(F6.royaltyTechnology + F6.royaltyTrademark + F6.centralServices, F6.revenue), 6.3, pct(F6.ebitda, F6.revenue)], fmt: 'pct' }], labels: 'all', highlight: 'EBITDA', source: 'AR FY26 consolidated notes 29-35 (freight ₹2,202 cr; other costs = the remaining other expenses)' },
      { type: 'column', title: 'EPS: before one-offs ₹34.8 (FY21) to ₹43.9 (FY26); reported FY26 jumps on the demerger gain', unit: 'EPS (₹), attributable; before one-offs = before exceptional items (FY25-26 continuing operations)', x: EX.map(e => e.fy), series: [{ name: 'Reported', values: EX.map(e => e.epsReported), fmt: 'n1' }, { name: 'Before one-offs', values: EX.map(e => e.epsBei), fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY25-26; HUL PAT before exceptional items (FY26 ₹10,324 cr)' },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', 'FY24 incl. ice cream (₹1,793 cr in FY25); FY25-26 continuing: +5.1% in FY26 incl. ₹652 cr from Minimalist'],
      ['EBITDA (before other income)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', 'Margin 23.7% → 24.0% → 23.3% on revenue (company: 23.6% on turnover in FY26)'],
      ['Other income (company)', '811', '1,017', '751', 'Treasury income fell as ₹3,489 cr went into Minimalist and OZiva and dividends exceeded profit'],
      ['Exceptional items (continuing)', '6', '347', '(235)', 'FY25 Pureit sale +₹595 cr; FY26 acquisition fair-value charges −₹502 cr, Nutritionalab +₹256 cr, MAP royalty refund +₹273 cr'],
      ['Depreciation / finance cost', '1,216 / 334', '1,253 / 381', '1,333 / 410', 'Finance cost is leases and interest on taxes; no borrowings'],
      ['Profit from discontinued operations', '–', '(9)', '4,407', 'FY26 = ice-cream demerger gain ₹4,611 cr less eight months of ice-cream losses'],
      { hl: true, cells: ['**Net profit (attributable)**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', 'PAT before exceptional items: ~₹10,273 cr / ~₹10,394 cr / ₹10,324 cr'] },
      ['EPS (₹): reported / before one-offs', '43.7 / 43.7', '45.3 / 44.1', '64.0 / 43.9', '234.96 cr shares since the Apr-2020 GSK Consumer Healthcare merger'],
    ], source: 'Screener.in; AR FY25-FY26 consolidated statements and notes 28, 36, 44' } },
    { callout: '**Our view:** HUL is a ₹64,000 cr business that has barely grown profit in five years. The new team has restarted volume growth (UVG 4-6% in the last three quarters) with sharper pricing, market-making in under-penetrated formats and more channel focus, and has bought growth in premium beauty. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E: ~9% a year on EPS before one-offs, the fastest since FY23 but still not the double digits HUL used to promise.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: 'Margins: held inside a 1-2 point band for five years by trading off A&P, price and savings; the new 22-24% band gives room to invest',
  blocks: [
    { p: `HUL manages margin, not gross margin. Materials and traded goods take ~49% of revenue (FY26; 48.5% in FY25), driven by palm oil (soaps), crude derivatives such as linear alkyl benzene and packaging (detergents, dishwash, bottles), tea and milk solids. When these rise HUL raises prices with a lag and trims overheads and "non-working" media; when they fall it cuts prices and spends more on advertising. That kept the EBITDA margin between ~23% and ~25% for five years. The two structural headwinds are the royalty and central-services fees paid to Unilever (raised from ~2.65% to 3.45% of turnover over 2023-25; ₹2,041 cr, 3.2% of turnover in FY26) and the mix shift to liquids and digital-first brands, which carry lower margins at first. In FY26 the margin was 23.6% on turnover, at the top of the then-band of 22.5-23.5%; Q1FY27 was 23.0% with ~10% input inflation against ~5% price. At the 4-Sep-2026 investor day the band moved to 22-24%.` },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: 23-24% for nine quarters; 22.8% in Q1FY27', unit: 'EBITDA margin on revenue (%), Screener basis; Q1-Q4FY25 incl. ice cream', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.revenue * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 20, max: 26, source: 'Screener.in quarterly results (consolidated)' },
      { type: 'column', title: 'Fees to Unilever: ₹2,041 cr in FY26, 3.2% of turnover', unit: '₹ crore, FY26 (consolidated, continuing)', x: ['Technology royalty', 'Trademark royalty', 'Central services'], series: [{ name: 'FY25', values: [800, 395, 825], fmt: 'num' }, { name: 'FY26', values: [F6.royaltyTechnology, F6.royaltyTrademark, F6.centralServices], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 35' },
    ] },
    { callout: `**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (≈0.2pp higher on the company's turnover basis):** FY27 starts with crude near $100, a weak rupee and palm and tea inflation, so H1 margins sit at the low end and recover in H2 as price increases land. Management says it can hold the band with Brent at $75-100 and will reinvest savings ("500bp of fuel for growth") rather than expand margins. Each 1pp of FY28E EBITDA margin is ~₹760 cr of EBITDA, ~₹2.4 of EPS (~5%).` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ~90-95% of profit paid out for years; FY26 added ₹3,489 cr of acquisitions and a capex step-up, so the cash pile shrank',
  blocks: [
    { p: `HUL needs little capital to grow: capex was ₹1,332 cr in FY26 (2.1% of revenue) against operating cash flow of ₹10,999 cr. For a decade it returned almost everything: dividends of 90-97% of EPS before one-offs in FY23-26 (₹41 a share for FY26: ₹19 interim plus ₹22 final; FY25 also had a ₹10 special). FY26 marked a change. HUL spent ₹2,665 cr on 90.5% of Minimalist (Apr-2025) and ₹824 cr on the remaining 49% of OZiva (Feb-2026), sold Pureit (FY25) and a 19.8% stake in Nutritionalab (₹307 cr), demerged ice cream to shareholders, and in Apr-2026 committed ₹2,000 cr of capex to liquids and premium formats; in Sep-2026 it lifted the capex run-rate to ~3% of turnover and said it would keep doing bolt-on deals. With dividends of ₹10,103 cr paid in FY26, company treasury fell from ₹${n(TR.mar25.gross)} cr to ₹${n(TR.mar26.gross)} cr.` },
    { pair: [
      { type: 'stacked', title: 'Dividend per share: ~₹40 a year, plus a ₹10 special in FY25', unit: '₹ per share, by year earned', x: DV.map(d => d.fy), series: [{ name: 'Regular', values: DV.map(d => d.regular), fmt: 'num' }, { name: 'Special', values: DV.map(d => d.special), fmt: 'num' }], minLabel: 5, source: 'AR FY26 note 38; Screener payout x EPS for FY22-24' },
      { type: 'column', title: 'Operating cash flow vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Three years'], rows: [
      ['Cash from operations', '{{A.cfo.9|num}}', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}', n(15469 + 11886 + 10999)],
      ['Capex', '{{A.capex.9|num}}', '{{A.capex.10|num}}', '{{A.capex.11|num}}', ''],
      ['Acquisitions (Minimalist, OZiva balance)', '–', '–', '3,489', '3,489'],
      ['Dividends paid', '–', '12,453', '10,103', 'FY25 incl. the ₹10 special'],
      { hl: true, cells: ['**Company treasury at year-end (gross)**', `**~${n(TR.mar24.gross)}**`, `**${n(TR.mar25.gross)}**`, `**${n(TR.mar26.gross)}**`, 'Cash, deposits, CP/CDs, liquid funds'] },
    ], source: 'Screener.in cash flow; AR FY25-26 notes 6, 13, 14, 38, 43' } },
    { callout: '**The capital question.** HUL\'s 61.9% parent takes ~62% of every dividend and ~3.2% of turnover in fees, so payout policy and fees matter more to minorities than at a typical company. A higher capex run-rate (3% of turnover) and bolt-on deals are sensible for growth, but the record so far is small, richly priced deals (Minimalist: ~₹2,945 cr implied for 100%, ~4.5x its FY26 revenue of ₹652 cr) that dilute margins. We assume an 88% payout and no further acquisitions; net cash rebuilds slowly to ~₹{{F.treasury.2|num}} cr by FY29E.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: debt-free with ₹${n(TR.mar26.net)} cr of net cash; ₹49,000 cr of brands and goodwill from the 2020 GSK deal; suppliers fund the inventory`,
  blocks: [
    { p: `At Mar-26 HUL had no borrowings; leases were ₹${n(TR.mar26.leases)} cr. Treasury was ₹${n(TR.mar26.gross)} cr (₹${n(TR.mar26.cashEq)} cr of cash and short instruments, ₹${n(TR.mar26.commercialPaper)} cr of commercial paper, ₹${n(TR.mar26.certificatesOfDeposit)} cr of certificates of deposit, ₹${n(TR.mar26.mutualFunds)} cr of liquid funds and ₹${n(TR.mar26.deposits)} cr of deposits), so net cash was ₹${n(TR.mar26.net)} cr, ~1.3% of market value, before the ₹5,169 cr final dividend paid in Jul-2026. The asset side is dominated by ₹49,246 cr of intangibles and goodwill, almost all from the all-share merger with GlaxoSmithKline Consumer Healthcare in Apr-2020 (Horlicks, Boost) plus Minimalist and OZiva; brands are not amortised, so they inflate equity (₹48,739 cr) and depress reported ROE (~31%) and ROCE. Working capital is negative: trade payables (₹${n(F6.tradePayables)} cr) exceed inventory and receivables; ₹${n(F6.supplierFinance)} cr of payables (₹154 cr a year earlier) sit under supplier-finance arrangements.` },
    { pair: [
      { type: 'column', title: `Net cash: ₹${n(TR.mar24.net)} cr (Mar-24) to ₹${n(TR.mar26.net)} cr after acquisitions and dividends`, unit: '₹ crore; company treasury less leases (Mar-24 approximate)', x: ['Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Net cash', values: [TR.mar24.net, TR.mar25.net, TR.mar26.net], fmt: 'num' }], labels: 'all', source: 'AR FY25-26 consolidated notes' },
      { type: 'line', title: 'Working capital: payables ~5-6 months, inventory ~2 months', unit: 'Days (Screener)', x: 'A.labels', from: 'FY17', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: '**Modelling note.** Screener\'s "other liabilities" carry ₹11,691 cr that is not working capital (deferred tax on the GSK brands, tax provisions, indirect-tax and legal provisions, minorities, the Minimalist buy-out liability, net of the GSK indemnity). We take it out of working capital (HINDUNILVR.patch.js), so the model\'s working capital is −5.3% of sales, close to the real trade cycle, rather than −24%; net cash is unchanged. The Minimalist buy-out (₹618 cr) and the ₹1,331 cr of provisions are debt-like (~₹8 a share); contingent tax claims not provided are ₹2,931 cr.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Unilever 61.9%, Indian institutions 16.9%, foreign funds 9.5% and falling',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds selling, Indian institutions buying', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Unilever group: 61.90%, unchanged', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts. FY21 onward include GSK Consumer Healthcare (merged Apr-2020). FY15-FY24 include ice cream as originally reported; FY25-FY26 are continuing operations (ice cream demerged on 1-Dec-2025). Screener\'s "other income" line includes exceptional items and, in FY26, the profit from discontinued operations (the ₹4,611 cr demerger gain); the notes give the company figures. Net profit is attributable to HUL\'s shareholders (HINDUNILVR.patch.js). Forecast years (FY27-29E) are GAM estimates.' },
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
  const B = fs.existsSync(path.join(__dirname, 'HINDUNILVR.research.js')) ? require('./HINDUNILVR.research') : null;
  const report = {
    symbol: 'HINDUNILVR', listing: 'NSE: HINDUNILVR · BSE: 500696', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, margins, capital, balance, ownershipBase, statements }) : [financials, margins, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
