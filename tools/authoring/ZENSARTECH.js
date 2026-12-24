// Authoring source for the Zensar Technologies initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated; ZENSARTECH.patch.js puts Net Profit
// on the attributable basis for FY16-FY22 and sets the cover share count to the 22.7494 cr in issue). Part B
// (ZENSARTECH.research.js + part2-4b, shared ZENSARTECH.ctx.js / ZENSARTECH.mult.js) adds the research chapters.
// ZENSARTECH.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/ZENSARTECH.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ZENSARTECH', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/ZENSARTECH.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ZENSARTECH: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2017);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ZENSARTECH.json'), 'utf8'));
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
const F26 = C.fy26, H = C.history, mcap = M.price.last * C.profile.sharesIssuedCr;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Twelve years: revenue doubled, profit nearly tripled, but almost all of the profit gain came from one margin reset in FY24',
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY15'))} cr in FY15 to ₹${n0(v('sales', 'FY26'))} cr in FY26 (${cagr(v('sales', 'FY15'), v('sales', 'FY26'), 11).toFixed(1)}% a year) and profit from ₹${n0(v('pat', 'FY15'))} cr to ₹${n0(v('pat', 'FY26'))} cr. The path had three phases. **FY15-FY21** was bought growth at thin margins: acquisitions of digital agencies (Foolproof, Cynosure, Indigo Slate) helped lift FY19 revenue +${gr('FY19', 'FY18')}%, but the EBITDA margin sat at 12-15% and revenue fell ${Math.abs(gr('FY21', 'FY20'))}% in FY21. **FY22-FY23** was growth without profit: revenue +${gr('FY22', 'FY21')}% and +${gr('FY23', 'FY22')}%, but wage inflation, high attrition and costly subcontractors cut the FY23 EBITDA margin to ${em('FY23')}% and profit to ₹${n0(v('pat', 'FY23'))} cr; the CEO left and Manish Tandon took over on 23-Jan-2023. **FY24-FY26** was profit without growth: the margin jumped to ${em('FY24')}% in FY24 (fewer subcontractors, a leaner pyramid, cost cuts) and profit doubled to ₹${n0(v('pat', 'FY24'))} cr, but USD revenue moved −2.0%, +5.4% and +3.1% (FY24-FY26) while mid-cap peers grew in double digits.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,656 cr (FY15) to ₹5,687 cr (FY26)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'Net profit: doubled in FY24 on the margin reset, flat-to-up since', unit: 'Net profit (₹ crore, attributable)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 11.4% in FY23, 17.8% in FY24, 16.1% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 20, source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'line', title: 'Employee cost: 49% of revenue (FY15) to 64% (FY26) as subcontracting and acquisitions were replaced by own staff', unit: 'Employee cost (% of revenue)', x: 'A.labels', from: 'FY15', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', min: 40, max: 70, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the FY24 margin reset was real and has held for three years (15.5-17.8%), so this is not a margin story any more. It is a growth story that has not started: USD revenue rose 2.1% a year from FY23 to FY26. The FY27 margin dips to {{F.ebitdaMargin.0|pct}} on our numbers while the new mega deal is staffed up; we model {{F.ebitdaMargin.2|pct}} by FY29E, below FY24\'s 17.8%.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: no debt, little capex, a rising dividend and a growing cash pile that waits for an acquisition',
  blocks: [
    { p: `Zensar needs little capital: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue) against operating cash flow of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr. It has no borrowings (the ₹${n0(F26.leaseLiabCr)} cr Screener shows as debt is office leases) and has done no buyback in five years. Dividends rose from ₹${H.dps.FY23} a share (FY23) to ₹${H.dps.FY24} (FY24), ₹${H.dps.FY25} (FY25) and ₹${H.dps.FY26} (FY26, ${F26.payoutPctOfEps}% of EPS); ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr was paid over five years (${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}% of operating cash flow), about half of it to RPG group companies (₹${n0(C.rpg.dividendsToPromotersCr)} cr in FY26 alone). The last sizeable acquisition was BridgeView Life Sciences (Jul-2024, $21.5m incl. an earn-out). The rest piles up: treasury of $${H.treasuryUsdM.FY24}m (Mar-24), $${H.treasuryUsdM.FY25}m (Mar-25) and $${H.treasuryUsdM.FY26}m (₹${n0(F26.treasuryCr)} cr, Mar-26), ~${Math.round(F26.treasuryCr / mcap * 100)}% of the market value at 30-Sep-2026. Management says it wants a scaled acquisition ($150-200m of revenue), not tuck-ins.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 15% in FY23, 21-25% since the margin reset', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex (excl. lease payments)', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Dividends as % of cash from operations**', ...Y5.map(l => `**${Math.round(v('dividendsPaid', l) / v('cfo', l) * 100)}%**`), `**${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}%**`] },
      ['Cash and investments at year-end (Screener; excl. >12-month deposits)', ...Y5.map(l => n0(v('cashAndInvestments', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet; AR FY26 (lease principal paid Rs40.3 cr in FY26, Rs60.4 cr in FY25, not in capex; the employee trust bought Rs56.6 cr of Zensar shares in FY26). Dividends paid in a year are the previous year\'s final plus the current interim.' } },
    { callout: `**The capital question:** ₹${n0(F26.treasuryCr)} cr earning ~6% pre-tax drags ROE down to ~18%. A good acquisition would help growth; an overpriced one would spend the cushion and hurt returns. Until then the dividend and the cash put a floor under the stock: at ₹${M.price.last}, cash is ~₹${Math.round(F26.treasuryCr / C.profile.sharesIssuedCr)} a share.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(F26.treasuryCr)} cr of treasury, no debt; ₹1,004 cr of goodwill and stretching payment terms are the items to watch`,
  blocks: [
    { p: `At Mar-2026 Zensar held ₹${n0(F26.cashCr)} cr of cash, ₹${n0(F26.otherBankCr)} cr of other bank balances, ₹${n0(F26.currentInvCr + F26.nonCurrentInvCr)} cr of investments (liquid funds, government bonds, high-rated debentures) and ₹${n0(F26.ncDepositsCr)} cr of deposits over 12 months: ₹${n0(F26.treasuryCr)} cr ($${F26.treasuryUsdM}m), against ₹${n0(F26.leaseLiabCr)} cr of lease liabilities and no borrowings. Three items deserve attention. **Goodwill** of ₹${n0(F26.goodwillCr)} cr (BFS ₹358 cr, MCS ₹350 cr, HLS ₹174 cr, TMT ₹121 cr) is a fifth of net worth; TMT and HLS are shrinking. **Receivables:** company DSO rose from 68 days (Q3FY25) to 75-78 days, and management now calls 74-79 days 'acceptable' as clients stretch terms. **Software for the mega deal:** ₹${n0(F26.intangibleUnderDevCr)} cr of intangible assets under development, with ₹${n0(F26.capitalCreditorsCr)} cr still owed to the supplier at Mar-26, to be paid in FY27.` },
    { pair: [
      { type: 'line', title: 'Debtor days (Screener, billed only): 55-59 since FY23', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments (excl. >12-month deposits)', unit: '₹ crore, Screener basis', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings (lease liabilities only)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and investments (Screener basis)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Bank deposits over 12 months (AR; in other assets)', 'n.c.', 'n.c.', n0(C.fy25.ncDepositsCr), n0(F26.ncDepositsCr)],
      ['Net fixed assets (incl. goodwill and right-of-use)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Trade receivables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
    ], source: SRC.co + '; AR FY26. n.c. = not compiled.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: RPG group 49.0%; foreign investors cut from 17% to 11% in two and a half years, domestic funds took the shares',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs down from 17% (Dec-23) to 11%; DIIs up from 16% to 22%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter (RPG group): 49% for years', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./ZENSARTECH.partA2').statements;

if (require.main === module) {
  require('./ZENSARTECH.val').syncMultiples();
  const B = require('./ZENSARTECH.research');
  const report = { symbol: 'ZENSARTECH', listing: 'NSE: ZENSARTECH · BSE: 504067', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
