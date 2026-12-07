// Authoring source for The India Cements initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; INDIACEM.patch.js unrounds the FY26 loss
// so that profit ÷ EPS gives the 30.99 cr shares in issue). Part B (INDIACEM.research.js + part2-6, shared INDIACEM.ctx.js)
// adds the research chapters. INDIACEM.val.js first syncs the volume build into the segment drivers and writes the derived
// EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/INDIACEM.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'INDIACEM', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'INDIACEM.json'), 'utf8')).annual;
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26') };
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;
const BAL = CO.balanceSheet;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Three loss-making years under the old owners; EBITDA back to ₹395 cr in FY26 and ₹156 cr in Q1FY27 alone',
  blocks: [
    { p: `India Cements' revenue has gone sideways for a decade: ₹${n0(MOD.sales[ix('FY21')])} cr in FY21, ₹${n0(MOD.sales[ix('FY23')])} cr in FY23 and ₹${n0(MOD.sales[ix('FY26')])} cr in FY26. EBITDA (Screener basis, before other income) collapsed from ₹${n0(MOD.ebitda[ix('FY21')])} cr in FY21 to −₹${n0(-MOD.ebitda[ix('FY23')])} cr in FY23 (fuel spike), ₹${n0(MOD.ebitda[ix('FY24')])} cr in FY24 and −₹${n0(-MOD.ebitda[ix('FY25')])} cr in FY25, the year of the change of control. Reported profit was propped up in FY23-FY25 by asset and investment sales booked as exceptional items (Screener nets them into other income): FY25's ₹508 cr of exceptional gains (Parli grinding unit ₹241 cr; investments sold by subsidiaries ₹618 cr; less ₹223 cr of loan write-downs and other charges) still left a loss. Under UltraTech, EBITDA turned positive in Q1FY26 and reached ₹${n0(MOD.ebitda[ix('FY26')])} cr for FY26 and ₹156 cr in Q1FY27 alone.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹796 cr (FY21) to losses (FY23, FY25), back to ₹395 cr (FY26); our FY27-29E ₹644-1,132 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Reported profit: losses in FY23-FY26 despite asset-sale gains', unit: 'Net profit (₹ crore, reported)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY25 includes ₹552 cr of exceptional gains after tax; FY26 ₹105 cr of exceptional charges (Screener).' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 18% (FY21), negative in FY23 and FY25, 9% in FY26, 15% in Q1FY27', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -10, max: 25, source: SRC.co },
      { type: 'column', title: 'Revenue flat for a decade; FY27E flat again because freight moved to UltraTech', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co + '. From Q1FY27 sales are reported ex-factory.' },
    ] },
    { callout: '**Our view:** the old India Cements did not earn its cost of capital in any of the last five years. The new one is a cost-and-brand turnaround run by its parent: EBITDA per tonne (Screener basis) went from −₹390 in FY25 to ₹378 in FY26 and ₹605 in Q1FY27. We assume ₹560 in FY27E (a weak Q2), ₹720 in FY28E and ₹820 in FY29E as the ₹2,014 cr modernisation pays off: close to Motilal Oswal and below UltraTech\'s ₹1,000 ambition, part of which is booked in UltraTech\'s own accounts.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'A decade of under-investment, debt cut by selling assets, and now ₹2,014 cr of modernisation funded partly by debt',
  blocks: [
    { p: `Over FY21-FY23 India Cements generated ₹${n0(cash.cfo1)} cr of operating cash and spent ₹${n0(cash.cx1)} cr on capex; over FY24-FY26, ₹${n0(cash.cfo2)} cr and ₹${n0(cash.cx2)} cr. Operating cash was negative in FY25 and FY26 (losses, then the unwinding of old payables and other liabilities). Borrowings came down from ₹3,052 cr (Mar-21) to ₹1,165 cr (Mar-25) through asset sales: the Parli grinding unit (Apr-2024), investments sold by subsidiaries (FY25 investing inflow ₹2,014 cr, Screener), and later the Indonesian coal company. Returns were dismal: ROCE ${RR('ROCE %').slice(-6).join('% / ')}% in FY21-FY26 (Screener). UltraTech has now approved ₹2,014 cr over two years (+2.8 MTPA grinding, preheaters, coolers, 24 MW waste-heat recovery, 263 MW renewable power); ₹1,553 cr was committed by Jun-2026.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: little of either since FY22; capex jumps in FY27-28E', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 7% at best (FY21), negative in FY23-FY25, 1% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: -10, max: 15, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      { hl: true, cells: ['**Operating cash less capex**', `**${n0(cash.cfo1 - cash.cx1)}**`, `**${n0(cash.cfo2 - cash.cx2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2)}**`] },
      ['Memo: borrowings at the end (Screener)', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
      ['Memo: capex plan FY27-FY28 (board, Apr-2026)', '', '', '2,014'],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 directors\' report (capex plan); Q1FY27 presentation (₹1,553 cr committed).' } },
    { callout: '**The capital question:** the modernisation is the right spend (old 4/5-stage preheaters, 3% green power, high power consumption per tonne), and UltraTech has done this before (Kesoram is already at ~₹1,000/t, per its CFO). But it is India Cements\' balance sheet that pays for it, while part of the earnings on its volume is booked by UltraTech. Minority holders fund the capex in full and share the benefit in part.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt ₹1,271 cr at Mar-26 (company), ₹1,540 cr at Jun-26 and rising with capex; a book value that is mostly revalued land`,
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹${n0(BAL.borrowingsMar26)} cr (long-term ₹${n0(BAL.longTermMar26)} cr of bank term loans, current ₹${n0(BAL.currentMar26)} cr incl. cash credit) against ₹${n0(BAL.cashMar26 + BAL.bankDepositsMar26)} cr of cash and bank deposits: net debt ₹1,271 cr on the company's definition, ₹1,540 cr at Jun-26. Screener (borrowings incl. leases less cash and ₹83 cr of investments) gives ₹${n0(MOD.netDebt[ix('FY26')])} cr; our model and EV history use that basis. CARE rates the debt AAA (stable), a rating that rests on UltraTech; finance cost fell from ₹266 cr (FY25) to ₹99 cr (FY26). Equity of ₹10,124 cr includes a ₹5,303 cr revaluation reserve on land (revaluation model adopted in FY25), so book value (~₹327 a share) overstates the capital that earns a return. Off the balance sheet: ₹955 cr of disputed claims (electricity duty ₹289 cr, excise ₹202 cr, GST ₹190 cr), the ₹187 cr Competition Commission penalty (Supreme Court appeal admitted) and ₹969 cr of capital commitments (AR FY26 notes 37.1-37.2).` },
    { pair: [
      { type: 'column', title: 'Net debt: ₹2,630 cr (FY21) to ₹922 cr (FY25) on asset sales; up again from FY27E', unit: 'Net debt (₹ crore, Screener basis)', x: ['Mar-21', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Net debt', values: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.round(MOD.netDebt[ix(f)])), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Receivable days fell as UltraTech became the main customer', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, Screener)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (incl. land revaluation from Mar-25)', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. leases', ...bi.map(i => tk('borrowings', i))],
      ['Cash and bank balances', ...bi.map(i => tk('cash', i))],
      ['Investments', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress', ...bi.map(i => tk('cwip', i))],
      ['Inventories', ...bi.map(i => tk('inventories', i))],
    ], source: SRC.co + '. AR FY26 consolidated balance sheet and notes 11, 12, 17, 21; Q1FY27 presentation (net debt Jun-26).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: UltraTech 75%; mutual funds took most of the Aug-2025 offer for sale; a 25% free float',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter 28% → 81% (Feb-25) → 75% (Sep-25); domestic funds replaced foreign ones', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 1.57 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener includes exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (reported)', hl: true },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const vr = require('./INDIACEM.val').syncVal();
  if (vr.changed && !fs.existsSync(path.join(RD, 'initiation.json'))) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'INDIACEM.research.js')) ? require('./INDIACEM.research') : null;
  const report = {
    symbol: 'INDIACEM', listing: 'NSE: INDIACEM · BSE: 530005', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Cement & Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
