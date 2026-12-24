// Authoring source for the Tata Technologies initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit is attributable, no patch
// needed). Part B (TATATECH.research.js + part2-4b, shared TATATECH.ctx.js / TATATECH.mult.js) adds the research chapters.
// TATATECH.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/TATATECH.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATATECH', 'research');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('TATATECH: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
const S =JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2020);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATATECH.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const gr = (l, p) => ((v('sales', l) / v('sales', p) - 1) * 100).toFixed(1);
const em = l => (v('ebitda', l) / v('sales', l) * 100).toFixed(1);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Seven years: revenue nearly doubled, but FY24-26 were flat years and the EBITDA margin fell from ~18% to 15.5%',
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY19'))} cr in FY19 to ₹${n0(v('sales', 'FY26'))} cr in FY26, ${cagr(v('sales', 'FY19'), v('sales', 'FY26'), 7).toFixed(1)}% a year, and profit from ₹${n0(v('pat', 'FY19'))} cr to ₹${n0(v('pat', 'FY26'))} cr (₹633 cr before the FY26 one-offs). The path was uneven. FY21 was the COVID dip (${gr('FY21', 'FY20')}%). FY22 (+${gr('FY22', 'FY21')}%) and FY23 (+${gr('FY23', 'FY22')}%) were the boom years: electric-vehicle programs for Tata Motors, JLR and the Vietnamese start-up VinFast, plus a rebound in education and software resale. FY24 grew +${gr('FY24', 'FY23')}%. Then growth stopped: FY25 +${gr('FY25', 'FY24')}% as the VinFast program ended and Tata Motors and JLR spent less, and FY26 +${gr('FY26', 'FY25')}% only because ES-Tec (Germany) arrived in December 2025; in dollars FY26 was +1.5%. EBITDA margin was ${em('FY23')}% in FY23 and ${em('FY25')}% in FY25, then ${em('FY26')}% in FY26: lower utilisation after VinFast, the JLR cyber attack (Q3FY26) and its own cyber-incident costs.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,940 cr (FY19) to ₹5,510 cr (FY26); ES-Tec and deal ramps lift FY27E', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'Net profit: flat at ~₹680 cr in FY24-25, ₹547 cr in FY26 after one-offs', unit: 'Net profit (₹ crore, reported)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: ~18% in FY22-25, 15.5% in FY26', unit: 'EBITDA margin (%), Screener basis', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'line', title: 'Employee cost: 43-51% of revenue (the rest is mostly resold software and subcontractors)', unit: 'Employee cost (% of revenue)', x: 'A.labels', from: 'FY19', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', min: 30, max: 60, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** Tata Technologies is a decent engineering-services business whose numbers since listing have been driven by a few large programs: VinFast up and then down, JLR and Tata Motors cutting and then restoring spend, and one acquisition. FY27 starts with ~25% growth in rupees on the board after Q1 (part acquired, part deal ramps), but margins are still ~2 pts below FY25.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ~70-75% of profit paid out, one German acquisition funded with debt, and cash lent to the parent',
  blocks: [
    { p: `Tata Technologies needs almost no capital: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue) against operating cash flow of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr. Since listing it has paid ₹416 cr for FY24 and ₹11.70 a share for each of FY25 and FY26 (FY26: final ₹8.35 + special ₹3.35), ~₹475 cr a year and 70-75% of profit before one-offs; 55% goes to the Tata Motors group. In FY26 it bought ES-Tec (Wolfsburg; ~300 engineers; VW-group access) for up to €75 m (present value €64.7 m, ₹671 cr incl. ₹138 cr deferred and earn-out), paying ₹532 cr upfront from a US$60 m term loan rather than its cash. It also lends surplus cash to its parent: ₹977 cr of inter-corporate deposits were placed with Tata Motors Passenger Vehicles during FY26 (₹183 cr outstanding at Mar-26, at 6.0-7.2%), and shareholders were asked to approve up to ₹600 cr outstanding in FY27. ROCE fell from ${RR('ROCE %')[RL.indexOf('FY23')]}% (FY23) to ${RR('ROCE %').at(-1)}% (FY26, Screener).` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 28% (FY22-23) to 21% (FY26)', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Acquisitions (FY26: ES-Tec, net of cash acquired)', ...Y5.map(l => n0(v('acquisitions', l) || 0)), n0(sum('acquisitions', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Dividends as % of cash from operations**', ...Y5.map(l => (v('cfo', l) > 0 ? `**${Math.round(v('dividendsPaid', l) / v('cfo', l) * 100)}%**` : '–')), `**${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}%**`] },
      ['Cash and investments at year-end (Screener; excl. ICDs)', ...Y5.map(l => n0(v('cashAndInvestments', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated); AR FY26 (ES-Tec, ICDs, related-party approvals)' } },
    { callout: '**The capital question:** a 70%+ payout suits a business that needs no capital. Two things deserve scrutiny: ES-Tec, the first sizeable deal, was debt-funded while cash sat in liquid funds and in deposits with the parent; and the parent ICDs (₹977 cr placed in FY26) are a related-party use of minority shareholders\' cash, even if at market rates and short tenor.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: ~₹880 cr net cash after the dividend; receivables and the anchor\'s payment terms are the item to watch',
  blocks: [
    { p: 'At Mar-2026 Tata Technologies held ₹715 cr of cash and bank balances, ₹798 cr of current investments (liquid and debt funds) and ₹311 cr of inter-corporate deposits, against borrowings of ₹938 cr (the US$60 m ES-Tec term loan, ₹272 cr of leases and short-term debt) and ₹150 cr of ES-Tec deferred and earn-out consideration: company-basis net cash ₹1,188 cr, ₹880 cr at Jun-2026 after the ~₹475 cr final dividend. Three items need watching. **Receivables:** DSO incl. unbilled rose from 81 days (Mar-25) to 109-111 (Q2-Q3FY26) as the JLR cyber attack stopped billing, then eased to 95 (Mar-26) and 97 (Jun-26: 65 billed, 32 unbilled). **Goodwill and intangibles:** ES-Tec added ₹407 cr of goodwill and ₹365 cr of intangibles. **Deferred income:** ₹183 cr received from BMW for the JV option, released to other income at ₹33 cr a year; it is income without cash.' },
    { pair: [
      { type: 'line', title: 'Debtor days (billed): 71-93', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments: ₹1,000-1,540 cr since FY22 (excl. ICDs)', unit: 'Cash and investments (₹ crore, Screener basis)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings (leases; FY26 also the US$60 m loan)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and investments (Screener basis)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Net fixed assets (incl. goodwill, intangibles, right-of-use)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Trade receivables (billed)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
    ], source: SRC.co + '. AR FY26: ICDs Rs311 cr (in other assets), deferred earn-out Rs149.7 cr and BMW deferred income Rs182.8 cr (in other liabilities), unbilled revenue Rs264 cr.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Tata Motors holds 55%; TPG has exited; retail still owns a third',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign and domestic institutions have tripled their stakes since listing, from a low base', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter (Tata Motors group): steady at ~55%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./TATATECH.partA2').statements;

if (require.main === module) {
  require('./TATATECH.val').syncMultiples();
  const B = require('./TATATECH.research');
  const report = { symbol: 'TATATECH', listing: 'NSE: TATATECH · BSE: 544028', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
