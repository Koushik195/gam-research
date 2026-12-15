// INDGN report, part A2: balance sheet & cash, ownership base, annotated statements (reported financials). Called by INDGN.js.
const { SRC, RL, RR } = require('./INDGN');

module.exports = pa => {
  const X = require('./INDGN.ctx');
  const { A, F, M, n0, n1, BM26, Q1, OB, grossEnd } = X, { at } = pa;
  const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
  const balance = {
    id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Net cash of ~₹${n0(F.treasury[0])} cr by Mar-27E after earn-outs; goodwill over a third of equity`,
    blocks: [
      { p: `At Mar-26 Indegene held ₹${n0(BM26.grossCashCr)} cr of cash, deposits and liquid funds against ₹${n0(BM26.leasesCr)} cr of lease liabilities and ₹${n0(BM26.contingentConsiderationCr)} cr of earn-outs payable for its acquisitions (₹${n0(BM26.ccCurrentCr)} cr due within a year). It has no bank debt. The FY26 deals changed the asset side: goodwill rose to ₹${n0(BM26.goodwillCr)} cr and other intangibles to ₹${n0(BM26.intangiblesCr)} cr, together about half of net worth (₹${n0(at('netWorth', 'FY26'))} cr). Receivables are the working-capital item to watch: DSO was ${X.SG.quarterly.dsoDays.join(' / ')} days over the last five quarters (${Q1.dsoDays} at Jun-26).` },
      { pair: [
        { type: 'line', title: `Debtor days (Screener): ${RR('Debtor Days').at(-1)} in FY26`, unit: 'Debtor days (Screener basis)', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', min: 0, max: 150, source: 'Screener.in; company DSO 63 days (Mar-26), 67 days (Jun-26)' },
        { type: 'column', title: `Gross cash (incl. leases and earn-outs still payable): ~₹${n0(grossEnd[2])} cr by Mar-29E`, unit: '₹ crore', x: ['Mar-26', 'Jun-26', 'Mar-27E', 'Mar-28E', 'Mar-29E'], series: [{ name: 'Gross cash and liquid funds', values: [BM26.grossCashCr, OB.grossCashJun26, ...grossEnd.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company (Mar-26, Jun-26); GAM engine path (net cash + leases + earn-outs not yet paid)' },
      ] },
      { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore; March year-ends)', head: ['', ...yrs.map(y => 'Mar-' + y.slice(2)), 'Mar-27E'], rows: [
        ['Net worth', ...yrs.map(y => n0(at('netWorth', y))), n0(F.netWorth[0])],
        ['Borrowings incl. leases', ...yrs.map(y => n0(at('borrowings', y))), `~${n0(OB.leasesCr)} (leases)`],
        ['Cash and bank deposits', ...yrs.map(y => n0(at('cash', y))), '–'],
        ['Investments (liquid mutual funds)', ...yrs.map(y => n0(at('investments', y))), '–'],
        { hl: true, cells: ['**Net debt (+) / net cash (−), Screener basis**', ...yrs.map(y => `**${n0(at('netDebt', y))}**`), `**${n0(-F.treasury[0])}** (after earn-outs)`] },
        ['Fixed assets incl. goodwill and intangibles', ...yrs.map(y => n0(at('fixedAssets', y))), '–'],
        ['Trade receivables', ...yrs.map(y => n0(at('receivables', y))), '–'],
      ], source: SRC.co + '. Mar-27E: GAM engine net cash after leases and the ₹291 cr of earn-outs (₹57 cr of non-current deposits added); Screener\'s Mar-26 net cash (₹1,338 cr) counts neither the earn-outs nor those deposits.' } },
    ],
  };
  const SH = M.shareholding?.quarterly || (M.shareholding?.periods ? M.shareholding : { periods: [], rows: {} });
  const shp = SH.periods, shr = k => SH.rows[k] || [];
  const ownershipBase = {
    id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'No promoter: executives, a long-time investor and funds; two private-equity holders have sold out since listing',
    blocks: [
      { pair: [
        { type: 'line', title: `Since listing: FIIs ${shr('FIIs')[0]}% → ${shr('FIIs').at(-1)}%, DIIs ${shr('DIIs')[0]}% → ${shr('DIIs').at(-1)}%`, unit: '% of shares', x: shp, series: [{ name: 'FIIs', values: shr('FIIs'), fmt: 'pct' }, { name: 'DIIs', values: shr('DIIs'), fmt: 'pct' }], labels: 'last', source: 'Screener.in shareholding pattern (to Jun-2026). There is no promoter category; executives and Nadathur sit in "public".' },
        { type: 'column', title: `Shareholders: ${n0(shr('No. of Shareholders')[0])} at Jun-24, ${n0(shr('No. of Shareholders').at(-1))} at Jun-26`, unit: 'Number of shareholders', x: shp, series: [{ name: 'Shareholders', values: shr('No. of Shareholders'), fmt: 'num' }], labels: 'ends', source: 'Screener.in shareholding pattern' },
      ] },
    ],
  };
  const statements = {
    id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
    blocks: [
      { p: 'Consolidated, Screener basis. Screener\'s EBITDA leaves out the small "other income" the company includes in its own EBITDA (₹5 cr in Q1FY27), and nets exceptional items against other income (FY26: the ₹20 cr TCPA provision, booked in Q4FY26). FX mark-to-market on hedges not designated for hedge accounting sits in other income. Our forecasts carry no FX or exceptional items. FY19-20 are pre-IPO years (FY20 shows a loss after a ₹102 cr negative other-income line whose cause is not in our sources).' },
      { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
        { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
        { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true },
        { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
        { key: 'dep', name: 'Depreciation and amortisation (incl. acquired intangibles)', flag: { type: 'pct', th: 25 } },
        { key: 'otherIncome', name: 'Other income (incl. FX; less exceptional items)' },
        { key: 'pbt', name: 'Profit before tax' },
        { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
        { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
        { key: 'cfo', name: 'Cash from operations' },
        { key: 'capex', name: 'Capex (forecasts incl. right-of-use additions)' },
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
