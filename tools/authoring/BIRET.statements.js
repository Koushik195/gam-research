// Brookfield India REIT report, part A (continued): ownership base and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Brookfield keeps about 19%; the rest is institutional and retail', blocks: [] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated, ₹ crore. Net profit and EPU are attributable to unitholders (after the partners\' share in G1, Downtown Powai IT/Commercial, G2/K1 and Ecoworld). The North Commercial Portfolio (50%, with GIC) is equity-accounted, so its rent is not in revenue. FY20 (standalone, before listing) and FY21 (about six weeks after listing) are left out. FY26 EPU is restated to the 82.99 cr units in issue after the April-2026 QIP (reported ₹7.29 on 66.0 cr weighted units). "Dividend per unit" is the full distribution per unit (interest, loan repayment, dividend and other), not only the dividend part Screener reports. In forecasts the "net cash" line is net of debt; in actual years it is gross cash and investments.' },
    { statement: { title: 'Profit & loss, FY22–FY29E', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'Operating profit (EBITDA)', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' }, { key: 'otherIncome', name: 'Other income, JV share and (forecasts) less partners\' share' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit attributable to unitholders', hl: true, flag: { type: 'pct', th: 50 } }, { key: 'eps', name: 'EPU (₹)', fmt: 'n1' }, { key: 'dps', name: 'Distribution per unit, DPU (₹)', fmt: 'n2', hl: true },
      { key: 'netWorth', name: 'Unitholders\' equity (book)' }, { key: 'bvps', name: 'Book value per unit (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'treasury', name: 'Cash and investments (actual) / net cash (forecast)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'Operating profit' }, { key: 'opm', name: 'Operating margin %', fmt: 'pct0' }, { key: 'interest', name: 'Finance cost' }, { key: 'pat', name: 'Net profit attributable', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
