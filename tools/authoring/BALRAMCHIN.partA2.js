// Balrampur report, Part A2: capital allocation, balance sheet and net debt, ownership base, annotated statements, writer.
const fs = require('fs');
const path = require('path');
const { financials, margins, RD, C, n, n1 } = require('./BALRAMCHIN');
const F6 = C.fy26, DB = C.debt, DV = C.dividends.rows, WC = C.workingCapital, PLA = C.pla;
const ROCE = { fy: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], roce: [20.72, 12.55, 17.22, 11.83, 11.15], ronw: [19.73, 9.97, 14.32, 10.18, 9.43] }; // AR FY26 p.18 (standalone, company definitions)
const CF = [['FY23', 453, 856, 50.84, 81.85], ['FY24', 178, 269, 60.52, 0], ['FY25', 425, 892, 60.57, 0], ['FY26', 599, 949, 70.68, 0]]; // CFO, capex, dividends, buybacks (Screener; AR FY26 value-added statement)
const model = () => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'BALRAMCHIN.json'), 'utf8')).forecast.F; } catch (e) { return null; } };
const NDF = () => (model() ? model().treasury.map(t => -t) : [NaN, NaN, NaN]);

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: a decade of buybacks and dividends, then the biggest bet in the company\'s history: ₹3,080 cr on PLA, three-quarters of its net worth',
  blocks: [
    { p: `For ten years Balrampur paid out more than most sugar companies: six buybacks worth ₹1,009 cr (including ₹111 cr of buyback tax), which cut the share count from ~24.5 cr to 20.17 cr by FY23, and ₹655 cr of dividends. Capex went into distilleries, which earned well while ethanol prices rose (company ROCE 21% in FY22). Since FY24 the money has gone into one project: an 80,000-tonne polylactic acid (PLA) plant at Kumbhi, announced in Feb-2024, budgeted at ₹2,850 cr until April 2026 and **₹3,080 cr since**, against net worth of ₹${n(4138)} cr at Mar-26. It is funded by ₹1,650 cr of term loans (₹${n(DB.plaLoanPath.at(-1)[1])} cr drawn by Jun-26, repayable from Q3FY29), the ₹450 cr preferential issue of June 2026 (₹193 cr from the promoters, pro rata) and internal cash. Spend reached ₹${n(PLA.spent.at(-1)[1])} cr by July 2026. Buybacks have stopped; the dividend went up to ₹3.50 a share for FY26 (₹${n(F6.dividendCr)} cr, 19% of profit). Free cash flow has been negative for four years (₹−1,311 cr cumulative FY23-26 on Screener's operating cash flow less capex), so net debt rose from ₹988 cr (Mar-21) to ₹${n(DB.mar26.netDebtScreener)} cr (Mar-26) before the equity issue. Returns fell with ethanol margins: company ROCE ${ROCE.roce.map(x => n1(x)).join(' → ')}% over FY22-26 and return on net worth ${ROCE.ronw.map(x => n1(x)).join(' → ')}%, below a cost of equity of ~12.5%.` },
    { pair: [
      { type: 'column', title: 'Returns: ROCE from 21% (FY22) to 11% (FY26) as distillery margins compressed and PLA capital earned nothing', unit: 'Company definitions, standalone (%): ROCE = EBIT ÷ average capital employed; RONW = PAT ÷ average net worth', x: ROCE.fy, series: [{ name: 'ROCE', values: ROCE.roce, fmt: 'pct' }, { name: 'Return on net worth', values: ROCE.ronw, fmt: 'pct' }], labels: 'all', source: 'AR FY26 p.18 (key financial numbers)' },
      { type: 'column', title: 'Operating cash flow vs capex: capex above cash flow in three of the last four years', unit: '₹ crore (Screener; operating cash flow after working capital)', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in cash-flow statements' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...CF.map(r => r[0]), 'Comment'], wide: [5], rows: [
      ['Cash from operations', ...CF.map(r => n(r[1])), 'Swings with sugar inventory at March'],
      ['Capex', ...CF.map(r => n(r[2])), 'FY25-26 mostly PLA (₹125 cr and ₹1,647 cr of PLA additions)'],
      { hl: true, cells: ['**Free cash flow**', ...CF.map(r => `**${n(r[1] - r[2])}**`), `Four-year total ₹${n(CF.reduce((t, r) => t + r[1] - r[2], 0))} cr`] },
      ['Dividends', ...CF.map(r => n(r[3])), `₹${DV.map(r => r[1]).join(' / ')} a share (FY22-26)`],
      ['Buybacks', ...CF.map(r => (r[4] ? n(r[4]) : '–')), 'None since FY23'],
      { hl: true, cells: ['**Funded by borrowing / equity**', ...CF.map(r => `**${n(r[2] - r[1] + r[3] + r[4])}**`), '₹450 cr of new equity in June 2026'] },
    ], source: 'Screener.in cash-flow statements; AR FY26 value-added statement and segment note' } },
    { callout: `**The capital question.** The sugar and distillery assets need ~₹150 cr a year to stand still and earn roughly their cost of capital through the cycle. PLA is different in kind: a first plant in India, a new product, customers still being won, and a capital subsidy that depends on running at 40% in year one and 75% after. If PLA earns the 35% EBITDA margin management talks about at full capacity (~₹700 cr on ~₹2,000 cr of revenue), the ₹3,080 cr earns ~17% after depreciation and before tax; at our FY29E numbers (₹${model() ? n(model().seg.pla.adjEbitda[2]) : '–'} cr) it earns ~9%. We model capex of ₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr and net debt peaking at ~₹${n(NDF()[0])} cr in Mar-27 before falling to ~₹${n(NDF()[2])} cr by Mar-29; no buybacks until PLA is proven.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: net debt of ₹${n(DB.mar26.netDebtScreener)} cr at the March peak, two-thirds of it working-capital loans against sugar stock; AA+ rated, comfortable, but PLA has used the headroom`,
  blocks: [
    { p: `Sugar is made in five months and sold over twelve, so Balrampur borrows against its stock every season: at Mar-26 it held ${WC.sugarStock[2][1]} lakh quintals of sugar valued at ₹${WC.sugarStock[2][2]}/kg (~₹${n(WC.sugarStock[2][1] * WC.sugarStock[2][2])} cr) inside ₹${n(WC.inventoryMar26)} cr of inventory, financed by ₹${n(DB.mar26.workingCapitalLoans)} cr of working-capital loans. By June the stock was down to ${WC.sugarStock[3][1]} lakh quintals and the loans fall with it; March is always the peak. On top sit term loans of ₹${n(DB.mar26.termLoans)} cr: ₹${n(DB.mar26.plaTermLoans)} cr for PLA (₹1,086 cr by Jun-26; eligible for a 5% interest subvention for seven years under the UP policy) and ₹${n(DB.mar26.existingTermLoans)} cr of older loans (₹89 cr repayable in FY27). Against gross debt of ₹${n(DB.mar26.total)} cr stand ₹4 cr of cash and ₹${n(DB.mar26.investments)} cr of investments, almost all the Auxilo Finserve stake at equity-accounted book (₹${n(DB.mar26.auxiloBook)} cr; ₹${n(C.auxilo.lastRoundValueCr)} cr at the price of its last funding round). Net debt on that basis was ₹${n(DB.mar26.netDebtScreener)} cr at Mar-26 (₹${n(DB.mar25.netDebtScreener)} cr at Mar-25; ₹988 cr at Mar-21), 3.6x FY26 EBITDA and 0.65x equity at the seasonal peak, or ~₹2,250 cr after the June equity. Other items: capital commitments of ₹${n(F6.capitalCommitments)} cr (mostly PLA), capital creditors of ₹${n(WC.capitalCreditorsMar26)} cr, contingent liabilities of ₹${n(F6.contingentLiabilities)} cr, no pledged promoter shares; CRISIL and India Ratings rate the company AA+ (stable).` },
    { pair: [
      { type: 'column', title: `Net debt at March: ₹988 cr (Mar-21) to ₹${n(DB.mar26.netDebtScreener)} cr (Mar-26); peaks at ~₹${n(NDF()[0])} cr in FY27E, then falls`, unit: '₹ crore: borrowings − cash − investments (Auxilo at book); FY27-29E = GAM, after the ₹450 cr issue', x: [...DB.rows.map(r => r.at), 'Mar-27E', 'Mar-28E', 'Mar-29E'], series: [{ name: 'Net debt', values: [...DB.rows.map(r => r.netDebt), ...NDF().map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheets; AR FY26; GAM Research' },
      { type: 'line', title: 'Working capital: ~250 days of inventory at the March peak', unit: 'Days (Screener; inventory days on cost of sales at March)', x: 'A.labels', from: 'FY19', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: '**Modelling notes.** (1) The June-2026 issue cash (₹450 cr) is added to opening treasury (otherTreasury) because the engine has no share-issue line; the share count is restated in the patch. (2) The engine keeps working capital at a fixed share of revenue (32.5% after that adjustment): sugar stock rises with production and prices, PLA needs less per rupee of sales. (3) Finance cost is computed on the modelled debt path: ₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr, with PLA interest capitalised until commissioning and net of the 5% subvention after it. (4) The PLA capital subsidy (50% of eligible investment over seven years) is not in our numbers; under the company\'s policy a grant received reduces the asset\'s book value.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Saraogi family 42.9% and steady; Indian institutions up from 21% to 29% in three years, foreign funds down from 14% to 9%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter holding: 42.9% for three years, kept by subscribing pro rata to the 2026 issue', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 50, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Who bought: domestic funds from 22% to 29%; foreign funds out', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated (the only consolidated entity is the Auxilo Finserve associate, so these are the standalone accounts plus the associate share in other income). FY26 EPS is shown pro forma on the 21.13 cr shares in issue after the June-2026 allotment (reported ₹18.74); Screener\'s tax-rate and payout rows were shifted one year and are corrected (BALRAMCHIN.patch.js). Screener\'s "other income" includes exceptional items (the Auxilo gains of FY24-25). Forecast years (FY27-29E) are GAM estimates.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 30 } },
      { key: 'otherIncome', name: 'Other income (incl. associate and exceptional items)', flag: { type: 'pct', th: 60 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 30 } },
    ] } },
  ],
};

function write() {
  const B = fs.existsSync(path.join(__dirname, 'BALRAMCHIN.research.js')) ? require('./BALRAMCHIN.research') : null;
  const p = { financials, margins, capital, balance, ownershipBase, statements };
  const report = {
    symbol: 'BALRAMCHIN', listing: 'NSE: BALRAMCHIN · BSE: 500038', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(p) : Object.values(p),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
module.exports = { capital, balance, ownershipBase, statements, write };
