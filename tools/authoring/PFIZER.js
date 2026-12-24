// Authoring source for the Pfizer Ltd initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A (this file):
// chapters built on reported financials (Screener, standalone: Pfizer Ltd has no subsidiaries; FY = April-March). Part B
// (PFIZER.research.js + part2-6, shared PFIZER.ctx.js) adds the research chapters, cover, rating and statement notes.
// Usage: node tools/authoring/PFIZER.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PFIZER', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/PFIZER.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('PFIZER: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Pfizer Ltd annual reports; Screener.in (standalone); GAM Research', est: 'Company, GAM Research estimates' };
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SA = SG.annual, SQ = SG.quarterly, TRR = C.treasury.rows, DV = C.dividends.rows, EX = C.exceptional.rows, RP = C.relatedParty;
const n = v => Math.round(v).toLocaleString('en-IN');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue +2.4% a year since FY21, EPS before one-offs +8.8%: margins did the work while the parent took brands away',
  blocks: [
    { p: 'Pfizer Ltd\'s revenue was ₹2,239 cr in FY21 and ₹2,520 cr in FY26, only 2.4% a year, against an Indian drug market growing 8-10%. The line is flat for a reason: in Aug-2022 Pfizer moved its off-patent "Upjohn" brands (Lyrica, Viagra, Celebrex, Amlogard, Daxid, Dilantin) to Mylan as part of the global Viatris deal, for ₹180 cr, and FY22 still carried Covid-era demand. Revenue fell 7% in FY23 and 10% in FY24, then grew 4% and 10%. Earnings did better: EPS before exceptional items rose from ₹108.8 to ₹165.9 (8.8% a year), because the EBITDA margin (operating profit before other income) climbed from 31.8% to 35.9% and ₹3,111 cr of cash earned interest. Reported EPS swings with one-offs: the Upjohn gain (FY23), the Thane land sale (FY25, ₹172.8 cr) and the cost of separating the field force after the Cipla deal (FY26, ₹49.2 cr).' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,611 cr (FY22) to ₹2,193 cr (FY24) after the Upjohn exit, ₹{{F.sales.2|num}} cr in FY29E', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY17', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 29% (FY24) to 36% (FY26) and 38% in Q1FY27', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY17', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 45, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went', unit: 'FY26, % of revenue', x: ['Materials and traded goods', 'Employees', 'Other expenses', 'EBITDA'], series: [{ name: 'Share', values: [35.1, 14.6, 14.4, 35.9], fmt: 'pct' }], labels: 'all', highlight: 'EBITDA', source: 'Screener.in; AR FY26 (traded goods ₹608 cr, 24% of revenue, mostly bought from Pfizer Service Company BVBA)' },
      { type: 'column', title: 'EPS: reported swings with one-offs; before them ₹109 to ₹166', unit: 'EPS (₹); before one-offs = before exceptional items (company)', x: SA.map(a => a.fy), series: [{ name: 'Reported', values: SA.map(a => a.eps), fmt: 'n1' }, { name: 'Before one-offs', values: SA.map(a => a.epsBeforeOneOffs), fmt: 'n1' }], labels: 'all', source: 'Annual reports FY22-FY26; Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', '−9.6% / +4.0% / +10.4%; FY26 sale of products +11.7%, services income from the group −7%'],
      ['Materials and traded goods', '793', '810', '884', 'Gross margin 63.9% → 64.9%'],
      ['EBITDA (before other income)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', 'Margin 29.0% → 35.9%'],
      ['Other income (before exceptional items)', '181', '172', '188', 'Interest on bank deposits ₹165 cr in FY26'],
      ['Exceptional items', '8', '173', '(49)', 'FY24 VAT write-back; FY25 Thane land; FY26 field-force separation and labour codes'],
      ['Depreciation / finance cost', '62 / 15', '61 / 8', '58 / 9', 'One owned plant (Goa); leases'],
      ['Tax rate', '26.1%', '24.5%', '26.0%', 'New regime'],
      { hl: true, cells: ['**Net profit**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', '−12% / +39% / −6%'] },
      ['EPS (₹): reported / before one-offs', '120.5 / 119.2', '167.8 / 136.5', '157.9 / 165.9', '4.57 cr shares since the Wyeth amalgamation (FY15)'],
    ], source: 'Screener.in; AR FY24 and FY26 statements of profit and loss and notes (EPS before exceptional items)' } },
    { callout: '**Our view:** most of the margin lift is done: employees fell from 1,721 to 1,244 in two years and the Cipla brands no longer need a field force. From here EPS growth has to come from revenue, and FY27-28 lose Minipress XL (~7% of sales on our estimate). We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} (8.5-9% a year without Minipress) and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E, about 7% a year, close to Nirmal Bang and below ICICI.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins & mix', kicker: 'Profitability', title: 'Margins: 29% (FY24) to 38% (Q1FY27) on fewer people; the gross margin is flat, so we hold 36.5-37%',
  blocks: [
    { p: 'Between FY24 and FY26 Pfizer added 6.9 points to its EBITDA margin. Very little came from the gross margin (materials and traded goods 36.1% → 35.1% of revenue): about half the products are imported finished goods bought from Pfizer group companies at prices set inside the group. Employee costs fell from 15.9% to 14.6% of revenue and to 12.6% in Q1FY27, as permanent staff fell from 1,721 (Mar-24) to 1,244 (Mar-26) and the field force for the brands handed to Cipla was let go (₹41.7 cr of separation costs, booked as exceptional). Other expenses fell from 16.8% to 14.4%. In Q1FY27 the margin reached 37.9% (+308bp) even though the gross margin fell 173bp to 63.2%.' },
    { pair: [
      { type: 'line', title: 'Costs as % of revenue: staff and other costs down, materials flat', unit: '% of revenue', x: SA.map(a => a.fy), series: [{ name: 'Materials and traded goods', values: SA.map(a => a.materialsPct), fmt: 'pct' }, { name: 'Employee cost', values: SA.map(a => a.employeePct), fmt: 'pct' }, { name: 'Other expenses', values: SA.map(a => a.otherExpPct), fmt: 'pct' }], labels: 'ends', min: 5, max: 45, source: 'Screener.in (standalone)' },
      { type: 'line', title: 'Quarterly margins: gross ~64%, EBITDA 37.9% in Q1FY27', unit: '% of revenue', x: SQ.map(q => q.q), series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMarginPct), fmt: 'pct' }, { name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 20, max: 70, source: 'Screener.in quarterly results' },
    ] },
    { callout: '**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} and not more:** the staff cut is a one-time step, the gross margin is drifting down (63.2% in Q1FY27) as Prevenar 20, Eliquis and the hospital antibiotics (imported) grow faster than locally made legacy brands, and Minipress XL, a 30-year-old brand with no promotion cost, leaves from Sep-2026. Pfizer gives no guidance. Brokers model 35.8-36.6%. Each 1pp of FY28E margin is ~₹28 cr of EBITDA, ~₹4.5 of EPS (2.4%).' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: little capex, big specials after asset sales, and ₹3,111 cr of cash that earns 5-6%',
  blocks: [
    { p: `Pfizer needs little capital: one plant (Goa), contract manufacturers and imports. Cash capex was ₹25 cr in FY26 (₹28 cr in FY25) against ₹968 cr of operating cash flow, which was flattered by a net income-tax refund of ₹15 cr (₹156 cr of tax was paid in FY25). The dividend was ₹35 a share for FY21, FY22 and FY24, with much larger payouts in three years: ₹330 for FY20 (₹1,510 cr, which took cash and bank balances from ₹2,220 cr to ₹1,115 cr), ₹70 for FY23 (the year of the Upjohn sale) and ₹165 for FY25 (₹35 final, a ₹100 special for Pfizer\'s 75th year in India and a ₹30 special from the Thane gain, paid 25-Jul-2025). FY26's ₹75 (₹343 cr, paid in Aug-2026) is the first higher regular dividend, 45% of EPS before one-offs. Cash and bank balances still rose from ₹1,115 cr (Mar-21, after the ₹330 payout) to ₹${n(TRR.at(-1).cashBank)} cr, 63% of total assets. Promoter companies received ₹${n(RP.fy26.dividendToPromoters)} cr of dividends in FY26.` },
    { pair: [
      { type: 'column', title: 'Dividend per share: ₹35 regular, with specials after asset sales', unit: '₹ per share, by year earned', x: DV.map(d => d.fy), series: [{ name: 'Dividend', values: DV.map(d => d.dps), fmt: 'num' }], labels: 'all', source: 'AR FY26 ten-year summary' },
      { type: 'column', title: 'Cash and bank balances: ₹1,115 cr (Mar-21) to ₹3,111 cr (Mar-26)', unit: '₹ crore at March', x: TRR.map(r => r.fy), series: [{ name: 'Cash and bank', values: TRR.map(r => r.cashBank), fmt: 'num' }], labels: 'all', source: 'AR FY26 ten-year summary' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26'], rows: [
      ['Cash from operations', '{{A.cfo.9|num}}', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}'],
      ['Capex', '{{A.capex.9|num}}', '{{A.capex.10|num}}', '{{A.capex.11|num}}'],
      ['Asset-sale proceeds (Thane)', '–', '152', '–'],
      ['Dividends paid (previous year\'s dividend)', '{{A.dividendsPaid.9|num}}', '{{A.dividendsPaid.10|num}}', '{{A.dividendsPaid.11|num}}'],
      ['Interest on bank deposits (other income)', '–', '156', '165'],
      { hl: true, cells: ['**Cash and bank balances at year-end**', `**${n(TRR[4].cashBank)}**`, `**${n(TRR[5].cashBank)}**`, `**${n(TRR[6].cashBank)}**`] },
    ], source: 'Screener.in cash flow; AR FY26 cash flow statement, notes 11 and 23' } },
    { callout: `**The capital question.** ₹${n(TRR.at(-1).cashBank)} cr of cash is ~17% of Pfizer's market value at the 30-Sep close and earns ~5.6% before tax, far below the ~25% pre-tax return the operating business makes on its capital. It keeps growing because the payout was 29-45% outside special years. We assume a 45% payout and no specials, so net cash reaches ~₹{{F.treasury.2|num}} cr by FY29E. The cash protects minorities in one way (it cannot be spent on a bad acquisition without a vote) and costs them in another: the return on equity is ~18% instead of the ~40% the business would earn without it.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: no debt, ₹3,111 cr of cash and deposits, ₹527 cr of Wyeth goodwill and old price-control disputes',
  blocks: [
    { p: 'At Mar-26 Pfizer had ₹2.5 cr of borrowings and ₹67.7 cr of lease liabilities. It held ₹102.7 cr of cash and short deposits and ₹3,008.1 cr of bank balances, almost all 3-12-month deposits; ₹22.4 cr of that is earmarked (unclaimed dividends, a VAT guarantee, CSR). Net cash was therefore ₹3,018 cr (~₹660 a share), before the ₹343 cr dividend paid in Aug-2026. The largest non-cash asset is ₹527 cr of goodwill from the FY15 amalgamation of Wyeth Ltd, tested for impairment every year. Working capital is about 17% of sales: inventory of ~195 days of cost (imports need buffers), receivables of 26 days and payables of 89 days. Against the cash sit old price-control (DPCO 1979-2013) and indirect-tax demands on Pfizer and the companies it absorbed (Parke-Davis, Pharmacia, Wyeth), partly provided and under litigation.' },
    { pair: [
      { type: 'line', title: 'Working capital: inventory heavy, suppliers pay less of it than before', unit: 'Days (Screener)', x: 'A.labels', from: 'FY17', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Net worth: ₹4,203 cr, of which cash is ~74%', unit: '₹ crore at March', x: 'A.labels', from: 'FY19', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases (Screener)', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      { hl: true, cells: ['**Cash and bank balances**', `**${n(TRR[3].cashBank)}**`, `**${n(TRR[4].cashBank)}**`, `**${n(TRR[5].cashBank)}**`, `**${n(TRR[6].cashBank)}**`] },
      ['Inventories', '418', '434', '476', '473'],
      ['Trade receivables', '152', '188', '193', '182'],
      ['Trade payables', '217', '166', '152', '216'],
      ['Goodwill (Wyeth merger)', '527', '527', '527', '527'],
    ], source: 'Screener.in balance-sheet schedules; AR FY26 balance sheet and note 11' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Pfizer Inc owns 63.92%, Indian institutions 17.8%, foreign funds 1.7%',
  blocks: [
    { pair: [
      { type: 'line', title: 'DIIs up to 17.8%, FIIs down to 1.7%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 63.92%, unchanged', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Standalone accounts (Pfizer Ltd has no subsidiaries). Screener\'s "other income" line includes exceptional items; the notes below give the company figures. FY15 is the first year that includes Wyeth Ltd after its amalgamation (with ₹250 cr of depreciation and amortisation); profit for FY15 excludes a ₹31 cr impact of the scheme (AR FY24 ten-year summary). Forecast years (FY27-29E) are GAM estimates; see Forecasts for the drivers.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 9 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 40 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items, Screener)', flag: { type: 'pct', th: 50 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 9 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
    ] } },
  ],
};

const statementNotes = {};
module.exports = { financials, margins, capital, balance, ownershipBase, statements, statementNotes, RD, EX };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'PFIZER.research.js')) ? require('./PFIZER.research') : null;
  const report = {
    symbol: 'PFIZER', listing: 'NSE: PFIZER · BSE: 500680', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Healthcare',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, margins, capital, balance, ownershipBase, statements }) : [financials, margins, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
