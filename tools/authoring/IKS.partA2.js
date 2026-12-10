// IKS report, part A2: balance sheet & cash, ownership base, annotated statements (reported financials). Called by IKS.js.
const { SRC, RL, RR } = require('./IKS');

module.exports = pa => {
  const X = require('./IKS.ctx');
  const { A, F, M, C, n0, n1, b, BM26, Y26, YRS, grossDebt, netDebtExLeases } = X, { at } = pa;
  const yrs = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], ndX = [...yrs, ...YRS], ndV = [...yrs.map(y => at('netDebt', y)), ...F.treasury.map(t => -Math.round(t))];
  const balance = {
    id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Net cash at Mar-26; ~₹${n0(-F.treasury[0])} cr of net debt by Mar-27E after TruBridge`,
    blocks: [
      { p: `At Mar-26 IKS had borrowings of ₹${n0(BM26.totalBorrowingsCr)} cr (a ₹${n0(BM26.termLoanCr)} cr term loan from the Aquity deal at SOFR + 2.25%, plus working-capital lines) and ₹${n0(BM26.leasesCr)} cr of leases, against cash of ₹${n0(BM26.cashCr)} cr and a ₹${n0(BM26.abridgeStakeCr)} cr stake in Abridge, the AI-scribe company (held at fair value; part sold for US$10 m in Aug-2026). The company reports net debt of ₹${n0(BM26.netDebtExLeasesCr)} cr (before leases); on Screener's basis, which counts Abridge and the associate as investments and leases as debt, IKS was net cash ₹${n0(-at('netDebt', 'FY26'))} cr. TruBridge changes the picture: about US$595 m (~₹5,670 cr) of new term debt at close, so we expect gross borrowings of ~₹${n0(grossDebt[0])} cr at Mar-27E (net debt before leases ~₹${n0(netDebtExLeases[0])} cr), falling to ~₹${n0(grossDebt[2])} cr by Mar-29E as free cash repays it. Goodwill and acquired intangibles (₹${n0(Y26.goodwillCr + Y26.intangiblesCr)} cr at Mar-26, ${n0((Y26.goodwillCr + Y26.intangiblesCr) / BM26.equityCr * 100)}% of equity) will roughly quadruple, to ~₹6,500-7,000 cr on our estimate (the purchase-price split was not public by 30-Sep-2026).` },
      { pair: [
        { type: 'line', title: `Debtor days: ${RR('Debtor Days').at(-1)} in FY26 (Screener); 75 in the AR`, unit: 'Debtor days (Screener basis)', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', min: 0, max: 90, source: 'Screener.in; AR FY26 (trade receivable days 74.9)' },
        { type: 'column', title: 'Net debt: Aquity in FY24, repaid by FY26; TruBridge in FY27E', unit: '₹ crore; net debt (+) / net cash (−), Screener basis', x: ndX, series: [{ name: 'Net debt', values: ndV, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E (engine net debt; FY28E-29E ~₹215 cr conservative, see the forecasts chapter)' },
      ] },
      { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore; March year-ends)', head: ['', ...yrs.map(y => 'Mar-' + y.slice(2)), 'Mar-27E'], rows: [
        ['Net worth', ...yrs.map(y => n0(at('netWorth', y))), n0(F.netWorth[0])],
        ['Borrowings incl. leases', ...yrs.map(y => n0(at('borrowings', y))), `~${n0(grossDebt[0] + 210)}`],
        ['Cash and bank', ...yrs.map(y => n0(at('cash', y))), '~450'],
        ['Investments (Abridge, WWMG associate, others)', ...yrs.map(y => n0(at('investments', y))), '~355'],
        { hl: true, cells: ['**Net debt (+) / net cash (−)**', ...yrs.map(y => `**${n0(at('netDebt', y))}**`), `**${n0(-F.treasury[0])}**`] },
        ['Fixed assets incl. goodwill and intangibles', ...yrs.map(y => n0(at('fixedAssets', y))), `~${n0(F.netBlock[0])}`],
        ['Trade receivables', ...yrs.map(y => n0(at('receivables', y))), '–'],
      ], source: SRC.co + '. Mar-27E: GAM engine (TruBridge enterprise value in FY27E capex; cash, investments and leases are our assumptions). Screener\'s FY26 borrowings (₹753 cr) = term loan ₹437 cr + working-capital lines ₹203 cr + leases ₹112 cr.' } },
    ],
  };
  const SH = M.shareholding?.quarterly || (M.shareholding?.periods ? M.shareholding : { periods: [], rows: {} });
  const shp = SH.periods, shr = k => SH.rows[k] || [];
  const ownershipBase = {
    id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Jhunjhunwala family 49%, Sachin Gupta 10%; Indian and foreign funds both buying',
    blocks: [
      { pair: [
        { type: 'line', title: `Since listing: FIIs ${shr('FIIs')[0]}% → ${shr('FIIs').at(-1)}%, DIIs ${shr('DIIs')[0]}% → ${shr('DIIs').at(-1)}%`, unit: '% of shares', x: shp, series: [{ name: 'FIIs', values: shr('FIIs'), fmt: 'pct' }, { name: 'DIIs', values: shr('DIIs'), fmt: 'pct' }, { name: 'Public', values: shr('Public'), fmt: 'pct' }], labels: 'last', source: 'Screener.in shareholding pattern (to Jun-2026)' },
        { type: 'column', title: 'Promoter group: 63.72% every quarter since listing', unit: 'Promoter holding (%)', x: shp, series: [{ name: 'Promoter group', values: shr('Promoters'), fmt: 'pct' }], labels: 'ends', min: 50, max: 70, source: 'Screener.in shareholding pattern' },
      ] },
    ],
  };
  const statements = {
    id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
    blocks: [
      { p: 'Consolidated, Screener basis. History starts in FY20: Screener\'s consolidated page shows only standalone FY15-FY16 and nothing for FY17-FY19, so those columns are dropped (IKS.patch.js). Screener books the share of the WWMG associate\'s loss in expenses, so its EBITDA is slightly below the company\'s; currency gains are in EBITDA, as the company reports them. TruBridge is consolidated from 10-Jul-2026 (FY27E).' },
      { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
        { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
        { key: 'ebitda', name: 'EBITDA', hl: true },
        { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
        { key: 'dep', name: 'Depreciation and amortisation (incl. acquired intangibles)' },
        { key: 'otherIncome', name: 'Other income' },
        { key: 'pbt', name: 'Profit before tax' },
        { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
        { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
        { key: 'cfo', name: 'Cash from operations' },
        { key: 'capex', name: 'Capex (FY27E incl. the TruBridge purchase)' },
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
