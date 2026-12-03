// AWL report, Part A2: capital allocation, balance sheet (net debt including trade credits), ownership base, annotated
// statements, and the writer.
const fs = require('fs');
const path = require('path');
const { financials, margins, RD, C, n } = require('./AWL');
const NDR = C.netDebt.rows, ND26 = NDR.at(-1), ND25 = NDR.at(-2), F6 = C.fy26, WC = C.workingCapital, FC = C.financeCostNote.fy26, ACQ = C.acquisitions;
const ROCE = { fy: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], eo: [14, 13, 13, 23, 20], food: [-2, 4, 5, 1, 7], ie: [25, 20, 6, 17, 16], total: [12, 10, 7, 15, 13] }; // Q4FY26 presentation, standalone
const CF = [['FY24', 289, -2315, 932, 0, 692, 0], ['FY25', 2150, 1645, 995, 16, 618, 122], ['FY26', 3928, 1009, 833, 415, 550, 35]]; // CFO, change in trade credits, capex, acquisitions, interest paid, trust share purchases

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ₹4,000 cr of capex in five years, most of the new money into food; returns of 10-13% on capital and a first dividend of ₹1 a share',
  blocks: [
    { p: `Since the ₹3,600 cr IPO (Feb-2022) AWL has spent about ₹4,000 cr on plants (₹536 cr in FY22 rising to ₹995 cr in FY25 and ₹${n(F6.capex)} cr in FY26), bought the Kohinoor rice brand (2022), 67% of Omkar Chemicals (Aug-2024) and 80% of GD Foods, the owner of Tops sauces and pickles (Apr-2025, ₹${ACQ.gdFoods.cash} cr in cash plus ₹${ACQ.gdFoods.contingent} cr contingent; ₹${ACQ.gdFoods.goodwill} cr of goodwill and a ₹${ACQ.gdFoods.brand} cr brand for a business with ₹${n(ACQ.gdFoods.revenueFy26)} cr of revenue and ₹${ACQ.gdFoods.pbtFy26} cr of pre-tax profit in FY26). Food has taken the largest share of new capital: its standalone fixed assets went from ₹482 cr (FY22) to ₹1,690 cr (FY26) and its capital employed to ₹2,841 cr, on which it earned a 7% return in FY26, the best in five years. Edible oils earn 13-23% and industry essentials 6-25%. The company as a whole earned 12%, 10%, 7%, 15% and 13% over FY22-26 on its own measure (which counts trade credits as capital), against a cost of capital we put at ~11.6%. Management targets above 20% by 2030. Shareholders received nothing until the ₹1 a share declared for FY26 (₹130 cr, 12% of profit); an employee trust has bought ₹157 cr of shares in the market for the 2024 option scheme.` },
    { pair: [
      { type: 'column', title: 'Return on capital by segment: food is the drag, 7% at best', unit: 'Standalone ROCE (%), company definition (capital employed includes trade credits)', x: ROCE.fy, series: [{ name: 'Edible oils', values: ROCE.eo, fmt: 'pct' }, { name: 'Food & FMCG', values: ROCE.food, fmt: 'pct' }, { name: 'Industry essentials', values: ROCE.ie, fmt: 'pct' }, { name: 'Company', values: ROCE.total, fmt: 'pct' }], labels: 'none', source: 'Q4FY26 presentation (segment ROCE and capital employed, standalone)' },
      { type: 'column', title: 'Operating cash flow vs capex: FY25-26 cash flow was helped by more bank trade credit', unit: '₹ crore; operating cash flow as reported (includes the change in trade credits)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in cash-flow statements' },
    ] },
    { exhibit: { type: 'table', title: 'What the reported operating cash flow contains (₹ crore)', head: ['', ...CF.map(r => r[0]), 'Comment'], wide: [4], rows: [
      ['Cash from operations, as reported', ...CF.map(r => n(r[1])), 'The company classifies bank trade credits as operating'],
      ['of which: increase / (decrease) in trade credits from banks', ...CF.map(r => (r[2] < 0 ? `(${n(-r[2])})` : n(r[2]))), 'Banks pay the supplier; AWL repays the bank in 60-120 days'],
      { hl: true, cells: ['**Cash from operations before trade credits**', ...CF.map(r => `**${n(r[1] - r[2])}**`), 'Our measure: trade credits are debt'] },
      ['Capex', ...CF.map(r => n(r[3])), 'Guidance ~₹700 cr a year'],
      ['Acquisitions', ...CF.map(r => (r[4] ? n(r[4]) : '–')), 'Omkar (FY25), GD Foods (FY26)'],
      ['Interest and finance charges paid', ...CF.map(r => n(r[5])), 'Shown under financing; mostly on trade credits'],
      ['Shares bought by the employee trust', ...CF.map(r => (r[6] ? n(r[6]) : '–')), 'ESOP 2024'],
      { hl: true, cells: ['**Left after capex, acquisitions, interest and trust purchases**', ...CF.map(r => `**${n(r[1] - r[2] - r[3] - r[4] - r[5] - r[6])}**`), 'Three-year total ₹' + n(CF.reduce((t, r) => t + r[1] - r[2] - r[3] - r[4] - r[5] - r[6], 0)) + ' cr'] },
    ], source: 'AR FY24 and AR FY26 consolidated cash-flow statements; Screener.in (FY24 capex and interest paid)' } },
    { callout: `**The capital question.** The edible-oil franchise needs little new capital (refineries run at 60-65%) and earns its cost of capital in most years. The growth plan, though, is in food: more own plants (half of food output is still made by tollers), brands bought or licensed (Kohinoor, Tops, Madhur) and ~₹700 cr of capex a year. Food capital employed has tripled since FY22 and has yet to earn more than 7%. Until it does, growth adds revenue faster than value. We model capex of ₹700 cr a year, a payout of ~15% and net debt (including trade credits) of ~₹${n(ND29())} cr by FY29E, down from ₹${n(ND26.netDebt)} cr.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: "borrowings" are only ₹${n(ND26.borrowings)} cr, but ₹${n(ND26.tradeCredits)} cr of bank trade credit funds the oil; counted properly, net debt is ~₹${n(ND26.netDebt)} cr`,
  blocks: [
    { p: `AWL's balance sheet looks debt-light: borrowings of ₹${n(ND26.borrowings)} cr at Mar-26 against ₹${n(ND26.cashAndBank)} cr of cash and bank balances, ₹${n(ND26.deposits)} cr of earmarked and margin-money deposits and ₹${n(ND26.liquidFunds)} cr in liquid funds; the company's capital-management note shows no net debt. The real funding is one line lower: **₹${n(ND26.tradeCredits)} cr of "trade credits from banks and others"** (₹${n(ND25.tradeCredits)} cr a year earlier). These are letters of credit under which a bank pays the oil supplier at sight and AWL repays the bank 90-120 days later with a discounting charge of ~4%, plus invoices financed on the TReDS platform (₹391 cr). They carry interest (₹${n(FC.wcLoansTradeCredits)} cr on trade credits and working-capital loans in FY26, plus ₹${n(FC.fxOnBorrowings)} cr of exchange differences on them), they are secured on stocks and margin deposits, and the company itself includes them when it reports net debt to EBITDA of 2.0x. We treat them as debt. On that basis net debt was ₹${n(ND26.netDebt)} cr at Mar-26 (₹${n(ND25.netDebt)} cr at Mar-25), after counting leases (₹${n(ND26.leases)} cr) and netting the joint ventures at book (₹${n(ND26.jvInvestments)} cr): ~1.7x operational EBITDA and 0.38x equity of ₹10,444 cr. Against it stand ₹${n(WC.inventoriesMar26)} cr of inventory (45 days of sales) and ₹${n(WC.receivablesMar26)} cr of receivables (13 days), so the debt is self-liquidating; the risk is not solvency but the interest bill and what happens to stock values when prices fall. Other items worth knowing: ₹${n(WC.protestDeposits)} cr of duties paid under protest (₹${n(WC.protestProvision)} cr of it a disputed social welfare surcharge, fully provided), ₹${n(WC.capitalAdvances)} cr of capital advances (₹197 cr to Adani Estate Management for property), and ₹690 cr of goodwill and brands after GD Foods. Undrawn working-capital lines were ₹${n(F6.undrawnWcLimits)} cr.` },
    { pair: [
      { type: 'column', title: `Net debt including trade credits: ₹${n(NDR[0].netDebt)} cr (Mar-23) to ₹${n(ND26.netDebt)} cr (Mar-26)`, unit: '₹ crore: borrowings + leases + trade credits − cash, deposits, liquid funds and joint ventures at book', x: NDR.map(r => r.at), series: [{ name: 'Trade credits from banks', values: NDR.map(r => Math.round(r.tradeCredits)), fmt: 'num' }, { name: 'Net debt (our basis)', values: NDR.map(r => Math.round(r.netDebt)), fmt: 'num' }], labels: 'all', source: 'AR FY24 and AR FY26 consolidated balance sheets and notes 4, 6, 9, 11-13, 18, 21, 22, 41' },
      { type: 'line', title: 'Working capital: ~45-60 days of stock, funded by payables that include the bank trade credits', unit: 'Days (Screener; payable days include trade credits)', x: 'A.labels', from: 'FY20', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: `**Modelling note.** Screener counts the trade credits inside trade payables, so the engine would see a company with net cash. We add them back as debt, net of earmarked and margin-money deposits, through one input (otherTreasury −₹${n(-C_OT())} cr) rather than a balance-sheet patch, so that the Excel model shows the same thing. Working capital is then ~9% of sales and has to be funded as revenue grows; finance cost is forecast explicitly (₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr). Watch the first quarter: standalone working capital was ₹${n(WC.standaloneNwc['LTM Jun-26'])} cr at Jun-26 against ₹${n(WC.standaloneNwc.FY26)} cr at Mar-26 (stock-building at higher prices), and return on capital for the twelve months to June fell to 10%.` },
  ],
};
function ND29() { try { return -JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'AWL.json'), 'utf8')).forecast.F.treasury[2]; } catch (e) { return NaN; } }
function C_OT() { return JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).otherTreasury.base; }

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Wilmar 56.94% after Adani\'s exit; foreign funds 21%, Indian funds 8%, 9.3 lakh small holders',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter holding: 87.9% (Dec-24) to 56.9% (Dec-25) as Adani sold out', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 90, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Who bought: foreign funds from 1% to 21%, Indian institutions to 8%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated from FY19; FY14, FY17 and FY18 are the standalone figures Screener carries (no columns for FY15-16). EBITDA is the company\'s operational EBITDA: for FY23 and FY26 (and the FY26 quarters and Q1FY27) we moved the commodity-hedge result from other income into operating profit, as the company does (AWL.patch.js); profit is unchanged. Screener\'s "other income" line includes exceptional items; net profit includes ₹2.8 cr of minorities in FY26. Forecast years (FY27-29E) are GAM estimates.' },
    { statement: { title: 'Profit & loss, FY14–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'Operational EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 80 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 40 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items; joint ventures in forecasts)', flag: { type: 'pct', th: 60 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true }, { key: 'ebitda', name: 'Operational EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
    ] } },
  ],
};

function write() {
  const B = fs.existsSync(path.join(__dirname, 'AWL.research.js')) ? require('./AWL.research') : null;
  const p = { financials, margins, capital, balance, ownershipBase, statements };
  const report = {
    symbol: 'AWL', listing: 'NSE: AWL · BSE: 543458', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(p) : Object.values(p),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
module.exports = { capital, balance, ownershipBase, statements, write };
