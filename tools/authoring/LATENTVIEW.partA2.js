// LATENTVIEW report, part A2: balance sheet & cash, ownership base, annotated statements (reported financials). Called by LATENTVIEW.js.
const { SRC, RL, RR } = require('./LATENTVIEW');

module.exports = pa => {
  const X = require('./LATENTVIEW.ctx');
  const { A, F, M, n0, n1, BM26, OB, grossEnd, DP, C } = X, { at } = pa;
  const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], T = BM26.treasury;
  const balance = {
    id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `₹${n0(BM26.treasuryCr)} cr of treasury, no debt; goodwill and intangibles from one acquisition are a fifth of equity`,
    blocks: [
      { p: `At Mar-26 Latent View held ₹${n0(BM26.treasuryCr)} cr of treasury: cash and bank balances ₹${n0(T.cashCr + T.bankBalancesCr)} cr, bonds ₹${n0(T.bondsCr)} cr, government securities ₹${n0(T.governmentSecuritiesCr)} cr, liquid mutual funds ₹${n0(T.mutualFundsCr)} cr and other deposits with accrued interest ₹${n0(T.bankDepositsInOtherAssetsCr + T.accruedOnDepositsCr + T.depositsWithFinancialInstitutionsCr + T.accruedOnInvestmentsCr)} cr. Against it stood ₹${n1(BM26.leasesCr)} cr of lease liabilities and the ₹${n1(BM26.redemptionLiabilityCr)} cr liability to buy the last 20% of Decision Point; there is no bank debt. Goodwill (₹${n0(BM26.goodwillCr)} cr) and other intangibles (₹${n0(BM26.otherIntangiblesCr)} cr), all from Decision Point, are ${n0((BM26.goodwillCr + BM26.otherIntangiblesCr) / BM26.equityOwnersCr * 100)}% of owners' equity (₹${n0(BM26.equityOwnersCr)} cr); the auditors list the goodwill impairment test as a key audit matter. Receivables were ₹${n0(BM26.receivablesCr)} cr, ${RR('Debtor Days').at(-1)} days of revenue.` },
      { pair: [
        { type: 'line', title: `Debtor days: ${RR('Debtor Days')[0]} in FY21, ${RR('Debtor Days').at(-1)} in FY26`, unit: 'Debtor days (Screener basis)', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', min: 0, max: 120, source: 'Screener.in (consolidated)' },
        { type: 'column', title: `Treasury: ₹${n0(BM26.treasuryMar25Cr)} cr (Mar-25) to ~₹${n0(grossEnd[2])} cr by Mar-29E if nothing is paid out`, unit: '₹ crore', x: ['Mar-25', 'Mar-26', 'Mar-27E', 'Mar-28E', 'Mar-29E'], series: [{ name: 'Treasury', values: [BM26.treasuryMar25Cr, BM26.treasuryCr, ...grossEnd.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY26 (Mar-25, Mar-26: investments, cash, bank balances and deposits); GAM engine path (net cash + leases; after paying ₹70 cr for the last 20% of Decision Point and ₹28 cr for Healtheon; no dividend, no further acquisition)' },
      ] },
      { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore; March year-ends)', head: ['', ...yrs.map(y => 'Mar-' + y.slice(2)), 'Mar-27E'], rows: [
        ['Net worth (owners)', ...yrs.map(y => n0(at('netWorth', y))), n0(F.netWorth[0])],
        ['Borrowings (leases)', ...yrs.map(y => n0(at('borrowings', y))), `~${n0(OB.leasesCr)}`],
        ['Cash and bank balances', ...yrs.map(y => n0(at('cash', y))), '–'],
        ['Investments (bonds, government securities, funds)', ...yrs.map(y => n0(at('investments', y))), '–'],
        { hl: true, cells: ['**Net debt (+) / net cash (−), Screener basis**', ...yrs.map(y => `**${n0(at('netDebt', y))}**`), `**${n0(-F.treasury[0])}** (engine basis)`] },
        ['Fixed assets incl. goodwill and intangibles', ...yrs.map(y => n0(at('fixedAssets', y))), '–'],
        ['Trade receivables', ...yrs.map(y => n0(at('receivables', y))), '–'],
      ], source: SRC.co + `. Mar-27E: GAM engine net cash, which adds ₹142 cr of deposits Screener leaves in other assets and deducts leases, the ₹${n1(BM26.redemptionLiabilityCr)} cr Decision Point liability and the ₹${n0(C.healtheon.amountCr)} cr Healtheon investment. Mar-22 cash includes the IPO proceeds.` } },
      { exhibit: { type: 'table', title: 'The Decision Point liability: what is provided and what is claimed (₹ crore)', head: ['Item', 'Amount', 'Per share (₹)'], rows: [
        ['Redemption liability on the balance sheet for the last 20% (Mar-26)', n1(DP.dispute.recognisedCr), n1(DP.dispute.recognisedCr / X.SHARES_ASOF)],
        ['Amount claimed by the selling shareholders', n1(DP.dispute.claimCr), n1(DP.dispute.claimCr / X.SHARES_ASOF)],
        { hl: true, cells: ['**Difference, not provided**', `**${n1(DP.dispute.claimCr - DP.dispute.recognisedCr)}**`, `**${n1(X.claimPs)}**`] },
      ], source: 'AR FY26 note 30b and note 11.4 (published 16-May-2026). The company says its position is supported by an external legal opinion; the auditors drew attention to the matter without modifying their opinion. Our base case uses the amount provided.' } },
    ],
  };
  const SH = M.shareholding?.quarterly || (M.shareholding?.periods ? M.shareholding : { periods: [], rows: {} });
  const shp = SH.periods, shr = k => SH.rows[k] || [];
  const ownershipBase = {
    id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Two founders own 65%; institutions hold under 6% and more than two lakh small shareholders the rest',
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
      { p: 'Consolidated, Screener basis. Net profit and EPS are attributable to owners (after Decision Point\'s minority; LATENTVIEW.patch.js). EBITDA is after Decision Point transaction-related costs (₹5.5 cr in FY25, ₹7.6 cr in FY26, ₹1.9 cr in Q1FY27), which the company adds back in its "adjusted EBITDA". Other income includes forex gains (₹10.1 cr in FY26); our forecasts carry treasury income only. Decision Point is consolidated from 1-Jul-2024. Screener shows FY13-14 and then nothing until FY19; we drop the two early years.' },
      { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
        { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
        { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true },
        { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
        { key: 'dep', name: 'Depreciation and amortisation (incl. acquired intangibles)', flag: { type: 'pct', th: 40 } },
        { key: 'otherIncome', name: 'Other income (treasury income, forex)' },
        { key: 'pbt', name: 'Profit before tax' },
        { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 25 } },
        { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
        { key: 'cfo', name: 'Cash from operations' },
        { key: 'capex', name: 'Capex' },
      ] } },
      { statement: { quarterly: true, title: 'Quarterly P&L (Q1FY27 = Apr-Jun 2026)', rows: [
        { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
        { key: 'ebitda', name: 'EBITDA' },
        { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
        { key: 'otherIncome', name: 'Other income' },
        { key: 'dep', name: 'Depreciation' },
        { key: 'pat', name: 'Net profit (owners)', hl: true },
      ] } },
    ],
  };
  return { balance, ownershipBase, statements };
};
