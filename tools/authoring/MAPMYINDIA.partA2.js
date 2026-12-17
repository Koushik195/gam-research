// MAPMYINDIA report, part A2: balance sheet & cash, ownership base, annotated statements (reported financials). Called by MAPMYINDIA.js.
const { SRC, RL, RR } = require('./MAPMYINDIA');

module.exports = pa => {
  const X = require('./MAPMYINDIA.ctx');
  const { A, F, M, n0, n1, Y26, Q1, SG, treasEnd, OB } = X, { at } = pa;
  const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
  const balance = {
    id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `₹${n0(Y26.cashCr.total)} cr of cash and investments and no debt; the item to watch is receivables, up 33% in a flat year`,
    blocks: [
      { p: `At Mar-26 the company held ₹${n0(Y26.cashCr.total)} cr of what it calls cash and cash equivalents including financial instruments: ₹${n1(Y26.cashCr.cashBank)} cr of cash and bank balances, ₹${n1(Y26.cashCr.bondsFdMf)} cr of bonds, deposits and mutual funds, and ₹${n1(Y26.cashCr.strategic)} cr of start-up and strategic investments, which are not cash. By Jun-26 the total was ₹${n1(Q1.cashCr)} cr. Bank debt has been repaid (JM Financial shows no loans at Mar-26); Screener's ₹${n0(at('borrowings', 'FY26'))} cr of borrowings is lease liabilities on our reading. The weak spot is working capital: trade receivables rose from ₹${n0(Y26.receivablesFy25Cr)} cr to ₹${n0(Y26.receivablesCr)} cr in FY26 while revenue grew 2%, debtor days reached ${RR('Debtor Days').at(-1)}, and management says government customers are the majority of the balance. A ₹4 cr government receivable was written off in Q1FY27.` },
      { pair: [
        { type: 'line', title: `Debtor days: ${RR('Debtor Days')[0]} (FY21) to ${RR('Debtor Days').at(-1)} (FY26)`, unit: 'Debtor days (Screener basis)', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', min: 0, max: 160, source: 'Screener.in (consolidated)' },
        { type: 'column', title: `Cash and investments (company basis): ₹${n0(SG.annual.cashCr[0])} cr (Mar-23) to ₹${n0(Q1.cashCr)} cr (Jun-26)`, unit: '₹ crore, incl. strategic stakes', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Cash and investments', values: [...SG.annual.cashCr, Q1.cashCr], fmt: 'num' }], labels: 'all', source: 'Company investor presentations (Q4FY26, Q1FY27)' },
      ] },
      { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore; March year-ends)', head: ['', ...yrs.map(y => 'Mar-' + y.slice(2)), 'Mar-27E'], rows: [
        ['Net worth', ...yrs.map(y => n0(at('netWorth', y))), n0(F.netWorth[0])],
        ['Borrowings incl. leases', ...yrs.map(y => n0(at('borrowings', y))), '~7 (leases)'],
        ['Cash and bank deposits (Screener)', ...yrs.map(y => n0(at('cash', y))), '–'],
        ['Investments: bonds, funds, strategic stakes (Screener)', ...yrs.map(y => n0(at('investments', y))), '–'],
        { hl: true, cells: ['**Net debt (+) / net cash (−), Screener basis**', ...yrs.map(y => `**${n0(at('netDebt', y))}**`), `**${n0(-F.treasury[0])}** (company basis)`] },
        ['Fixed assets incl. capitalised map and software development', ...yrs.map(y => n0(at('fixedAssets', y))), '–'],
        ['Trade receivables', ...yrs.map(y => n0(at('receivables', y))), '–'],
        ['Debtor days', ...RR('Debtor Days').map(String), '–'],
      ], source: SRC.co + `. Mar-27E net cash is on the company's basis: Screener's Mar-26 figure (₹${n0(-at('netDebt', 'FY26'))} cr) plus ~₹84 cr of longer deposits held in other financial assets (AR FY26 note 6), and includes ₹${n0(OB.strategicCr)} cr of strategic stakes. We earn treasury income only on the rest (₹${n0(treasEnd[0])} cr at Mar-26).` } },
    ],
  };
  const SH = M.shareholding?.quarterly || (M.shareholding?.periods ? M.shareholding : { periods: [], rows: {} });
  const shp = SH.periods, shr = k => SH.rows[k] || [];
  const ownershipBase = {
    id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: `The Verma family owns ${shr('Promoters').at(-1)}%, PhonePe 13.7%; foreign funds have almost gone`,
    blocks: [
      { pair: [
        { type: 'line', title: `FIIs ${shr('FIIs')[0]}% → ${shr('FIIs').at(-1)}%, DIIs ${shr('DIIs')[0]}% → ${shr('DIIs').at(-1)}% (${shp[0]} to ${shp.at(-1)})`, unit: '% of shares', x: shp, series: [{ name: 'FIIs', values: shr('FIIs'), fmt: 'pct' }, { name: 'DIIs', values: shr('DIIs'), fmt: 'pct' }], labels: 'last', source: 'Screener.in shareholding pattern (to Jun-2026)' },
        { type: 'column', title: `Shareholders: ${n0(shr('No. of Shareholders')[0])} (${shp[0]}) to ${n0(shr('No. of Shareholders').at(-1))} (${shp.at(-1)})`, unit: 'Number of shareholders', x: shp, series: [{ name: 'Shareholders', values: shr('No. of Shareholders'), fmt: 'num' }], labels: 'ends', source: 'Screener.in shareholding pattern' },
      ] },
    ],
  };
  const statements = {
    id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
    blocks: [
      { p: 'Consolidated, Screener basis. Screener\'s EBITDA is after the share of loss of the Indonesian joint venture and associates (₹6.7 cr in FY26), so it is ~1 point of margin below the company\'s own EBITDA (₹175.5 cr, 37.0% in FY26). Other income is almost all treasury income. FY18 on Screener is the standalone company; the consolidated series starts in FY19. Screener\'s annual tax-rate and payout rows are re-aligned by one year in our patch file.' },
      { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
        { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
        { key: 'ebitda', name: 'EBITDA (Screener basis, after JV losses)', hl: true },
        { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
        { key: 'dep', name: 'Depreciation and amortisation', flag: { type: 'pct', th: 30 } },
        { key: 'otherIncome', name: 'Other income (treasury)' },
        { key: 'pbt', name: 'Profit before tax' },
        { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } },
        { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
        { key: 'cfo', name: 'Cash from operations' },
        { key: 'capex', name: 'Capex (incl. capitalised development)' },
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
