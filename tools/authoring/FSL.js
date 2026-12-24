// Authoring source for the Firstsource Solutions initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated; FSL.patch.js re-aligns Screener's
// Tax % and payout rows and sets the cover share count to the 69.699 cr in issue). Part B (FSL.research.js + part2-4b,
// shared FSL.ctx.js / FSL.mult.js) adds the research chapters. FSL.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/FSL.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FSL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/FSL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('FSL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2017);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FSL.json'), 'utf8'));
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
const F26 = C.fy26, F25 = C.fy25, Q1 = C.q1fy27, B = C.balanceMar26Mn, cr = mn => mn / 10;
const acq = { FY22: v('acquisitions', 'FY22'), FY25: cr(F25.acquisitionsMn), FY26: cr(F26.acquisitionsMn) };
const acq5 = acq.FY22 + acq.FY25 + acq.FY26;
const bank = cr(B.ltBorrowings + B.stBorrowings), lease = cr(B.leaseNc + B.leaseC), gw = cr(B.goodwill), nw = cr(B.equity);
const ndCo26 = cr(Q1.netDebtMar26Mn), ndCoJun = cr(Q1.netDebtMn);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Eleven years: revenue up three times and profit up nearly three times, with one bad year (FY23) when US mortgages dried up',
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY15'))} cr in FY15 to ₹${n0(v('sales', 'FY26'))} cr in FY26 (${cagr(v('sales', 'FY15'), v('sales', 'FY26'), 11).toFixed(1)}% a year) and net profit from ₹${n0(v('pat', 'FY15'))} cr to ₹${n0(v('pat', 'FY26'))} cr (${cagr(v('pat', 'FY15'), v('pat', 'FY26'), 11).toFixed(1)}% a year); the EBITDA margin rose from ${em('FY15')}% to ${em('FY26')}%. The record has four phases. **FY15-FY20:** slow growth (${cagr(v('sales', 'FY15'), v('sales', 'FY20'), 5).toFixed(1)}% a year) under the RP-Sanjiv Goenka Group; borrowings fell from ₹${n0(v('borrowings', 'FY15'))} cr to ₹${n0(v('borrowings', 'FY19'))} cr by FY19. **FY21-FY22:** fast growth in the pandemic years, helped by acquisitions (₹${n0(v('acquisitions', 'FY21'))} cr and ₹${n0(v('acquisitions', 'FY22'))} cr paid, Screener): revenue +${gr('FY21', 'FY20')}% and +${gr('FY22', 'FY21')}%. **FY23-FY24:** the US mortgage downturn; revenue grew ${gr('FY23', 'FY22')}% and ${gr('FY24', 'FY23')}%, the margin fell to ${em('FY23')}% and profit was flat at ₹${n0(v('pat', 'FY24'))} cr in FY24. **FY25-FY26:** under MD & CEO Ritesh Idnani growth returned: constant-currency growth of ${F25.ccGrowthPct}% and ${F26.ccGrowthPct}% (about 1.5 points of FY26 from acquisitions), US$ revenue crossing US$1bn (US$${F26.usdRevM}m) and EPS of ₹${v('eps', 'FY26')} after ₹${n0(-cr(F26.exceptionalMn))} cr of exceptional charges (₹${n0(cr(F26.patNormalisedMn))} cr of profit before them, the company's normalised figure).` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(v('sales', 'FY15'))} cr (FY15) to ₹${n0(v('sales', 'FY26'))} cr (FY26)`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: `Net profit: flat from FY22 to FY24 at ₹${n0(v('pat', 'FY23'))}-${n0(v('pat', 'FY22'))} cr; ₹${n0(v('pat', 'FY26'))} cr in FY26`, unit: 'Net profit (₹ crore, reported)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E. FY26 is after ₹98 cr of exceptional charges.' },
    ] },
    { pair: [
      { type: 'line', title: `EBITDA margin: ${em('FY22')}% in FY22, ${em('FY23')}% in FY23, ${em('FY26')}% in FY26`, unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'Revenue growth: two boom years, two lean years, two good years', unit: 'Revenue growth (%)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'Revenue growth', ref: 'fin.salesGrowth', fmt: 'pct0' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { callout: `**Our view:** Firstsource is a steady business with lumpy demand. Its two biggest markets, US mortgages and US healthcare payers, have each swung growth by 10-20 points in a year. FY25-26 growth was broad (all four verticals grew), but FY26 and Q1FY27 also brought ₹${n0(-cr(F26.exceptionalMn) - cr(Q1.exceptionalMn))} cr of exceptional charges. We model revenue of ₹{{F.sales.0|num}} cr in FY27E and ₹{{F.sales.2|num}} cr by FY29E.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: ₹${n0(acq5)} cr on acquisitions and ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr of dividends in five years, more than free cash flow, so debt rose`,
  blocks: [
    { p: `Firstsource needs little fixed capital: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue) against operating cash flow of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr. But it rents its delivery centres, so lease payments are a second, larger capex: ₹${n0(cr(F26.leasePaymentsMn))} cr in FY26 (principal and interest), which Screener's cash flow shows under financing. The rest went to two places. **Acquisitions:** ₹${n0(acq.FY22)} cr in FY22 (Screener), ₹${n0(acq.FY25)} cr in FY25 (Ascensos and others) and ₹${n0(acq.FY26)} cr in FY26 (including Pastdue in the UK, for up to GBP22m, and TeleMedik in Puerto Rico), plus ₹${n0(cr(F26.contingentPaidMn))} cr of earn-outs paid in FY26. **Dividends:** ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr over five years (${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}% of operating cash flow); FY26's interim of ₹${F26.dpsInterim} a share cost ₹${n0(cr(F26.dividendDeclaredMn))} cr, ${Math.round(cr(F26.dividendDeclaredMn) / v('pat', 'FY26') * 100)}% of profit. There has been no buyback; an ESOP trust holds ${C.profile.esopTrustSharesCr} cr shares.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 13-17% for a decade (goodwill is two-thirds of capital)', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Acquisitions (FY25-26 from AR FY26)', n0(acq.FY22), '0', '0', n0(acq.FY25), n0(acq.FY26), n0(acq5)],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Dividends as % of cash from operations**', ...Y5.map(l => `**${Math.round(v('dividendsPaid', l) / v('cfo', l) * 100)}%**`), `**${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}%**`] },
      ['Borrowings incl. leases at year-end (Screener)', ...Y5.map(l => n0(v('borrowings', l))), ''],
      ['Cash and investments at year-end (Screener)', ...Y5.map(l => n0(v('cashAndInvestments', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet; AR FY26 cash flow statement (acquisitions FY25-26). Lease payments (₹260 cr in FY26) sit in financing cash flow and are not in this table.' } },
    { callout: `**The capital question:** operating cash flow less capex, lease payments and dividends left little in FY22-26, so acquisitions were paid for with debt: bank borrowings were ₹${n0(bank)} cr at Mar-2026. Management targets 2-2.5 points of growth a year from acquisitions; each one adds goodwill (₹${n0(gw)} cr, ${Math.round(gw / nw * 100)}% of net worth) and earn-outs.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: net debt of ₹${n0(ndCoJun)} cr (company basis, Jun-2026) and goodwill almost equal to net worth`,
  blocks: [
    { p: `At Mar-2026 Firstsource had ₹${n0(bank)} cr of bank borrowings (₹${n0(cr(B.stBorrowings))} cr of it short-term), ₹${n0(lease)} cr of lease liabilities, and ₹${n0(cr(B.cash + B.otherBank + B.currentInv))} cr of cash, bank balances and current investments. The company's net debt (excluding leases) was ₹${n0(ndCo26)} cr at Mar-2026 and ₹${n0(ndCoJun)} cr at Jun-2026, about ${n1(ndCoJun / (cr(F26.ebitdaMn) - cr(F26.leasePaymentsMn)))}x FY26 EBITDA after rent. Screener, which counts leases, shows ₹${n0(v('borrowings', 'FY26'))} cr of borrowings. Three items need attention. **Goodwill** of ₹${n0(gw)} cr (${Math.round(gw / nw * 100)}% of net worth of ₹${n0(nw)} cr) is the auditor's key audit matter, allocated to the healthcare, collections, customer-management and mortgage units. **Receivables** of ₹${n0(cr(B.receivables))} cr at Mar-2026; days of sales outstanding were ${C.q1fy27.dsoDays} days in recent quarters; growth has been partly funded by working capital. **Other financial liabilities** of ₹${n0(cr(B.otherFinLiabNc + B.otherFinLiabC))} cr include acquisition earn-outs; we have not split them out (a data gap).` },
    { pair: [
      { type: 'line', title: 'Debtor days (Screener): rising since FY21', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: `Borrowings incl. leases: ₹${n0(v('borrowings', 'FY22'))} cr (FY22) to ₹${n0(v('borrowings', 'FY26'))} cr (FY26)`, unit: '₹ crore, Screener basis', x: 'A.labels', from: 'FY17', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }, { name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings (bank loans and lease liabilities)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and investments', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Net fixed assets (incl. goodwill, intangibles and right-of-use)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Trade receivables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
      ['Goodwill (AR FY26)', 'n.c.', 'n.c.', 'n.c.', n0(gw)],
    ], source: SRC.co + '; AR FY26 balance sheet. n.c. = not compiled.' } },
  ],
};

const SHR = M.shareholding.rows, last = SHR.FIIs.length - 1;
const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: `Ownership: RPSG Ventures holds ${SHR.Promoters[last]}%; domestic funds went from ${SHR.DIIs[0]}% to ${SHR.DIIs[last]}% in two and a half years`,
  blocks: [
    { pair: [
      { type: 'line', title: `DIIs up from ${SHR.DIIs[0]}% (Dec-23) to ${SHR.DIIs[last]}%; FIIs down from ${SHR.FIIs[0]}% to ${SHR.FIIs[last]}%`, unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: `Promoter (RPSG Ventures, RP-Sanjiv Goenka Group): ${SHR.Promoters[last]}% throughout`, unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./FSL.partA2').statements;

if (require.main === module) {
  require('./FSL.val').syncMultiples();
  const R = require('./FSL.research');
  const report = { symbol: 'FSL', listing: 'NSE: FSL · BSE: 532809', date: '30 September 2026', rating: R.rating, analysts: 'GAM Research — IT Services (BPM)',
    cover: R.cover, sections: R.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: R.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
