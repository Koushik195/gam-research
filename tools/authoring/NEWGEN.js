// Authoring source for the Newgen Software Technologies initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated; NEWGEN.patch.js re-aligns Screener's
// Tax % and payout rows and sets the cover market value on the 14.2318 cr shares in issue). Part B (NEWGEN.research.js +
// part2-4b, shared NEWGEN.ctx.js / NEWGEN.mult.js) adds the research chapters. NEWGEN.val.js first syncs the derived multiples
// into assumptions.json.
// Usage: node tools/authoring/NEWGEN.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NEWGEN', 'research');
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2017);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NEWGEN.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const gr = (l, p) => ((v('sales', l) / v('sales', p) - 1) * 100).toFixed(0);
const em = l => v('ebitdaMargin', l).toFixed(1);
const F26 = C.fy26, BS = F26.balance, B25 = C.fy25.balance, REC = C.receivables, H = C.history;
const cfo5 = sum('cfo', 'FY22', 'FY26'), cap5 = sum('capex', 'FY22', 'FY26'), div5 = sum('dividendsPaid', 'FY22', 'FY26'), pat5 = sum('pat', 'FY22', 'FY26');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Eleven years: revenue up five times, profit up six and a half times; growth of ${gr('FY24', 'FY23')}% in FY24 slowed to ${gr('FY26', 'FY25')}% in FY26`,
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY15'))} cr in FY15 to ₹${n0(v('sales', 'FY26'))} cr in FY26 (${cagr(v('sales', 'FY15'), v('sales', 'FY26'), 11).toFixed(1)}% a year) and net profit from ₹${n0(v('pat', 'FY15'))} cr to ₹${n0(v('pat', 'FY26'))} cr (${cagr(v('pat', 'FY15'), v('pat', 'FY26'), 11).toFixed(1)}% a year). There are four phases. **FY15-FY19:** revenue doubled; the margin moved between 11% and 21%. **FY20-FY21:** growth stopped (+${gr('FY20', 'FY19')}% and +${gr('FY21', 'FY20')}%) but the pandemic cut travel and marketing, and the margin jumped from ${em('FY20')}% to ${em('FY21')}%. **FY22-FY25:** the boom: revenue grew ${gr('FY22', 'FY21')}%, ${gr('FY23', 'FY22')}%, ${gr('FY24', 'FY23')}% and ${gr('FY25', 'FY24')}%, led by large licence deals with Indian public-sector banks and Saudi and Gulf banks, and EPS went from ₹${v('eps', 'FY21')} to ₹${v('eps', 'FY25')}. **FY26:** those large deals stopped closing. Licence revenue fell 18%, revenue grew ${gr('FY26', 'FY25')}%, and reported profit fell ${Math.abs((v('pat', 'FY26') / v('pat', 'FY25') - 1) * 100).toFixed(0)}% after ₹${n1(F26.exceptionalCr)} cr of exceptional charges (it rose 6% before them, to ₹${n0(F26.patPreExcCr)} cr).` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(v('sales', 'FY15'))} cr (FY15) to ₹${n0(v('sales', 'FY26'))} cr (FY26)`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: `Net profit: ₹${n0(v('pat', 'FY25'))} cr in FY25, ₹${n0(v('pat', 'FY26'))} cr in FY26 after exceptional items`, unit: 'Net profit (₹ crore, reported)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E. FY26 is after ₹43.4 cr of exceptional items before tax.' },
    ] },
    { pair: [
      { type: 'line', title: `EBITDA margin: 22-26% since FY22, ${em('FY26')}% in FY26`, unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 5, max: 35, source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: `Annuity revenue: ₹${n0(H.annuityCr.FY22)} cr (FY22) to ₹${n0(H.annuityCr.FY26)} cr (FY26), 62% of revenue`, unit: '₹ crore', x: Object.keys(H.annuityCr), series: [{ name: 'Annuity (ATS/AMC, support, SaaS)', values: Object.values(H.annuityCr).map(Math.round), fmt: 'num' }, { name: 'Licences and implementation', values: Object.keys(H.annuityCr).map(y => Math.round(H.revenueCr[y] - H.annuityCr[y])), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation (five-year chart)' },
    ] },
    { callout: `**Our view:** the recurring base kept compounding through the slowdown (annuity revenue +${((H.annuityCr.FY26 / H.annuityCr.FY25 - 1) * 100).toFixed(0)}% in FY26) while one-time revenue fell ${Math.abs(((H.revenueCr.FY26 - H.annuityCr.FY26) / (H.revenueCr.FY25 - H.annuityCr.FY25) - 1) * 100).toFixed(0)}%. That makes profits steadier than they were, but it also means the 25-28% growth of FY23-FY24 was a licence boom, not the normal rate. We model revenue of ₹{{F.sales.0|num}} cr in FY27E and ₹{{F.sales.2|num}} cr by FY29E, with EBITDA of ₹{{F.ebitda.0|num}} cr and ₹{{F.ebitda.2|num}} cr.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: the business needs almost no capital, so cash piles up: ₹${n0(F26.cashCo)} cr, with ${Math.round(div5 / cfo5 * 100)}% of five years' operating cash paid out`,
  blocks: [
    { p: `Newgen's capex was ₹${n0(cap5)} cr over FY22-26 (${(cap5 / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue) against operating cash flow of ₹${n0(cfo5)} cr. Research and development (8.5% of revenue in FY26) is expensed, not capitalised, so there is no hidden investment line. Dividends took ₹${n0(div5)} cr (${Math.round(div5 / cfo5 * 100)}% of operating cash flow); the rest went into deposits, bonds and mutual funds. The dividend has risen with profit (₹${F26.dpsFy25} a share for FY25, ₹${F26.dps} for FY26, ${Math.round(F26.dps / F26.epsScreener * 100)}% of EPS) but the cash balance has risen faster: ₹${n0(v('cashAndInvestments', 'FY22'))} cr at Mar-2022, ₹${n0(F26.cashCo)} cr at Mar-2026 including long-dated deposits, about ${Math.round(F26.cashCo / (M.price.last * C.profile.sharesIssuedCr) * 100)}% of the market value at the as-of price. Management has said for two years that it is looking for an acquisition to speed up selling in mature markets or add technology; none has been done. On the Q1FY27 call the CFO said the request for a buyback had been "given to the Board". There has been no buyback, and no shares have been issued for cash in the last five years other than to the employee trusts (AR FY26 note 17D); shares are issued each year to the employee stock-option and stock-unit trusts (6.9 lakh shares in FY26, 13.3 lakh in FY25).` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 24-28% for six years, on a balance sheet that is two-thirds cash', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Net profit (reported)', ...Y5.map(l => n0(v('pat', l))), n0(pat5)],
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(cfo5)],
      ['Capex', ...Y5.map(l => n0(v('capex', l))), n0(cap5)],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(div5)],
      { hl: true, cells: ['**Cash from operations as % of net profit**', ...Y5.map(l => `**${Math.round(v('cfo', l) / v('pat', l) * 100)}%**`), `**${Math.round(cfo5 / pat5 * 100)}%**`] },
      ['Cash and investments at year-end (Screener)', ...Y5.map(l => n0(v('cashAndInvestments', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet. Dividends paid in a year are the previous year\'s final dividend. Screener\'s cash and investments leave out ₹119 cr of non-current deposits at Mar-2026.' } },
    { callout: `**The capital question:** a company that earns 25% on capital employed while two-thirds of its balance sheet sits in deposits at about 5% is holding more than it needs. Cash from operations was ${Math.round(cfo5 / pat5 * 100)}% of net profit over five years because receivables grew faster than revenue; that, not capex, is where the money is tied up. A buyback at this price would add to EPS; a large acquisition by a team that has never done one is the risk.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: no debt and ₹${n0(F26.cashCo)} cr of cash; the weak spot is ₹${n0(BS.receivablesGrossCr)} cr of receivables, 164 days of revenue`,
  blocks: [
    { p: `At Mar-2026 Newgen held ₹${n0(BS.cashCr)} cr of cash, ₹${n0(BS.otherBankCr)} cr of other bank deposits, ₹${n0(BS.investmentsCr)} cr of bonds and mutual funds and ₹${n0(BS.ncDepositsCr)} cr of deposits maturing after a year (₹${n0(BS.marginMoneyCr)} cr of that is margin money against guarantees to government customers and overdraft lines). Against this there are only ₹${n0(BS.leaseLiabCr)} cr of lease liabilities. Net worth is ₹${n0(BS.netWorthCr)} cr and goodwill ₹${n1(BS.goodwillCr)} cr: there is nothing acquired to write down. **Receivables are the issue.** Net trade receivables rose ${Math.round((BS.receivablesNetCr / B25.receivablesNetCr - 1) * 100)}% to ₹${n0(BS.receivablesNetCr)} cr in a year when revenue rose 6%; the company's debtor days went from ${REC.debtorDays['Mar-25']} to ${REC.debtorDays['Mar-26']}. EMEA is the largest part (₹${n0(REC.byRegion26.EMEA)} cr, up from ₹${n0(REC.byRegion25.EMEA)} cr): management said collections in West Asia were "drastically affected" in the last month of the year. Gross receivables are ₹${n0(BS.receivablesGrossCr)} cr, of which ₹${n0(REC.over12mGrossCr)} cr is more than twelve months past the invoice date (₹${n0(REC.over12mGrossFy25Cr)} cr a year earlier), and the loss allowance is ₹${n0(BS.lossAllowanceCr)} cr, ${REC.allowancePct}% of the gross amount. **Deferred income** (billed but not yet earned, mostly subscriptions and ATS) rose ${Math.round((BS.deferredIncomeCr / B25.deferredIncomeCr - 1) * 100)}% to ₹${n0(BS.deferredIncomeCr)} cr, the one hard number that supports the company's claim of better visibility.` },
    { pair: [
      { type: 'line', title: 'Debtor days (Screener): 129-145 until FY25, 164 in FY26', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', min: 0, source: 'Screener.in' },
      { type: 'column', title: `Cash and investments: ₹${n0(v('cashAndInvestments', 'FY21'))} cr (FY21) to ₹${n0(v('cashAndInvestments', 'FY26'))} cr (FY26)`, unit: '₹ crore, Screener basis', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }, { name: 'Lease liabilities', ref: 'A.borrowings', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Lease liabilities (no other borrowings)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and investments (Screener)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Net fixed assets (offices, equipment, right-of-use)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Trade receivables (net)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
      ['Loss allowance on receivables (AR)', 'n.c.', '44', n0(B25.lossAllowanceCr), n0(BS.lossAllowanceCr)],
      ['Deferred income (AR)', 'n.c.', '205', n0(B25.deferredIncomeCr), n0(BS.deferredIncomeCr)],
    ], source: SRC.co + '; AR FY26 (notes 10, 23, 41). n.c. = not compiled.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founders hold 53.5%; foreign investors cut from 20.3% to 13.8% in six quarters and small shareholders took the shares',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs down from 20.3% (Dec-24) to 13.8%; public up from 16.1% to 23.9%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters (the two founders and family): 55.1% to 53.5%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./NEWGEN.partA2').statements;

if (require.main === module) {
  require('./NEWGEN.val').syncMultiples();
  const B = require('./NEWGEN.research');
  const report = { symbol: 'NEWGEN', listing: 'NSE: NEWGEN · BSE: 540900', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
