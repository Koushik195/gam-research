// Authoring source for the Larsen & Toubro initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, CONSOLIDATED; LT.patch.js makes net profit the profit
// attributable to owners). Part B (LT.research.js + part2-6, shared LT.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/LT.js  (runs LT.mult.js first; if the rate or multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'LT', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'LT.json');
if (require.main === module && require('./LT.mult').syncMult().changed) { console.log('Inputs changed: run node src/model.js LT, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const FY = CO.fy26, Q1 = CO.q1fy27, TY = FY.tenYear, L6 = ['FY21', ...L5];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue has grown 16% a year since FY22 and recurring profit 19%; the project margin has not moved',
  blocks: [
    { p: `Consolidated revenue rose from ₹${n0(A.sales[ix('FY22')])} cr in FY22 to ₹${n0(A.sales[b])} cr in FY26, about 16% a year, as the order book more than doubled. Profit attributable to shareholders before exceptional items grew faster, from ₹${n0(TY.patExc.FY22)} cr to ₹${n0(TY.patExc.FY26)} cr (19% a year): the IT subsidiaries and L&T Finance earned more, loss-making concessions were sold, treasury income grew and a buyback in FY24 cut the share count by 2%.` },
    { p: `**Two measures of margin, and neither has risen.** Screener's operating margin (which excludes other income and treats L&T Finance's interest as a finance cost, not an operating cost) fell from ${n1(A.ebitdaMargin[ix('FY22')])}% in FY22 to ${n1(A.ebitdaMargin[b])}% in FY26 because lower-margin projects grew faster than IT services. The company's own EBITDA margin was ${n1(FY.ebitdaMargin)}% in FY26, and the Projects & Manufacturing margin has been 7.7-7.8% for three years. Growth in profit has come from scale and from below the EBITDA line.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹1.36 lakh cr (FY21) to ₹2.86 lakh cr (FY26)', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin drifts down as projects outgrow services', unit: 'Operating margin (%, Screener basis: excludes other income)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Operating margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 20, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Profit before exceptional items: 2.5x since FY21', unit: 'Profit attributable to shareholders, before exceptional items (₹ crore)', x: L6, series: [{ name: 'Before exceptional items', values: L6.map(l => TY.patExc[l]), fmt: 'num' }, { name: 'Reported', values: L6.map(l => TY.patReported[l]), fmt: 'num' }], labels: 'all', source: 'FY26 annual report, ten-year highlights' },
      { type: 'line', title: 'Return on equity: 11% (FY22) to 15.5% (FY26)', unit: 'Return on equity (%)', x: 'A.labels', from: 'FY15', series: [{ name: 'ROE', ref: 'A.roe', fmt: 'pct' }], labels: 'all', min: 5, max: 20, source: 'Screener.in, GAM Research (reported profit ÷ average net worth)' },
    ] },
    { callout: `**Our view:** L&T's earnings growth is real, but part of the rise in recurring profit since FY22 came from the listed subsidiaries, treasury income and the exit of loss-making concessions. The core project margin, the number that would show pricing power, is where it was three years ago.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Concessions are being exited after a ₹6,013 cr write-off; ₹42,400 cr is now going into new businesses',
  blocks: [
    { p: `**The exits.** L&T spent the last decade getting out of assets it should not have owned: infrastructure concessions, and in 2026 Nabha Power (sold to Torrent Power at an enterprise value of ₹6,889 cr, completed 25-Jun-2026) and the Hyderabad Metro (agreement of 29-Apr-2026 to sell to the Telangana government's company for ₹${n0(1461)} cr). The metro cost the parent a ₹${n0(6013)} cr impairment in FY26 and carried ₹${n0(16622)} cr of borrowings. With these gone, the Development Projects segment is nearly empty.` },
    { p: `**The new bets.** The Lakshya 31 plan (5-May-2026) commits about ₹42,400 cr over five years: green hydrogen ₹15,000 cr, data centres ₹10,000 cr, industrial electronics ₹5,000 cr, a hydrocarbon yard and shipbuilding ₹5,000 cr, realty ₹4,400 cr and semiconductor design ₹3,000 cr. Management targets a return on equity of 16-17% by FY31 (${n1(FY.roe)}% in FY26). The Hyderabad Metro is the reminder that L&T's record outside contracting is mixed; green hydrogen and data centres are again asset-heavy businesses with returns that depend on offtake contracts.` },
    { pair: [
      { type: 'column', title: 'Capex rises with Lakshya 31', unit: '₹ crore; FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE: 10% (FY21-22) to 15% (FY25-26)', unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 20, source: 'Screener.in (consolidated; capital includes L&T Finance\'s borrowings)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, consolidated)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations (after L&T Finance\'s loan growth)', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Profit attributable to shareholders', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (consolidated). Dividends include those paid to minority shareholders of subsidiaries. The FY24 buyback (₹10,000 cr plus tax) is in financing cash flow and not shown.' } },
    { callout: `**So what:** the payout is about a third of profit (₹${FY.dps} a share for FY26) and the balance sheet can fund Lakshya 31 without new equity. The question is the return: on our numbers return on equity reaches {{F.roe.2|pct}} by FY29E, inside the 16-17% target, but that assumes the new businesses do not lose much money while they scale.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `₹${n0(Q1.liquid)} cr of liquid funds; almost all the debt belongs to L&T Finance`,
  blocks: [
    { p: `The consolidated balance sheet mixes a contractor with a lender. Of borrowings of about ₹${n0(Q1.balance.fsBorrowings + Q1.balance.otherBorrowings)} cr at Jun-2026, ₹${n0(Q1.balance.fsBorrowings)} cr sat in L&T Finance, matched by its loan book; the rest of the group owed ₹${n0(Q1.balance.otherBorrowings)} cr and held liquid funds of ₹${n0(Q1.liquid)} cr (₹${n0(Q1.liquidParent)} cr at the parent). Net debt to equity was ${Q1.netDebtEquity}x including the lender. Domestic rating: CRISIL AAA; international: Moody's Baa1.` },
    { p: `**Working capital is the number to watch.** Net working capital in the non-finance businesses fell from ${FY.nwcPctPrev}% of revenue at Mar-2025 to ${FY.nwcPct}% at Mar-2026 (${Q1.nwcPct}% at Jun-2026), helped by customer advances received in the last quarter and more vendor credit. Management guides to about 10% by Mar-2027: it expects the advances to be used up as those jobs move into execution. That swing of five to six points of revenue is roughly ₹14,000-17,000 cr of cash going back into the business, which is why we do not extrapolate FY26's operating cash flow of ₹${n0(FY.cfoExFs)} cr (excluding financial services).` },
    { pair: [
      { type: 'column', title: 'Receivables and payables', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance sheet and cash-flow detail, consolidated)' },
      { type: 'line', title: 'Debtor days: 113 (FY21) to 77 (FY26)', unit: 'Days of revenue', x: RL, from: 'FY19', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth (shareholders\' funds)', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (mostly L&T Finance)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank balances', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['Investments', ...L5.map(l => n0(A.investments[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); GAM estimates for Mar-27E/28E. We do not show a forecast net-debt line: the engine nets L&T Finance\'s borrowings against group cash and treats the loan book as working capital, which is not meaningful for a group that owns a lender.' } },
    { callout: `Contingent liabilities deserve a line: claims against the group not acknowledged as debts doubled to ₹${n0(FY.contingent.claimsNotAcknowledged)} cr at Mar-2026 (₹${n0(FY.contingent.claimsNotAcknowledgedPrev)} cr), with indirect-tax demands of ₹${n0(FY.contingent.gstSalesTax + FY.contingent.exciseCustoms)} cr and income-tax demands of ₹${n0(FY.contingent.incomeTax)} cr (FY26 annual report). Against net worth of ₹${n0(A.netWorth[b])} cr these are manageable, but the direction is up.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'No promoter: the employees\' trust and LIC hold about 27% between them',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions hold more than twice the foreign share', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Public (non-institutional) holding', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in (as classified by Screener)' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./LT.partA2'));

if (require.main === module) {
  const B = require('./LT.research');
  const report = {
    symbol: 'LT', listing: 'NSE: LT · BSE: 500510', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Infrastructure',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
