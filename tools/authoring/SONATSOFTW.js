// Authoring source for the Sonata Software initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated; SONATSOFTW.patch.js re-aligns
// Screener's Tax % and payout rows and sets the cover share count to the 28.0425 cr in issue). Part B
// (SONATSOFTW.research.js + part2-4b, shared SONATSOFTW.ctx.js / SONATSOFTW.mult.js) adds the research chapters.
// SONATSOFTW.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/SONATSOFTW.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SONATSOFTW', 'research');
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2017);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SONATSOFTW.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const gr = (l, p) => ((v('sales', l) / v('sales', p) - 1) * 100).toFixed(1);
const em = l => v('ebitdaMargin', l).toFixed(1);
const F26 = C.fy26, BS = F26.balance, H = C.history, Q = C.history.quant, SH = C.profile.sharesIssuedCr, mcap = M.price.last * SH;
const SA = SG.annual.filter(a => a.intlRevCr), fyA = f => SG.annual.find(a => a.fy === f);
const earnPaid = 591.9 + 299.3;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Eleven years: revenue up six times on licence reselling; profit up three and a half times, and flat per share since FY23',
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY15'))} cr in FY15 to ₹${n0(v('sales', 'FY26'))} cr in FY26 (${cagr(v('sales', 'FY15'), v('sales', 'FY26'), 11).toFixed(1)}% a year) and profit from ₹${n0(v('pat', 'FY15'))} cr to ₹${n0(v('pat', 'FY26'))} cr (${cagr(v('pat', 'FY15'), v('pat', 'FY26'), 11).toFixed(1)}% a year). The revenue line misleads: most of it is domestic licence billing that passes through to Microsoft and other vendors at a gross contribution of under 4%, which is why the reported EBITDA margin fell from ${em('FY15')}% to ${em('FY26')}% while the business did not get worse. Profit is the better guide, and it has three phases. **FY15-FY22:** steady compounding with no debt; EPS went from ₹${v('eps', 'FY15')} to ₹${v('eps', 'FY22')}. **FY23-FY24:** the Quant purchase (FY23) and a 34% jump in US dollar services revenue in FY24, paid for with ₹${n0(v('borrowings', 'FY24'))} cr of debt and leases, an earn-out that grew to ₹${n0(989.5)} cr, and a ₹175 cr exceptional charge that cut FY24 profit to ₹${n0(v('pat', 'FY24'))} cr. **FY25-FY26:** growth stopped: US dollar services revenue was $${H.usdRevM.FY24}m, $${H.usdRevM.FY25}m and $${H.usdRevM.FY26}m, the services margin fell from ${H.intlEbitdaPct.FY24}% to ${H.intlEbitdaPct.FY25}% and recovered to ${H.intlEbitdaPct.FY26}%, and EPS of ₹${v('eps', 'FY26')} in FY26 is only ${((v('eps', 'FY26') / v('eps', 'FY23') - 1) * 100).toFixed(0)}% above FY23's ₹${v('eps', 'FY23')}.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(v('sales', 'FY15'))} cr (FY15) to ₹${n0(v('sales', 'FY26'))} cr (FY26), mostly pass-through licence billing`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: `Net profit: ₹${n0(v('pat', 'FY23'))} cr in FY23, ₹${n0(v('pat', 'FY26'))} cr in FY26`, unit: 'Net profit (₹ crore, reported)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E. FY24 and FY26 are after exceptional items.' },
    ] },
    { pair: [
      { type: 'line', title: `Consolidated EBITDA margin: ${em('FY15')}% to ${em('FY26')}% as low-margin reselling grew faster`, unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 12, source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: `Where EBITDA comes from: services ₹${n0(fyA('FY26').intlEbitdaCr)} cr, reselling ₹${n0(fyA('FY26').domEbitdaCr)} cr in FY26`, unit: 'EBITDA before forex and other income (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'International IT services', values: SA.map(a => a.intlEbitdaCr), fmt: 'num' }, { name: 'Domestic products and services', values: SA.map(a => a.domEbitdaCr), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q4FY25, Q1FY27 fact sheet), Q4FY26 call' },
    ] },
    { callout: `**Our view:** judge Sonata on rupees of profit from each business, not on consolidated revenue or margin. Services earned ₹${n0(fyA('FY24').intlEbitdaCr)} cr of EBITDA in FY24 and ₹${n0(fyA('FY26').intlEbitdaCr)} cr in FY26; reselling earned ₹${n0(fyA('FY24').domEbitdaCr)} cr and ₹${n0(fyA('FY26').domEbitdaCr)} cr. Two years, no growth in the larger business. We model consolidated EBITDA of ₹{{F.ebitda.0|num}} cr in FY27E and ₹{{F.ebitda.2|num}} cr by FY29E.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: ₹${n0(earnPaid)} cr of Quant earn-out paid in two years, funded partly by dollar loans; dividends held at about half of profit`,
  blocks: [
    { p: `Sonata's own operations need little capital: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue) against operating cash flow of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr. The money went to two places. **Acquisitions:** the Quant earn-out liability stood at ₹${n0(989.5)} cr on 1-Apr-2024; ₹591.9 cr was paid in FY25 and ₹299.3 cr in FY26, ₹${n1(F26.exceptional.contingentReversalCr)} cr was written back as not payable and ₹${n1(BS.deferredConsiderationCr)} cr was left at Mar-2026 (AR FY26). To fund it the US subsidiary borrowed in dollars: ₹${n0(BS.termLoanCr)} cr of term loans were outstanding at Mar-2026, repayable by Mar-2028. **Dividends:** ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr over five years (${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}% of operating cash flow). The dividend was cut to ₹${H.dps.FY25} a share in FY25 while the earn-out was being paid and restored to ₹${H.dps.FY26} in FY26 (${F26.payoutPct}% of EPS; ₹${n0(F26.dividendOutflowCr)} cr). There has been no buyback and no new equity; the two bonus issues (1:3 in FY23, 1:1 in FY24) changed the share count, not the capital.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 44% in FY22, 29-31% after the Quant purchase', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 60, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Dividends as % of cash from operations**', ...Y5.map(l => `**${Math.round(v('dividendsPaid', l) / v('cfo', l) * 100)}%**`), `**${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}%**`] },
      ['Quant earn-out paid (AR FY26)', 'n.c.', 'n.c.', 'n.c.', '592', '299', '891 (FY25-26)'],
      ['Borrowings incl. leases at year-end (Screener)', ...Y5.map(l => n0(v('borrowings', l))), ''],
      ['Cash and investments at year-end (Screener)', ...Y5.map(l => n0(v('cashAndInvestments', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet; AR FY26 note 29 (earn-out). n.c. = not compiled. Dividends paid in a year are the previous year\'s final plus the current interims.' } },
    { callout: `**The capital question:** Quant doubled the services business's debt and goodwill for a US dollar revenue line that has not grown since FY24. Goodwill is ₹${n0(BS.goodwillCr)} cr, ${Math.round(BS.goodwillCr / BS.netWorthCr * 100)}% of net worth. With the earn-out nearly paid, free cash flow of ₹400-500 cr a year can clear the loans by FY28 and still fund the dividend; whether management then buys again is the thing to watch.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: roughly net-cash-neutral, but with ₹${n0(BS.goodwillCr)} cr of goodwill, a covenant waiver and a ₹${n0(Math.abs(F26.exceptional.receivableImpairmentCr))} cr receivable in litigation`,
  blocks: [
    { p: `At Mar-2026 Sonata held ₹${n0(BS.cashCr)} cr of cash, ₹${n0(BS.otherBankCr)} cr of other bank balances and ₹${n0(BS.currentInvCr)} cr of mutual funds (₹${n0(F26.balance.grossCashCompanyCr)} cr on the company's count), against ₹${n0(BS.termLoanCr)} cr of dollar term loans and ₹${n0(BS.leaseLiabCr)} cr of lease liabilities. The company calls this net cash of ₹${F26.balance.netCashCompanyCr} cr (₹67 cr at Jun-2026); Screener, which counts leases, shows net debt of about ₹${n0(v('borrowings', 'FY26') - v('cashAndInvestments', 'FY26'))} cr. Four items need attention. **Covenants:** the annual report says the Group did not meet the loan covenants at 31-Mar-2026 (debt-service cover below 1.0x, debt/EBITDA above 1.75x and a more than 20% miss against revenue and EBITDA estimates, tested on the US borrowing subsidiaries); the lender waived its right to demand repayment after the year-end. **Receivables:** an allowance of ₹${n0(Math.abs(F26.exceptional.receivableImpairmentCr))} cr (US$10.64m) was made for everything owed by one overseas customer, against whom the US subsidiary began legal proceedings; allowances are now ${BS.eclOverseasPct}% of overseas receivables. **Goodwill** of ₹${n0(BS.goodwillCr)} cr (almost all in the international business) is tested at a 15% discount rate and 16% EBITDA margin. **Payables fund the reselling business:** trade payables of ₹${n0(BS.payablesCr)} cr are about equal to receivables of ₹${n0(BS.receivablesCr)} cr, so quarter-end cash moves by hundreds of crores with the timing of vendor payments (gross cash was ₹323 cr at Sep-2025 and ₹606 cr at Mar-2026).` },
    { pair: [
      { type: 'line', title: 'Debtor days (Screener): 59-68 since FY22', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: `Borrowings incl. leases: ₹${n0(v('borrowings', 'FY22'))} cr (FY22) to ₹${n0(v('borrowings', 'FY26'))} cr (FY26)`, unit: '₹ crore, Screener basis', x: 'A.labels', from: 'FY17', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }, { name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings (term loans and lease liabilities)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Quant deferred / contingent consideration (AR)', 'n.c.', '990', n0(BS.deferredConsiderationFy25Cr), n0(BS.deferredConsiderationCr)],
      ['Cash and investments', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Net fixed assets (incl. goodwill, intangibles and right-of-use)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Trade receivables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
    ], source: SRC.co + '; AR FY26 (notes 4, 13, 14, 29). n.c. = not compiled.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Raheja family holds 28.2%; foreign investors cut from 14.5% to 9.2% in two and a half years, domestic funds took the shares',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs down from 14.5% (Dec-23) to 9.2%; DIIs up from 17.6% to 24.7%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters (Rajan Raheja family): 28.17% throughout', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 40, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./SONATSOFTW.partA2').statements;

if (require.main === module) {
  require('./SONATSOFTW.val').syncMultiples();
  const B = require('./SONATSOFTW.research');
  const report = { symbol: 'SONATSOFTW', listing: 'NSE: SONATSOFTW · BSE: 532221', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
