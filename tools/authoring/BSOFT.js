// Authoring source for the Birlasoft initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated; FY15-FY18 are the old KPIT
// Technologies, FY19 onward Birlasoft after the Jan-2019 merger/demerger). BSOFT.patch.js sets the cover share count to the
// 27.9506 cr in issue. Part B (BSOFT.research.js + part2-4b, shared BSOFT.ctx.js / BSOFT.mult.js) adds the research chapters.
// BSOFT.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/BSOFT.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BSOFT', 'research');
// The initiation text (and BSOFT.val.js multiples) are frozen at 30-Sep-2026. Once the model rolls to a results-update date,
// the update is written by tools/authoring/BSOFT.update-Q2FY27.js and initiation.json / the multiples are left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('BSOFT: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2019);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BSOFT.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const gr = (l, p) => ((v('sales', l) / v('sales', p) - 1) * 100).toFixed(1);
const em = l => v('ebitdaMargin', l).toFixed(1);
const F26 = C.fy26, Q1 = C.q1fy27;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Since the 2019 merger: revenue doubled to FY24, then two years of decline; margins swung between 11% and 16%',
  blocks: [
    { p: `Birlasoft as it is today dates from Jan-2019, when KPIT Technologies' IT-services arm merged into it and KPIT's engineering business was spun off; Screener's FY15-FY18 numbers are the old, larger KPIT and are not comparable. From FY19 the path had three phases. **FY19-FY22** was the build: revenue from ₹${n0(v('sales', 'FY19'))} cr to ₹${n0(v('sales', 'FY22'))} cr (${cagr(v('sales', 'FY19'), v('sales', 'FY22'), 3).toFixed(1)}% a year) and EBITDA margin from ${em('FY19')}% to ${em('FY22')}% as the merged firm cut overlap. **FY23-FY24** were noisy: revenue +${gr('FY23', 'FY22')}% and +${gr('FY24', 'FY23')}%, but FY23 carried a ₹151 cr provision when the client Invacare went bankrupt (EBITDA margin ${em('FY23')}%; 14.0% before it), and FY24 was the peak (US$${C.fy24.usdRevM} m, margin ${em('FY24')}%, EPS ₹${C.fy24.epsBasic}). **FY25-FY26** went backwards: revenue ${gr('FY25', 'FY24')}% and ${gr('FY26', 'FY25')}% in rupees, −0.1% and −6.5% in constant currency, as manufacturing clients cut spend, ERP work shrank and management walked away from low-margin contracts. The FY26 margin jump to ${em('FY26')}% came from those exits, cost cuts and a weaker rupee, not growth.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,551 cr (FY19) to ₹5,375 cr (FY25), then down', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'Net profit: ₹624 cr peak in FY24; ₹518 cr in FY26 (₹660 cr before one-offs)', unit: 'Net profit (₹ crore, reported)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 10.9% (FY23, Invacare) to 16.3% (FY26)', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 20, source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'line', title: 'Employee cost: 57-61% of revenue every year', unit: 'Employee cost (% of revenue)', x: 'A.labels', from: 'FY19', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', min: 40, max: 70, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the FY26 16.3% margin overstates the run-rate: Q4FY26 carried about 340bp of FX and one-off help, and the Jul-2026 wage hike plus a 30-40% bigger sales team cost money before they earn it. Management\'s own anchor is "15%-plus". We model {{F.ebitdaMargin.0|pct}} for FY27E and {{F.ebitdaMargin.2|pct}} by FY29E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: one buyback in 2022, a steady 30-35% payout, and a cash pile that keeps growing',
  blocks: [
    { p: `Birlasoft needs very little capital: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue) against operating cash flow of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr. Cash went three ways. **Dividends:** ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr paid over five years; DPS ₹6.50 for each of FY25 and FY26 (interim ₹2.50 + final ₹4), ${Math.round(6.5 / F26.epsBasic * 100)}% of reported FY26 EPS. **One buyback:** 7.8 m shares at ₹500 in Aug-2022, ₹470 cr including tax, at a price 84% above today's. **Hoarding:** cash and investments rose from ₹${n0(v('cashAndInvestments', 'FY22'))} cr (Mar-2022) to ₹${n0(v('cashAndInvestments', 'FY26'))} cr (Mar-2026) and ₹${n0(Q1.cashCr)} cr by Jun-2026. There have been no acquisitions since the merger. ROCE (Screener) fell from ${RR('ROCE %')[RL.indexOf('FY24')]}% in FY24 to ${RR('ROCE %').at(-1)}% in FY26 as cash piled up and margins dipped.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 30% at the FY24 peak, 21% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      ['Buyback (incl. tax)', '–', '470', '–', '–', '–', '470'],
      { hl: true, cells: ['**Returned as % of cash from operations**', ...Y5.map(l => `**${Math.round((v('dividendsPaid', l) + (l === 'FY23' ? 470 : 0)) / v('cfo', l) * 100)}%**`), `**${Math.round((sum('dividendsPaid', 'FY22', 'FY26') + 470) / sum('cfo', 'FY22', 'FY26') * 100)}%**`] },
      ['Cash and investments at year-end', ...Y5.map(l => n0(v('cashAndInvestments', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet; buyback from the Q2FY23 investor update. Dividends paid in a year include the previous year\'s final dividend.' } },
    { callout: `**The capital question:** ₹${n0(Q1.cashCr)} cr of cash is ₹${Math.round(Q1.cashCr / 27.9506)} a share, ${Math.round(Q1.cashCr / 27.9506 / M.price.last * 100)}% of the ${'30-Sep-2026'} price. It earns ~5% before tax and holds ROE at ~14%. On the Q1FY27 call an investor pressed for a buyback; management said the Board is "seized" of it and that acquisitions would be for capability, not revenue. Until something is announced we model dividends only.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(Q1.cashCr)} cr of cash and investments, no real debt; receivables back to 55 days`,
  blocks: [
    { p: `At Jun-2026 Birlasoft held ₹${n0(Q1.cashParts.cash)} cr of cash, ₹${n0(Q1.cashParts.otherBank)} cr of other bank balances and ₹${n0(Q1.cashParts.currentInv + Q1.cashParts.nonCurrentInv)} cr of investments (mostly debt mutual funds and bonds): ₹${n0(Q1.cashCr)} cr in all (US$${Q1.cashUsdM} m), against ₹${n0(Q1.borrowingsCr)} cr of borrowings and ₹${n0(Q1.leaseCr)} cr of lease liabilities. Net worth was ₹${n0(55.9 + 4221.9)} cr, of which ₹${n0(563.5)} cr is goodwill. **Receivables:** billed DSO rose to 62 days at Mar-2026 (54 a year earlier) because of delayed billing at two clients, then fell back to ${Q1.dso} days in Q1FY27 as the money came in; Screener's debtor days (incl. unbilled) were ${RR('Debtor Days').at(-1)} in FY26. **Hedges:** US$${Q1.hedgesUsdM} m of forward cover at ₹${Q1.hedgeRate} against a spot rate near ₹${Q1.fxEnd}; the hedge book and currency moves produced an FX loss of ₹64.7 cr in FY26 (₹11.8 cr in FY25) inside other income as the rupee fell (AR FY26 note 24).` },
    { pair: [
      { type: 'line', title: 'Debtor days (incl. unbilled): 53-83 since FY21', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments: ₹568 cr (FY19) to ₹2,637 cr (FY26)', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings (mostly lease liabilities)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and investments', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Net fixed assets (incl. right-of-use)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Trade receivables (incl. unbilled)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
    ], source: SRC.co + '; AR FY26.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the CKA Birla group holds 40.4%; foreign investors are down to 12.8%, retail up to 25%',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs down from 23.5% (Mar-2024) to 12.8%; DIIs 22%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter (CKA Birla group): ~40-41% since 2019', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./BSOFT.partA2').statements;

if (require.main === module) {
  require('./BSOFT.val').syncMultiples();
  const B = require('./BSOFT.research');
  const report = { symbol: 'BSOFT', listing: 'NSE: BSOFT · BSE: 532400', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
