// Authoring source for the Affle 3i initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated; FY15-17 were standalone and tiny and AFFLE.patch.js drops them, so
// charts start in FY18). AFFLE.patch.js sets the cover share count to the 14.0914 cr in issue at 30-Sep-2026 and drops an
// off-cycle Oct-2026 shareholding column. Part B (AFFLE.research.js + part2-4b, shared AFFLE.ctx.js / AFFLE.mult.js) adds
// the research chapters. AFFLE.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/AFFLE.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AFFLE', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/AFFLE.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('AFFLE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2020 && !/\(S\)/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AFFLE.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const D = JSON.parse(fs.readFileSync(path.join(RD, 'deep.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const gr = (l, p) => ((v('sales', l) / v('sales', p) - 1) * 100).toFixed(1);
const em = l => v('ebitdaMargin', l).toFixed(1);
const F26 = C.fy26, T26 = F26.treasury, CAP = D.capital;
const CF = S.schedules['cash-flow']['Cash from Financing Activity']['Proceeds from shares'] || {};
const shareIn = l => CF[`Mar 20${l.slice(2)}`] || 0, sumIn = Y5.reduce((s, l) => s + shareIn(l), 0);
const gwPctNw = F26.goodwillCr / v('netWorth', 'FY26') * 100, intPctNw = (F26.goodwillCr + F26.otherIntangiblesCr + F26.intangiblesUnderDevCr) / v('netWorth', 'FY26') * 100;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Nine years: revenue 16x through acquisitions and conversions; margins reset to ~20% when the foreign platforms came in, now 22.5%',
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY18'))} cr in FY18 to ₹${n0(v('sales', 'FY26'))} cr in FY26 (${cagr(v('sales', 'FY18'), v('sales', 'FY26'), 8).toFixed(1)}% a year) and profit from ₹${n0(v('pat', 'FY18'))} cr to ₹${n0(v('pat', 'FY26'))} cr. There were three phases. **FY18-FY21** was India-led: revenue +${gr('FY19', 'FY18')}%, +${gr('FY20', 'FY19')}% and +${gr('FY21', 'FY20')}% with EBITDA margins of ${em('FY21')}-${em('FY19')}%, helped by Covid-era app adoption. **FY22-FY24** was the buying phase: Jampp (FY22) and YouAppi (FY24), on top of Mediasmart and Appnext (consolidated from FY21), brought lower-margin developed-market platforms, revenue more than doubled in FY22 (+${gr('FY22', 'FY21')}%) and the margin reset to ${em('FY22')}-${em('FY23')}%. **FY25-FY26** is the organic phase: growth slowed to +${gr('FY25', 'FY24')}% and +${gr('FY26', 'FY25')}%, and the margin rose to ${em('FY26')}% because employee and other costs grew slower than revenue, even as the gross margin (revenue less inventory and data costs) fell from 39.1% to 38.0%. There has been no exceptional item in any year.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹167 cr (FY18) to ₹2,709 cr (FY26)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'Net profit: ₹28 cr (FY18) to ₹455 cr (FY26); never a down year', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 25-28% before the acquisitions, ~20% after, 22.5% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 35, source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'line', title: 'Employee cost: 17% of revenue (FY21) to 9% (FY26): the operating leverage', unit: 'Employee cost (% of revenue)', x: 'A.labels', from: 'FY18', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** Affle has compounded profit every year, but the easy margin gains are behind it. With only 626 employees, people costs are already 9% of revenue; what decides the margin now is the gross margin, which has fallen for two years as Affle pays more for premium inventory and data. We model the EBITDA margin rising to {{F.ebitdaMargin.2|pct}} by FY29E only through fixed-cost leverage, with no gross-margin recovery.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: ~₹${n0(D.acqCashCr.total)} cr spent on acquisitions, ~₹${n0(CAP.qip.grossCr + CAP.preferential.grossCr)} cr raised from shareholders since 2021, no dividend; ₹1,100 cr more coming from the promoter`,
  blocks: [
    { p: `Affle is a buyer of platforms, funded by equity. Since FY20 it has paid ₹${n0(D.acqCashCr.total)} cr in cash for acquisitions (Screener cash flow): Mediasmart (Spain, 2020), Appnext (2020-22), Jampp (2021, US$41.3 m) and YouAppi (2023-24, US$45 m), plus smaller asset deals (RevX, Vizury's commerce business, AdColony in Jun-2026). It raised ₹${n0(CAP.qip.grossCr)} cr in a QIP at ₹5,200 a share (pre-split; May-2021) and ₹${n0(CAP.preferential.grossCr)} cr from Gamnat Pte Ltd at ₹1,085.54 (Nov-2023), and in Jun-2026 issued ${(CAP.warrants.warrants / 1e5).toFixed(0)} lakh warrants to the promoter (Affle Holdings) at ₹1,487: ₹${n0(CAP.warrants.totalCr)} cr, of which 25% (₹${n0(CAP.warrants.upfrontCr)} cr) was paid up front. Of the 2023 money, ₹${n0(CAP.preferential.unusedCr)} cr was still unspent at Jun-2026 and was re-assigned from technology to acquisitions. Capex is mostly capitalised software (₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26, ${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue). No dividend has ever been paid. The result: equity grew from ₹${n0(v('netWorth', 'FY21'))} cr (FY21) to ₹${n0(v('netWorth', 'FY26'))} cr, and ROCE fell from ${RR('ROCE %')[RL.indexOf('FY21')]}% to ${RR('ROCE %').at(-1)}%.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs acquisitions and capex', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Acquisitions', ref: 'A.acquisitions', fmt: 'num' }, { name: 'Capex (mostly software)', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 43% (FY20) to 17% (FY26) as equity and goodwill piled up', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex (incl. capitalised technology)', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Acquisitions', ...Y5.map(l => n0(v('acquisitions', l))), n0(sum('acquisitions', 'FY22', 'FY26'))],
      ['Shares issued (QIP 2021, Gamnat 2023, ESOPs)', ...Y5.map(l => n0(shareIn(l))), n0(sumIn)],
      { hl: true, cells: ['**Cash and bank balances at year-end (Screener basis)**', ...Y5.map(l => `**${n0(v('cashAndInvestments', l))}**`), ''] },
    ], source: 'Screener.in cash flow and balance sheet; AR FY26 (notes 44-46, fund-raise use). Screener cash excludes the Rs421.5 cr of >12-month deposits at Mar-2026 (in other assets).' } },
    { exhibit: { type: 'table', title: 'Money raised and how it was used', head: ['Raise', 'Date', 'Amount', 'Price', 'Status'], wide: [4], rows: [
      ['QIP', 'May-2021', `₹${n0(CAP.qip.grossCr)} cr (net ₹${n0(CAP.qip.netCr)} cr)`, '₹5,200 pre-split (₹1,040 adjusted)', `₹${n0(CAP.qip.usedCr)} cr used (acquisitions, general purposes); ₹${CAP.qip.unusedCr} cr in deposits at Mar-2026`],
      ['Preferential: Gamnat Pte Ltd', 'Nov-2023', `₹${n0(CAP.preferential.grossCr)} cr`, '₹1,085.54', `₹${n0(CAP.preferential.usedCr)} cr used; ₹${n0(CAP.preferential.unusedCr)} cr in USD and INR deposits; ₹447 cr now earmarked for acquisitions (May-2026 postal ballot)`],
      ['Warrants: Affle Holdings (promoter)', 'Jun-2026', `₹${n0(CAP.warrants.totalCr)} cr (₹${n0(CAP.warrants.upfrontCr)} cr paid)`, '₹1,487', `34,964 converted (14-Aug-2026); ${(CAP.warrants.outstanding / 1e5).toFixed(2)} lakh outstanding; balance ₹1,115.25 each within 18 months; ≥75% for acquisitions by Jun-2028`],
    ], source: 'AR FY26; monitoring agency report (11-Aug-2026); postal ballot notice and results (May/Jun-2026); NSE filing 14-Aug-2026' } },
    { callout: '**The capital question:** each raise has been followed by an acquisition that kept growth above 20%, and the AR FY26 impairment test found no need to write down the goodwill. But returns on the growing equity base have fallen to ~14% (ROE), and the next ₹1,100 cr of promoter money plus ~₹450 cr of unspent 2023 money is waiting for a "larger" deal. The quality of that deal will decide more of the value than any quarter\'s results.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(T26.totalCr)} cr of cash and deposits, no real debt; goodwill is ${Math.round(gwPctNw)}% of equity and ₹135 cr sits in an insolvent investee`,
  blocks: [
    { p: `At Mar-2026 Affle held ₹${n0(T26.totalCr)} cr of cash, deposits and liquid funds (₹${n0(T26.cashEqCr)} cr cash and equivalents, of which ₹${n0(T26.currentAccountsCr)} cr in current accounts; ₹${n0(T26.otherBankCr)} cr other bank balances; ₹${n0(T26.depositsOver12mCurrentCr + T26.depositsOver12mNonCurrentCr)} cr of deposits over 12 months; ₹${n0(T26.gsecFundsCr)} cr in G-sec index funds) against ₹${n0(F26.debtCr)} cr of debt and ₹${n0(F26.leaseCr)} cr of leases. By Jun-2026 the pile was ₹${n0(C.q1fy27.treasuryCr)} cr, mainly from the warrant money. Three items deserve attention. **Goodwill** of ₹${n0(F26.goodwillCr)} cr (${Math.round(gwPctNw)}% of equity; ${Math.round(intPctNw)}% with other intangibles and software under development) is tested as one cash-generating unit with 20% long-term growth, 5% terminal growth and an 11.8% discount rate: generous inputs that leave little room to find an impairment. **Bobble:** ₹${n0(F26.investments.bobbleHeldForSaleCr)} cr for a 24.07% stake in Talent Unlimited Online Services, held for sale since May-2024; the company has filed for insolvency and Affle is litigating. **Working capital:** receivables plus contract assets (unbilled revenue) were ₹${n0(F26.receivablesCr + F26.contractAssetsCr)} cr (${F26.dsoDays} days on the company's measure, up from ${F26.dsoDaysFy25}), funded largely by ₹${n0(F26.payablesCr)} cr owed to inventory suppliers.` },
    { pair: [
      { type: 'line', title: 'Debtor days (Screener, trade receivables only): 81 (FY20) to 52 (FY26)', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in (excludes contract assets: the company measure was 96 days in FY26)' },
      { type: 'column', title: 'Cash and bank balances (excl. >12-month deposits)', unit: '₹ crore, Screener basis', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash and bank balances', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings (incl. leases)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash, bank balances and investments (Screener basis)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Net fixed assets (incl. goodwill and intangibles)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['of which goodwill (AR)', 'n.c.', 'n.c.', n0(F26.goodwillFy25Cr), n0(F26.goodwillCr)],
      ['Trade receivables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
    ], source: SRC.co + '; AR FY26 notes 4, 5, 7, 11. n.c. = not compiled. Goodwill rose in FY26 on currency translation (no acquisition).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founder controls 54.9% through two Singapore companies; domestic funds have replaced foreign ones',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs and DIIs: domestic funds up to ~19% by Jun-2026', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group: 56.9% (Mar-2024) to 54.9% after a Jun-2024 sale', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./AFFLE.partA2').statements;

if (require.main === module) {
  require('./AFFLE.val').syncMultiples();
  const B = require('./AFFLE.research');
  const report = { symbol: 'AFFLE', listing: 'NSE: AFFLE · BSE: 542752', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Internet & Ad-tech',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
