// SAGILITY report, part A2: balance sheet & cash, ownership base, annotated statements (reported financials). Called by SAGILITY.js.
const { SRC, RL, RR } = require('./SAGILITY');

module.exports = pa => {
  const X = require('./SAGILITY.ctx');
  const { A, F, M, n0, n1, BM26, Y26, Q1 } = X, { at } = pa;
  const yrs = ['FY23', 'FY24', 'FY25', 'FY26'];
  const balance = {
    id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Goodwill-heavy, nearly debt-free: net cash of ~₹${n0(F.treasury[0])} cr by Mar-27E`,
    blocks: [
      { p: `At Mar-26 Sagility had ₹${n0(BM26.grossCashM / 10)} cr of cash, deposits and liquid funds against ₹${n0((BM26.ncbM + BM26.ncbAccruedM) / 10)} cr of 8% bonds owed to the promoter and ₹${n0(BM26.leasesM / 10)} cr of lease liabilities: net debt of ₹${n0(at('netDebt', 'FY26'))} cr on Screener's basis (₹196 cr on the company's). The bonds go in FY27 (₹150 cr paid on 4-Jul-2026, ₹417 cr due 4-Jan-2027), after which the group has no borrowings. The asset side is dominated by the carve-out: goodwill of ₹${n0(BM26.goodwillM / 10)} cr and acquired intangibles of ₹${n0(BM26.intangiblesM / 10)} cr against equity of ₹${n0(BM26.equityM / 10)} cr. Both are tested for impairment every year; the goodwill grows and shrinks with the rupee because the businesses are in US dollars. Two items to watch: receivables (DSO incl. unbilled rose from 76 to 87 days in FY26, then fell to ${Q1.dsoDays} in Q1FY27) and the hedge book (₹${n0(Math.abs(BM26.derivativeLiabM) / 10)} cr of derivative liabilities at Mar-26, mostly maturing in FY27).` },
      { pair: [
        { type: 'line', title: `Debtor days: ${RR('Debtor Days').at(-1)} in FY26 (Screener)`, unit: 'Debtor days (Screener basis)', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', min: 0, max: 120, source: 'Screener.in; company DSO incl. unbilled 87 days (FY26), 80 days (Jun-26)' },
        { type: 'column', title: 'Net debt: from ₹2,311 cr (FY23) to net cash of ~₹' + n0(F.treasury[2]) + ' cr (FY29E)', unit: '₹ crore; net debt (+) / net cash (−), Screener basis incl. leases', x: [...yrs, ...F.years], series: [{ name: 'Net debt', values: [...yrs.map(y => at('netDebt', y)), ...F.treasury.map(t => -Math.round(t))], fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
      ] },
      { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore; March year-ends)', head: ['', ...yrs.map(y => 'Mar-' + y.slice(2)), 'Mar-27E'], rows: [
        ['Net worth', ...yrs.map(y => n0(at('netWorth', y))), n0(F.netWorth[0])],
        ['Borrowings incl. leases', ...yrs.map(y => n0(at('borrowings', y))), `~${n0(X.ASJ.otherIncomeBuild.leasesEndCr[0])} (leases only)`],
        ['Cash and bank deposits', ...yrs.map(y => n0(at('cash', y))), '–'],
        ['Investments (liquid mutual funds)', ...yrs.map(y => n0(at('investments', y))), '–'],
        { hl: true, cells: ['**Net debt (+) / net cash (−)**', ...yrs.map(y => `**${n0(at('netDebt', y))}**`), `**${n0(-F.treasury[0])}**`] },
        ['Fixed assets incl. goodwill and intangibles', ...yrs.map(y => n0(at('fixedAssets', y))), '–'],
        ['Trade receivables (incl. unbilled in the company\'s DSO)', ...yrs.map(y => n0(at('receivables', y))), '–'],
      ], source: SRC.co + '. Mar-27E: GAM engine (gross cash ~₹' + n0(X.grossEnd[0]) + ' cr after repaying the bonds and paying for CareSeed). Screener\'s FY26 borrowings (₹1,111 cr) = promoter bonds ₹578 cr (incl. accrued interest) + leases ₹533 cr.' } },
    ],
  };
  const SH = M.shareholding?.quarterly || (M.shareholding?.periods ? M.shareholding : { periods: [], rows: {} });
  const shp = SH.periods, shr = k => SH.rows[k] || [];
  const ownershipBase = {
    id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: `Ownership: EQT's vehicle sold from 82.4% to 50.95% in six months; Indian funds took most of it`,
    blocks: [
      { pair: [
        { type: 'line', title: `Since listing: FIIs ${shr('FIIs')[0]}% → ${shr('FIIs').at(-1)}%, DIIs ${shr('DIIs')[0]}% → ${shr('DIIs').at(-1)}%`, unit: '% of shares', x: shp, series: [{ name: 'FIIs', values: shr('FIIs'), fmt: 'pct' }, { name: 'DIIs', values: shr('DIIs'), fmt: 'pct' }, { name: 'Public', values: shr('Public'), fmt: 'pct' }], labels: 'last', source: 'Screener.in shareholding pattern (to Jun-2026)' },
        { type: 'column', title: 'Promoter (Sagility B.V.): 82.39% → 67.38% → 50.95%', unit: 'Promoter holding (%)', x: shp, series: [{ name: 'Promoter', values: shr('Promoters'), fmt: 'pct' }], labels: 'all', min: 0, max: 100, source: 'Screener.in shareholding pattern' },
      ] },
    ],
  };
  const statements = {
    id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
    blocks: [
      { p: 'Consolidated, Screener basis. History starts in FY23: the FY22 column covers only about three months of trading after the January-2022 carve-out and is dropped (SAGILITY.patch.js). Screener\'s EBITDA is after earn-outs and share-based pay (the company\'s "adjusted EBITDA" is before them); a net FX gain sits in other income and a net FX loss in expenses, and Screener nets exceptional items (FY26 ₹33 cr, Q1FY27 ₹15 cr) against other income. Our forecasts keep FX in other income in every year.' },
      { statement: { title: 'Profit & loss, FY23–FY29E', rows: [
        { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
        { key: 'ebitda', name: 'EBITDA (after earn-outs and share-based pay)', hl: true },
        { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
        { key: 'dep', name: 'Depreciation and amortisation (incl. acquired intangibles)', flag: { type: 'pct', th: 20 } },
        { key: 'otherIncome', name: 'Other income (incl. FX; less exceptional items)' },
        { key: 'pbt', name: 'Profit before tax' },
        { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
        { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
        { key: 'cfo', name: 'Cash from operations' },
        { key: 'capex', name: 'Capex (forecasts: incl. right-of-use additions; FY27E incl. CareSeed)' },
      ] } },
      { statement: { quarterly: true, title: 'Quarterly P&L (Q1FY27 = Apr-Jun 2026)', rows: [
        { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
        { key: 'ebitda', name: 'EBITDA' },
        { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
        { key: 'otherIncome', name: 'Other income' },
        { key: 'dep', name: 'Depreciation' },
        { key: 'pat', name: 'Net profit', hl: true },
      ] } },
    ],
  };
  return { balance, ownershipBase, statements };
};
