// Bagmane Prime Office REIT report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Very low leverage: net debt about 4% of asset value, rising to about 12% by FY29E as construction is debt-funded',
  blocks: [
    { p: 'At 30-Jun-2026 gross debt was **₹2,300 cr** (₹1,000 cr at the trust, ₹1,300 cr in the SPVs), all floating rate, at an average **7.4%**. In the June quarter the trust raised a ₹1,500 cr lease-rental-discounting loan and drew ₹1,000 cr of it to repay SPV debt. Loan-to-value (net debt ÷ the December-2025 valuation of ₹40,263 cr) was **4%**, which management says is the lowest among listed office REITs. ICRA (30-Jul-2026) and CARE (5-Jun-2026) rate the REIT AAA (Stable). SEBI allows up to 49%.' },
    { p: 'The REIT has not yet published a balance sheet (its first half-yearly accounts are due in November 2026). For the model we built a **pro-forma opening balance sheet**: unit capital of ₹33,922 cr (340 crore units at ₹100 less ₹78 cr of issue costs), debt of ₹2,300 cr, cash of about ₹700 cr (gross less net debt), other assets and liabilities as in the combined accounts at Dec-2025, and the parks as the balancing item (₹{{A.fixedAssets.3|num}} cr, close to the IPO value). Deferred tax at the REIT level is not known and is left out. The model\'s net-cash line reaches ₹{{F.treasury.2|num}} cr by FY29E (negative means net debt), because all ₹3,322 cr of FY27-FY29 capex is borrowed.' },
    { pair: [
      { type: 'column', title: 'Net debt climbs with the building programme', unit: 'Net cash (negative = net debt), ₹ crore; Mar-26 pro-forma; FY27E-29E GAM', x: 'fin.labels', from: 'FY26', series: [{ name: 'Net cash', ref: 'fin.treasury', fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.8; GAM estimates' },
      { type: 'hbar', title: 'Debt at 30-Jun-2026', unit: '₹ crore', x: ['Trust (LRD, 7.4%)', 'SPVs', 'Gross debt', 'Cash (approx.)', 'Net debt (approx.)'], series: [{ name: '₹ cr', values: [1000, 1300, 2300, 700, 1600], fmt: 'num' }], labels: 'all', highlight: 'Net debt (approx.)', source: 'Q1FY27 deck p.8 (gross ₹23 bn; LTV 4% of the Dec-2025 GAV); cash = gross less net, our arithmetic' },
    ] },
    { callout: '**What to watch:** with all debt floating, each 1 percentage point on rates is about ₹23 cr a year on today\'s debt (₹0.07 a unit) and about ₹45 cr by FY29E. Leverage is not a risk at these levels; the question is what the headroom is used for.' },
  ],
};

const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Bagmane sponsor group holds about 83%; free float is about 17%', blocks: [] };

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY23–FY29E (combined portfolio to FY26 pro-forma; REIT from FY27E)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Finance cost', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Profit after tax', hl: true }, { key: 'eps', name: 'Profit per unit (₹; history on 340 crore units, pro-forma)', fmt: 'n2' },
      { key: 'dps', name: 'Distribution per unit (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (statutory, Screener basis; Q1FY27 = 8-May to 30-Jun-2026 only)', rows: [
      { key: 'sales', name: 'Revenue', hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
