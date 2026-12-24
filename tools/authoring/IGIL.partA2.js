// IGIL report, part A2: balance sheet & cash, ownership base, annotated statements (reported financials). Called by IGIL.js.
const { SRC } = require('./IGIL');

module.exports = pa => {
  const X = require('./IGIL.ctx');
  const { A, F, M, n0, n1, BM26 } = X, { at } = pa;
  const yrs = ['Dec23', 'Dec24', 'FY26'], yl = ['Dec-23', 'Dec-24', 'Mar-26'];
  const g = BM26, cr = v => n0(v / 10);
  const balance = {
    id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Net cash of ~₹${n0(X.netCash26)} cr after leases; receivables are the item to watch`,
    blocks: [
      { p: `At Mar-2026 IGI held ₹${cr(g.grossCashMn)} cr of cash and bank deposits (₹${cr(g.cashEquivalentsMn)} cr cash, ₹${cr(g.fdUnder12mMn)} cr deposits under 12 months, ₹${cr(g.fdOver12mNonCurrentMn + g.fdOver12mCurrentMn)} cr deposits over 12 months) against ₹${cr(g.leaseLiabilitiesMn)} cr of lease liabilities and no borrowings. Screener counts only ₹${n0(A.cash[X.b])} cr as cash (deposits over 12 months sit in "other assets"), so we add the ₹${n0(X.ASJ.otherTreasury.base)} cr back. Goodwill is ₹${cr(g.goodwillMn)} cr (mostly the Dec-2024 purchase; AGL added some), against equity of ₹${cr(g.equityMn)} cr. Receivables rose to ₹${n0(A.receivables[X.b])} cr at Mar-2026 (Screener debtor days ${A.debtorDays[X.b]}, from ${A.debtorDays[X.b - 1]} at Dec-2024): with 8-10 growers at 40-50% of revenue, collection terms matter.` },
      { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...yl, 'Mar-27E'], rows: [
        ['Net worth', ...yrs.map(y => n0(at('netWorth', y))), n0(F.netWorth[0])],
        ['Lease liabilities (Screener "borrowings")', ...yrs.map(y => n0(at('borrowings', y))), `~${X.OB.leasesCr}`],
        ['Cash and deposits under 12 months (Screener)', ...yrs.map(y => n0(at('cash', y))), '–'],
        ['Deposits over 12 months (inside other assets)', '–', '237', n0(X.ASJ.otherTreasury.base), '–'],
        { hl: true, cells: ['**Net cash (cash + all deposits − leases)**', '–', '**479**', `**${n0(X.netCash26)}**`, `**${n0(F.treasury[0])}**`] },
        ['Fixed assets incl. goodwill and intangibles', ...yrs.map(y => n0(at('fixedAssets', y))), '–'],
        ['Trade receivables', ...yrs.map(y => n0(at('receivables', y))), '–'],
        ['Debtor days (Screener)', ...yrs.map(y => n0(at('debtorDays', y))), '–'],
      ], source: SRC.co + '. Dec-23 equity is negative (−₹605 cr) because the ₹1,300 cr owed to the promoter for the Belgium/Netherlands groups was recorded as a liability under common-control accounting before the IPO paid it. Dec-24 excludes ₹187 cr of IPO money still in escrow (AR note 10). Mar-27E: GAM engine.' } },
    ],
  };
  const SH = M.shareholding || { periods: [], rows: {} };
  const shp = SH.periods, shr = k => SH.rows[k] || [];
  const ownershipBase = {
    id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Blackstone owns 76.55%: the free float is under a quarter, and the seller is known',
    blocks: [
      { pair: [
        { type: 'line', title: `Since listing: FIIs ${shr('FIIs')[0]}% → ${shr('FIIs').at(-1)}%, DIIs ${shr('DIIs')[0]}% → ${shr('DIIs').at(-1)}%`, unit: '% of shares', x: shp, series: [{ name: 'FIIs', values: shr('FIIs'), fmt: 'pct' }, { name: 'DIIs', values: shr('DIIs'), fmt: 'pct' }, { name: 'Public', values: shr('Public'), fmt: 'pct' }], labels: 'last', source: 'Screener.in shareholding pattern (to Jun-2026). Promoter (Blackstone) unchanged at 76.55%.' },
        { type: 'column', title: `Shareholders: ${n0(shr('No. of Shareholders')[0])} at Dec-24, ${n0(shr('No. of Shareholders').at(-1))} at Jun-26`, unit: 'Number of shareholders', x: shp, series: [{ name: 'Shareholders', values: shr('No. of Shareholders'), fmt: 'num' }], labels: 'ends', source: 'Screener.in shareholding pattern' },
      ] },
    ],
  };
  const statements = {
    id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
    blocks: [
      { p: 'Consolidated, Screener basis, after IGIL.patch.js: Dec23 and Dec24 are calendar years (CY2023, CY2024); FY26 is the twelve months Apr-2025 to Mar-2026 built from the four reported quarters (the audited year ran 15 months, Jan-2025 to Mar-2026: revenue ₹1,598 cr, net profit ₹711 cr). Years before CY2023 covered the India company alone and are left out. FY26 growth rates compare with CY2024, so they span 15 months (+23% revenue); like for like (Apr-Mar) revenue grew ~20%. The FY26 cash-flow line is the 15-month statement. EBITDA excludes other income, as the company reports it.' },
      { statement: { title: 'Profit & loss, CY2023–FY29E', rows: [
        { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
        { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
        { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
        { key: 'dep', name: 'Depreciation and amortisation (incl. right-of-use assets)', flag: { type: 'pct', th: 25 } },
        { key: 'otherIncome', name: 'Other income (mainly interest on deposits)' },
        { key: 'pbt', name: 'Profit before tax' },
        { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
        { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
        { key: 'cfo', name: 'Cash from operations (FY26: 15 months)' },
        { key: 'capex', name: 'Capex (FY26: 15 months)' },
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
  return { balance, ownershipBase, statements, n1 };
};
