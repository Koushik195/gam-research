// HEXT report, part A2: balance sheet & cash, ownership base, annotated statements (reported financials). Called by HEXT.js.
const { SRC } = require('./HEXT');

module.exports = pa => {
  const X = require('./HEXT.ctx');
  const { A, M, C, n0, n1, b, Q2 } = X, { at } = pa;
  const yrs = ['CY22', 'CY23', 'CY24', 'CY25'], BJ = C.balanceJun26;
  const nc = y => (at('cash', y) || 0) + (at('investments', y) || 0) - at('borrowings', y);
  const balance = {
    id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, a thin ₹460-810 cr of net cash after leases and earn-outs, and receivables that need watching',
    blocks: [
      { p: `Hexaware has no bank debt. Its only "borrowings" are office leases (₹${n0(at('borrowings', 'CY25'))} cr at Dec-25, ₹${n0(BJ.leasesCr)} cr at Jun-26). Against them sit cash, bank balances and mutual funds of ₹${n0(BJ.cashDec25Cr)} cr at Dec-25 and ₹${n0(BJ.cashInclMfCr)} cr at Jun-26 (US$${BJ.cashUsdM} m; much of it held abroad in dollars, which is why the interest earned is only ~3%). The other debt-like item is the earn-outs owed to the sellers of acquired companies: ₹${n0(BJ.earnoutDec25Cr)} cr at Dec-25 and ₹${n0(BJ.earnoutCr)} cr at Jun-26. Net of leases and earn-outs, net cash was ~₹${n0(BJ.cashDec25Cr - at('borrowings', 'CY25') - BJ.earnoutDec25Cr)} cr at Dec-25 and ~₹${n0(BJ.cashInclMfCr - BJ.leasesCr - BJ.earnoutCr)} cr at Jun-26, about 2% of the market value. Goodwill (₹${n0(BJ.goodwillCr)} cr at Jun-26) is 56% of equity, the legacy of Carlyle-era acquisitions. The working-capital line to watch: billed plus unbilled receivables were ₹${n0(BJ.receivablesInclUnbilledCr)} cr at Jun-26 (DSO ${Q2.dsoBilled} billed + ${Q2.dsoUnbilled} unbilled = 78 days, vs 70-75 guided).` },
      { pair: [
        { type: 'line', title: 'Debtor days 56 in CY25 (Screener); 78 days incl. unbilled at Jun-26', unit: 'Debtor days (Screener basis)', x: require('./HEXT').RL, series: [{ name: 'Debtor days', values: require('./HEXT').RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
        { type: 'column', title: 'Cash and funds less lease liabilities', unit: '₹ crore (before earn-outs)', x: yrs, series: [{ name: 'Net cash after leases', values: yrs.map(nc), fmt: 'num' }], labels: 'all', source: SRC.co },
      ] },
      { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore; December year-ends)', head: ['', 'Dec-22', 'Dec-23', 'Dec-24', 'Dec-25', 'Jun-26'], rows: [
        ['Net worth', ...yrs.map(y => n0(at('netWorth', y))), n0(BJ.equityCr)],
        ['Lease liabilities (only "borrowings")', ...yrs.map(y => n0(at('borrowings', y))), n0(BJ.leasesCr)],
        ['Cash, bank and mutual funds', ...yrs.map(y => n0((at('cash', y) || 0) + (at('investments', y) || 0))), n0(BJ.cashInclMfCr)],
        ['Earn-outs payable (contingent consideration)', '–', '–', '412', n0(BJ.earnoutDec25Cr), n0(BJ.earnoutCr)],
        { hl: true, cells: ['**Net cash after leases and earn-outs**', ...yrs.map(y => `**${n0(nc(y) - (y === 'CY24' ? 412 : y === 'CY25' ? BJ.earnoutDec25Cr : 0))}**`), `**${n0(BJ.cashInclMfCr - BJ.leasesCr - BJ.earnoutCr)}**`] },
        ['Net fixed assets incl. goodwill', ...yrs.map(y => n0(at('fixedAssets', y))), '–'],
        ['Trade receivables (billed, Screener)', ...yrs.map(y => n0(at('receivables', y))), '–'],
      ], source: 'Screener.in (December years); Q2CY26 presentation balance sheet (Jun-26); AR CY25 note 29 (earn-outs). Earn-outs before CY24 were small.' } },
    ],
  };
  const SH = M.shareholding?.quarterly || (M.shareholding?.periods ? M.shareholding : { periods: [], rows: {} }), keepSh = SH.periods.map(p => +p.slice(-4) >= 2025);
  const shp = SH.periods.filter((_, i) => keepSh[i]), shr = k => (SH.rows[k] || []).filter((_, i) => keepSh[i]);
  const ownershipBase = {
    id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Carlyle 74.3% (all of it pledged); foreign funds out, Indian funds in',
    blocks: [
      { pair: [
        { type: 'line', title: 'Since the relisting: FIIs 10.6% → 3.2%, DIIs 9.1% → 16.1%', unit: '% of shares', x: shp, series: [{ name: 'FIIs', values: shr('FIIs'), fmt: 'pct' }, { name: 'DIIs', values: shr('DIIs'), fmt: 'pct' }], labels: 'last', source: 'BSE shareholding patterns, Screener.in (Mar-2025 to Jun-2026; the old listing ended Nov-2020)' },
        { type: 'column', title: 'Promoter (CA Magnum / Carlyle): 74.7% → 74.3%, ESOP dilution only', unit: 'Promoter holding (%)', x: shp, series: [{ name: 'Promoter', values: shr('Promoters'), fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding patterns, Screener.in' },
      ] },
    ],
  };
  const statements = {
    id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
    blocks: [
      { p: 'Column labels come from our engine, which was built for March year-ends: **Dec14 ... Dec25 are calendar years CY14 ... CY25**, and quarterly columns use Indian-fiscal names (**Q1FY27 = Apr-Jun 2026 = Hexaware\'s Q2CY26**; Q4FY26 = Jan-Mar 2026 = Q1CY26; Q2FY21 is Jul-Sep 2020, the last quarter before the 2020 delisting). Net profit is attributable; EPS before 2024 is restated to today\'s ₹1 shares. Screener nets exceptional items and earn-out fair-value changes into other income.' },
      { statement: { title: 'Profit & loss, CY14–CY28E (calendar years)', rows: [
        { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 18 }, hl: true },
        { key: 'ebitda', name: 'EBITDA', hl: true },
        { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 120 } },
        { key: 'dep', name: 'Depreciation and amortisation' },
        { key: 'otherIncome', name: 'Other income (incl. earn-out changes and exceptional items in actuals)' },
        { key: 'pbt', name: 'Profit before tax' },
        { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 20 } },
        { key: 'eps', name: 'EPS (₹, on today\'s ₹1 shares)', fmt: 'n2' },
        { key: 'cfo', name: 'Cash from operations' },
        { key: 'capex', name: 'Capex' },
      ] } },
      { statement: { quarterly: true, title: 'Quarterly P&L (Q1FY27 = Apr-Jun 2026 = Q2CY26)', rows: [
        { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
        { key: 'ebitda', name: 'EBITDA' },
        { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
        { key: 'otherIncome', name: 'Other income (incl. earn-out changes, FX, exceptional items)' },
        { key: 'dep', name: 'Depreciation' },
        { key: 'pat', name: 'Net profit (attributable)', hl: true },
      ] } },
    ],
  };
  return { balance, ownershipBase, statements };
};
