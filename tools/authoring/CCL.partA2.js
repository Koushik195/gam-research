// CCL Products report, Part A2: capital allocation (the FY22-26 capacity cycle), balance sheet (deleveraging, working capital),
// ownership base, annotated statements, and the writer.
const fs = require('fs');
const path = require('path');
const { financials, margins, RD, C, n } = require('./CCL');
const ND = C.netDebt.rows, ND26 = ND.find(r => r.at === 'Mar-26'), ND25 = ND.find(r => r.at === 'Mar-25'), NDJ = ND.find(r => r.at === 'Jun-26'), BS = C.bs.mar26, WC = C.workingCapital, CX = C.capex;
const CF = [['FY24', 55, 513, 67, 78], ['FY25', 290, 418, 27, 113], ['FY26', 858, 70, 103, 129]]; // CFO, capex, dividends, interest paid (Screener cash flow)
const left = r => r[1] - r[2] - r[3] - r[4];
const capex5 = CX.FY22 + CX.FY23 + CX.FY24 + CX.FY25 + CX.FY26;

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: ₹${n(capex5)} cr of capex in five years doubled capacity to 77,000 t; the cycle is over, returns are back to ~16% (Screener) and the cash is going to repay debt`,
  blocks: [
    { p: `CCL's capital story is one big cycle. Between FY22 and FY26 it spent ₹${n(capex5)} cr (₹${CX.FY22} / ${CX.FY23} / ${CX.FY24} / ${CX.FY25} / ${CX.FY26} cr) to take capacity from ~38,500 t to 77,000 t: new spray-dried and freeze-dried lines in India, freeze-dried capacity bought at Kuvvakolli in 2021, and the expansion of Ngon Coffee in Vietnam from 10,000 t to 36,000 t, which started in FY26. That is roughly ₹4 lakh of capex per tonne of annual capacity. At the same time coffee prices doubled, so inventory and receivables ballooned and debt peaked near ₹1,950 cr in Dec-2024. Return on capital employed on Screener's measure fell from 16-17% to 12% in FY24 and recovered to 16% in FY26; on the company's own measure it was 22.2% in FY26 (18.2% in FY25), and return on equity was 18%. Acquisitions have been tiny: Percol and five other UK brands from Löfbergs for ~£0.55 mn in Jun-2023. The dividend has been steady at ~20% of profit (₹5.75 a share for FY26). Management now guides ₹25-50 cr of capex in FY27, no capacity addition for two years, debt repayment first, and an eye open for a small branded acquisition that can use its distribution.` },
    { pair: [
      { type: 'column', title: 'Return on capital (Screener): 16-17% before the expansion, 12% in FY24, back to 16% in FY26', unit: 'ROCE (%), Screener definition', x: 'A.labels', from: 'FY19', series: [{ name: 'ROCE', ref: 'A.roce', fmt: 'pct0' }], labels: 'all', source: 'Screener.in ratios' },
      { type: 'column', title: 'Operating cash flow vs capex: four years of build, then a ₹858 cr cash year', unit: '₹ crore; operating cash flow as reported', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in cash-flow statements' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...CF.map(r => r[0]), 'Comment'], wide: [4], rows: [
      ['Cash from operations', ...CF.map(r => n(r[1])), 'FY24 crushed by a stock build at record coffee prices; FY26 released working capital'],
      ['Capex', ...CF.map(r => n(r[2])), 'Vietnam 36,000 t, Indian spray and freeze-dried lines'],
      ['Dividends', ...CF.map(r => n(r[3])), '₹5 (FY25) and ₹5.75 (FY26) a share declared'],
      ['Interest paid', ...CF.map(r => n(r[4])), 'Rose with debt; FY25 also capitalised ~₹25-30 cr'],
      { hl: true, cells: ['**Left over**', ...CF.map(r => `**${n(left(r))}**`), `Three-year total ₹${n(CF.reduce((t, r) => t + left(r), 0))} cr; FY24-25 were funded by borrowing, FY26 repaid ₹522 cr`] },
    ], source: 'Screener.in cash-flow statements; AR FY26' } },
    { callout: '**The capital question.** The expansion is done and paid for in capacity terms; the open question is the next one. At ~15% volume growth, utilisation reaches 85-90% around FY29 and management says it will add capacity (brownfield, 9-12 months) or buy it rather than let it cap growth. We pencil in ₹40 / 60 / 300 cr of capex for FY27-29E. Working capital is the other use of cash: at ~32% of revenue, every ₹100 of extra revenue ties up ~₹32, and a coffee-price spike can undo a year of free cash flow, as FY24 showed.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: net debt cut from ₹${n(ND25.net)} cr to ₹${n(ND26.net)} cr in FY26 and ₹${n(NDJ.net)} cr by Jun-26; it funds ~₹1,860 cr of coffee stock and receivables, and it moves with coffee prices`,
  blocks: [
    { p: `At Mar-26 CCL had ₹${n(ND26.gross)} cr of borrowings, ₹${n(BS.termLoans)} cr of term loans (HDFC Bank, HSBC, Citi in Vietnam) and ₹${n(BS.workingCapitalLoans)} cr of working-capital loans, against ₹${n(BS.cash)} cr of cash: net debt of ₹${n(ND26.net)} cr, 1.45x company EBITDA and 0.55x equity of ₹${n(BS.equity)} cr, down from ₹${n(ND25.net)} cr, 3.05x and 0.92x a year earlier. By Jun-26 it was ₹${n(NDJ.net)} cr (gross ₹${n(NDJ.gross)} cr: term loans ₹${NDJ.termLoan} cr, working capital ₹${NDJ.workingCapital} cr). The fall came from working capital, not from profit alone: the cash cycle shortened from ${WC.ccdFy25} to ${WC.ccdFy26} days as softer coffee prices let CCL hold less (inventory ${WC.inventoryDaysFy26} days of revenue on Screener's measure, 2.5-3 months of green coffee on management's) and as receivables and payables were managed harder. Inventory of ₹${n(BS.inventories)} cr and receivables of ₹${n(BS.receivables)} cr stand behind the debt; ICRA assigned AA (Stable) / A1+ on 30-Jul-2026. Term loans are being repaid at ~₹200 cr a year (₹191 cr due in FY27 per ICRA). The CFO is candid that FY26's ₹858 cr of operating cash flow was a one-off release of working capital and that, without negative working capital, cash flow cannot run ahead of profit.` },
    { pair: [
      { type: 'column', title: 'Net debt incl. leases: ₹837 cr (FY23) to ₹1,717 cr (FY25), then ₹1,103 cr (FY26)', unit: '₹ crore: borrowings incl. leases − cash and investments (Screener)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheets' },
      { type: 'line', title: 'Cash cycle: 319 days at the FY22 peak, 166 days in FY26', unit: 'Days (Screener)', x: 'A.labels', from: 'FY20', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Cash cycle', ref: 'A.ccc', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: '**Modelling note.** The engine nets cash (₹220 cr incl. investments, held flat) against borrowings incl. ₹34 cr of leases, so its opening net debt is ₹1,103 cr against the company\'s ₹1,073 cr. Finance cost is built on the model\'s own debt path at 8% (FY26: 7.8% on average borrowings): ₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr. Net debt falls to ₹{{F.treasury.0|num}} cr (shown negative) by FY27E, close to the CFO\'s ~₹800 cr, if coffee prices stay where they were in mid-2026.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Challa family 46% (unpledged), mutual funds 18.7%, foreign funds 12.1%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter holding: ~46% throughout', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 60, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Foreign funds up from 7.8% to 12.1% in 2.5 years; Indian institutions ~21%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. Net profit is attributable to owners (no minorities; Screener\'s Net Profit equals its "Profit for EPS"). EBITDA is before other income and after foreign-exchange gains, which CCL books inside other expenses. Forecast years (FY27-29E) are GAM estimates.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 30 } },
      { key: 'interest', name: 'Finance cost', flag: { type: 'pct', th: 30 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
    ] } },
  ],
};

function write() {
  const B = fs.existsSync(path.join(__dirname, 'CCL.research.js')) ? require('./CCL.research') : null;
  const p = { financials, margins, capital, balance, ownershipBase, statements };
  const report = {
    symbol: 'CCL', listing: 'NSE: CCL · BSE: 519600', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(p) : Object.values(p),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
module.exports = { capital, balance, ownershipBase, statements, write };
