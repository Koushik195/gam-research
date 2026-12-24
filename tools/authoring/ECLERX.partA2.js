// ECLERX report, part A2: balance sheet & cash, ownership base, annotated statements (reported financials). Called by ECLERX.js.
const { SRC, RL, RR } = require('./ECLERX');

module.exports = pa => {
  const X = require('./ECLERX.ctx');
  const { A, F, M, n0, n1, BM26, grossEnd, Q1 } = X, { at } = pa;
  const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], T = BM26;
  const balance = {
    id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `₹${n0(T.treasuryOurBasis)} cr of treasury and no bank debt; receivables of ${RR('Debtor Days').at(-1)} days are the main use of capital`,
    blocks: [
      { p: `At Mar-26 eClerx held ₹${n0(T.treasuryOurBasis)} cr of treasury: cash and bank balances ₹${n0(T.cashAndBank)} cr, investments ₹${n0(T.investmentsCurrent + T.investmentsNonCurrent)} cr (government securities ₹${n0(T.governmentSecurities)} cr, debt mutual funds ₹${n0(T.mutualFunds)} cr) and bank deposits of more than 12 months ₹${n0(T.depositsOver12mNonCurrent + T.depositsOver12mCurrent)} cr that Screener leaves in other assets (the company's own figure is ₹${n0(T.treasuryCompanyBasis)} cr). Against it stood ₹${n0(T.leaseLiabilities)} cr of lease liabilities for its offices; there is no bank debt. Goodwill of ₹${n0(T.goodwill)} cr comes from past acquisitions (CLX Europe, Eclipse Global / Personiv, a customer-operations business and TwoFour), ${n0(T.goodwill / T.netWorth * 100)}% of net worth; it is tested every year and was not impaired. Trade receivables were ₹${n0(T.tradeReceivablesTotal)} cr, of which ₹${n0(T.unbilledReceivables)} cr unbilled (work done, not yet invoiced; the auditor's key audit matter). Hedge contracts carried a ₹${n0(T.derivativeLiability)} cr mark-to-market loss after the rupee fell. At Jun-26 the company reported cash and equivalents of ₹${n0(Q1.cashAndEquivalentsCr)} cr.` },
      { pair: [
        { type: 'line', title: `Debtor days: ${RR('Debtor Days')[0]} in FY21, ${RR('Debtor Days').at(-1)} in FY26`, unit: 'Debtor days (Screener basis)', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', min: 0, max: 120, source: 'Screener.in (consolidated). Company DSO 79 days in Q1FY27.' },
        { type: 'column', title: `Treasury: ₹${n0(T.treasuryOurBasis)} cr (Mar-26) to ~₹${n0(grossEnd[2])} cr by Mar-29E if no buyback`, unit: '₹ crore', x: ['Mar-26', 'Mar-27E', 'Mar-28E', 'Mar-29E'], series: [{ name: 'Treasury', values: [T.treasuryOurBasis, ...grossEnd.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY26 (notes 6, 9, 10); GAM engine path (net cash + leases; ₹1 dividend, no buyback, no acquisition)' },
      ] },
      { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore; March year-ends)', head: ['', ...yrs.map(y => 'Mar-' + y.slice(2)), 'Mar-27E'], rows: [
        ['Net worth', ...yrs.map(y => n0(at('netWorth', y))), n0(F.netWorth[0])],
        ['Borrowings (lease liabilities)', ...yrs.map(y => n0(at('borrowings', y))), `~${n0(T.leaseLiabilities)}`],
        ['Cash and bank balances', ...yrs.map(y => n0(at('cash', y))), '–'],
        ['Investments (government securities, funds)', ...yrs.map(y => n0(at('investments', y))), '–'],
        { hl: true, cells: ['**Net cash (+), Screener basis**', ...yrs.map(y => `**${n0(-at('netDebt', y))}**`), `**${n0(F.treasury[0])}** (engine basis)`] },
        ['Fixed assets incl. right-of-use assets', ...yrs.map(y => n0(at('fixedAssets', y))), '–'],
        ['Trade receivables (billed and unbilled)', ...yrs.map(y => n0(at('receivables', y))), '–'],
      ], source: SRC.co + '. Mar-27E: GAM engine net cash, which adds the ₹249 cr of long deposits Screener leaves in other assets.' } },
    ],
  };
  const SH = M.shareholding?.quarterly || (M.shareholding?.periods ? M.shareholding : { periods: [], rows: {} });
  const shp = SH.periods, shr = k => SH.rows[k] || [];
  const ownershipBase = {
    id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: `The two founders own ${n1(shr('Promoters').at(-1))}%; mutual funds and other domestic institutions hold ${n1(shr('DIIs').at(-1))}%`,
    blocks: [
      { pair: [
        { type: 'line', title: `Institutions: FIIs ${shr('FIIs')[0]}% → ${shr('FIIs').at(-1)}%, DIIs ${shr('DIIs')[0]}% → ${shr('DIIs').at(-1)}%`, unit: '% of shares', x: shp, series: [{ name: 'FIIs', values: shr('FIIs'), fmt: 'pct' }, { name: 'DIIs', values: shr('DIIs'), fmt: 'pct' }], labels: 'last', source: 'Screener.in shareholding pattern (to Jun-2026)' },
        { type: 'column', title: `Shareholders: ${n0(shr('No. of Shareholders')[0])} to ${n0(shr('No. of Shareholders').at(-1))}`, unit: 'Number of shareholders', x: shp, series: [{ name: 'Shareholders', values: shr('No. of Shareholders'), fmt: 'num' }], labels: 'ends', source: 'Screener.in shareholding pattern' },
      ] },
    ],
  };
  const statements = {
    id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
    blocks: [
      { p: 'Consolidated, Screener basis. EBITDA is the company\'s "operating EBITDA" (before forex gains, which sit in other income); the company\'s headline EBITDA and its 24-28% guidance band include them. Finance cost is almost all interest on office leases. EPS and share counts are restated for the 1:1 bonus of March 2026. Minorities are negligible.' },
      { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
        { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
        { key: 'ebitda', name: 'Operating EBITDA (Screener basis)', hl: true },
        { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
        { key: 'dep', name: 'Depreciation and amortisation (incl. right-of-use assets)', flag: { type: 'pct', th: 40 } },
        { key: 'otherIncome', name: 'Other income (treasury income, forex)' },
        { name: 'Finance cost (lease interest)', fn: "i < 12 ? g('A.interest')[i] : g('F.interest')[i - 12]" },
        { key: 'pbt', name: 'Profit before tax' },
        { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
        { key: 'eps', name: 'EPS (₹, bonus-adjusted)', fmt: 'n2' },
        { key: 'cfo', name: 'Cash from operations' },
        { key: 'capex', name: 'Capex' },
      ] } },
      { statement: { quarterly: true, title: 'Quarterly P&L (Q1FY27 = Apr-Jun 2026)', rows: [
        { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
        { key: 'ebitda', name: 'Operating EBITDA' },
        { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
        { key: 'otherIncome', name: 'Other income' },
        { key: 'dep', name: 'Depreciation' },
        { key: 'pat', name: 'Net profit', hl: true },
      ] } },
    ],
  };
  return { balance, ownershipBase, statements };
};
