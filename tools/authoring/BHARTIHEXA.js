// Authoring source for the Bharti Hexacom initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone = the whole company; EBITDA = revenue less
// operating expenses, post Ind AS 116). Part B (BHARTIHEXA.research.js + part2-6, shared BHARTIHEXA.ctx.js) adds the research
// chapters. BHARTIHEXA.val.js first syncs the subscriber × ARPU build into the segment drivers and writes the derived
// EV/EBITDA and P/E multiples into assumptions.json. Usage: node tools/authoring/BHARTIHEXA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BHARTIHEXA', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'BHARTIHEXA.json'), 'utf8')).annual;
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SEG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo: sum('cfo', 'FY24', 'FY26'), cx: sum('capex', 'FY24', 'FY26') };
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;
const sg = fy => SEG.annual.find(a => a.fy === fy);
const QN = SEG.quarterly.map(q => q.q), BS = CO.balanceSheet;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 15% a year since FY22 and EBITDA margin from 34% to 52%: a fixed-cost network filling up with higher-paying customers',
  blocks: [
    { p: `Revenue went from ₹${n0(MOD.sales[ix('FY22')])} cr in FY22 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26 while EBITDA (revenue less operating costs, the Screener and broker basis) went from ₹${n0(MOD.ebitda[ix('FY22')])} cr to ₹${n0(MOD.ebitda[ix('FY26')])} cr. Industry tariff increases (the last in Jul-2024) and the move of customers to smartphones did the work: mobile ARPU was ₹204 in Q4FY24 and ₹252 in Q4FY26, while customers grew only ~5% in two years. Because most network costs are fixed, about three-quarters of each extra rupee of revenue reached EBITDA. The company's own EBITDA is higher (₹${n0(sg('FY26').coEbitda)} cr in FY26) because it counts USOF grants and some other income as operating; the difference is ₹130-180 cr a year. Net profit was ₹${n0(MOD.pat[ix('FY24')])} cr in FY24 (after a ₹407 cr exceptional charge), ₹${n0(MOD.pat[ix('FY25')])} cr in FY25 (including a net exceptional gain of ₹213 cr before tax) and ₹${n0(MOD.pat[ix('FY26')])} cr in FY26 (EPS ₹34.66). The losses of FY19-FY21 include large exceptional charges that Screener nets in other income (−₹2,158 cr in FY20, −₹240 cr in FY21).` },
    { pair: [
      { type: 'column', title: 'EBITDA (Screener basis): ₹1,814 cr in FY22, ₹4,890 cr in FY26; our FY27-29E ₹5,580-7,340 cr', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 34% (FY22) → 52% (FY26); 53-57% in our forecasts', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 70, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: losses to FY21, ₹1,733 cr in FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Depreciation and finance cost absorb almost half of EBITDA', unit: '₹ crore, FY26', x: ['EBITDA', 'Depreciation', 'Finance cost', 'Other income', 'Tax', 'Net profit'], series: [{ name: '₹ cr', values: [MOD.ebitda[ix('FY26')], -MOD.dep[ix('FY26')], -MOD.interest[ix('FY26')], MOD.otherIncome[ix('FY26')], -(MOD.pbt[ix('FY26')] - MOD.pat[ix('FY26')]), MOD.pat[ix('FY26')]].map(Math.round), fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** this is a high-margin, high-depreciation business. Depreciation and amortisation (towers, radios, fibre, spectrum and leased sites) was ₹2,213 cr in FY26, 45% of EBITDA. Profit grows much faster than revenue only while ARPU rises; with flat ARPU, cost inflation (energy, wages, tower rentals) would take the margin back.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'The 5G build is done: capex fell from ₹2,024 cr (FY24) to ₹1,521 cr (FY26) and free cash flow now pays the dividend and the debt',
  blocks: [
    { p: `Over FY24-FY26 Hexacom generated ₹${n0(cash.cfo)} cr of operating cash flow and spent ₹${n0(cash.cx)} cr on fixed assets (Screener cash-flow basis; the company's accrual capex was ₹2,024 / 1,473 / 1,521 cr). It also paid ₹1,039 cr towards spectrum in FY25 (the 2024 auction lifted net debt in Sep-24), ₹338 cr as the first AGR instalment (Mar-26) and ₹700 cr of dividends (₹4 a share for FY24 and ₹10 for FY25; the ₹18 for FY26, ₹900 cr, follows the Aug-2026 AGM). The company reports ROCE of 21.9% for FY26 and 25.0% annualised in Q1FY27 (post-tax ROE 26.5% and 24.6%); Screener's pre-tax ROCE is ${RR('ROCE %').slice(-3).join('% / ')}% for FY24-FY26. Capex is now aimed at 5G densification, fibre and homes; segment capex for homes (₹160 cr in Q1FY27) is larger than its EBITDA (₹50 cr).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex (Screener)', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener, pre-tax): from losses to 26-28%', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** with no data-centre or enterprise arm (those sit with the parent), Hexacom has few places to put cash beyond its two circles. That is why the dividend rose to ₹18 and why net debt excluding leases is almost gone. The open item is spectrum: the next auction (TRAI recommendations are out; no date) and renewals could take a large cheque, financed again by deferred payments.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt excluding leases fell from ₹4,557 cr (Mar-24) to ₹960 cr (Jun-26); including leases ₹${n0(BS.jun26.netDebt)} cr, 0.8x EBITDA`,
  blocks: [
    { p: `All of Hexacom's borrowing is now owed to the government: deferred payment liabilities (DPL) of ₹${n0(BS.jun26.dpl)} cr at Jun-26 for spectrum bought in the 2021, 2022 and 2024 auctions and for AGR dues deferred under the 2021 telecom reforms (moratorium; first ₹338 cr instalment paid on 31-Mar-2026). The ₹875 cr of commercial paper and term loans at Mar-25 were repaid in FY26. Lease liabilities (mainly tower and site rentals) were ₹${n0(BS.jun26.leases)} cr. Against these sat ₹${n0(BS.jun26.investments)} cr of current investments (mutual funds) and ₹${n0(BS.jun26.cash)} cr of cash. Net debt including leases was ₹${n0(BS.jun26.netDebt)} cr (0.80x annualised company EBITDA); excluding leases ₹${n0(BS.jun26.netDebtExLease)} cr (0.20x EBITDAaL). Screener's borrowings line (₹${n0(MOD.borrowings[ix('FY26')])} cr at Mar-26) includes both DPL and leases. Contingent liabilities: ₹161 cr of claims plus a ₹458 cr one-time spectrum charge demand under a court stay.` },
    { pair: [
      { type: 'column', title: 'Net debt by quarter, including and excluding leases', unit: '₹ crore', x: QN, series: [{ name: 'Incl. leases', values: SEG.quarterly.map(q => Math.round(q.netDebt)), fmt: 'num' }, { name: 'Excl. leases', values: SEG.quarterly.map(q => Math.round(q.netDebtExLease)), fmt: 'num' }], labels: 'none', source: 'Company quarterly reports (Q1FY25-Q1FY27)' },
      { type: 'line', title: 'Working capital is negative: customers prepay and suppliers wait', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Working capital days', values: RR('Working Capital Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, Screener)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. DPL and leases', ...bi.map(i => tk('borrowings', i))],
      ['Cash', ...bi.map(i => tk('cash', i))],
      ['Investments (mutual funds)', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets incl. spectrum and right-of-use', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress', ...bi.map(i => tk('cwip', i))],
    ], source: SRC.co + '. Company schedule at Mar-26: DPL ₹2,694 cr, leases ₹3,443 cr, investments ₹631 cr, cash ₹33 cr.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Bharti Airtel 70%, the government (TCIL) ~15%, everyone else ~15%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter fixed at 70%; domestic institutions up, foreign investors down', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public incl. TCIL', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: ~1.06 lakh after listing, ~0.89 lakh by Jun-2026', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E (standalone = whole company)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation & amortisation' },
      { key: 'otherIncome', name: 'Other income (Screener nets exceptional items)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const vr = require('./BHARTIHEXA.val').syncVal();
  if (vr.changed && !fs.existsSync(path.join(RD, 'initiation.json'))) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'BHARTIHEXA.research.js')) ? require('./BHARTIHEXA.research') : null;
  const report = {
    symbol: 'BHARTIHEXA', listing: 'NSE: BHARTIHEXA · BSE: 544162', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Telecom',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
