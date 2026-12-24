// GIC Re report, part A (continued): ownership charts and annotated statements (insurer KPI rows, GODIGIT pattern).
const qk = f => `(g('R.company.quarterlyKpis') || []).find(q => q.q === g('Q.labels')[i])?.${f} ?? null`;
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Government still owns 77.4% after two offers for sale; domestic funds took most of the last one',
  blocks: [{ pair: [
    { type: 'column', title: 'Government holding: 85.78% to 82.40% (Sep-2024) to 77.40% (Jun-2026)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Government of India', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 70, max: 90, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Domestic institutions rose to 17.7% in the June-2026 offer quarter', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials: what moved, and why',
  blocks: [
    { p: 'Standalone (the reinsurance company; consolidated profit adds the associates, chiefly Agriculture Insurance Company and GIC Housing Finance). Insurance figures are from company disclosures on IGAAP; combined ratio on the company\'s definition (net incurred claims ÷ NEP + commission and expenses ÷ NWP). Net worth here INCLUDES the fair value change account (unrealised gains), the street\'s basis (GICRE.patch.js); the company\'s own net worth excludes it. Highlighted cells moved materially versus the prior period and are explained in the numbered notes. Estimates are GAM Research\'s.' },
    { statement: { title: 'Reinsurance P&L and key ratios, FY21–FY29E', rows: [
      { key: 'gwp', name: 'Gross written premium (₹ cr)', src: 'kpi.gwp', flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'gwpGrowth', name: '  growth %', src: 'kpi.gwpGrowth', fmt: 'pct' },
      { key: 'nep', name: 'Net earned premium (₹ cr)', src: 'kpi.nep' },
      { key: 'lossRatio', name: 'Loss (claims) ratio %', src: 'kpi.lossRatio', fmt: 'pct', flag: { type: 'bps', th: 250 }, inverse: true },
      { key: 'expenseRatio', name: 'Commission and expense ratio %', src: 'kpi.expenseRatio', fmt: 'pct', flag: { type: 'bps', th: 150 }, inverse: true },
      { key: 'combinedRatio', name: 'Combined ratio %', src: 'kpi.combinedRatio', fmt: 'pct', flag: { type: 'bps', th: 250 }, inverse: true, hl: true },
      { key: 'uwResult', name: 'Underwriting result (₹ cr)', src: 'kpi.uwResult' },
      { key: 'investmentIncome', name: 'Investment income (₹ cr)', src: 'kpi.investmentIncome', flag: { type: 'pct', th: 15 } },
      { key: 'aum', name: 'Investments and cash (₹ cr)', src: 'kpi.aum' },
      { key: 'pbt', name: 'Profit before tax (₹ cr)', src: 'fin.pbt' },
      { key: 'pat', name: 'Net profit (₹ cr)', src: 'fin.pat', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'eps', name: 'EPS (₹)', src: 'fin.eps', fmt: 'n2' },
      { key: 'dps', name: 'Dividend per share (₹)', src: 'kpi.dps', fmt: 'n2' },
      { key: 'solvency', name: 'Solvency ratio (x)', src: 'kpi.solvency', fmt: 'n2', flag: { type: 'pct', th: 15 } },
      { key: 'bvps', name: 'Book value per share incl. FVCA (₹)', src: 'fin.bvps', fmt: 'n1' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly reinsurance KPIs, Q1FY26–Q1FY27', rows: [
      { key: 'gwp', name: 'GWP (₹ cr)', fn: qk('gwp'), yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'nep', name: 'NEP (₹ cr)', fn: qk('nep') },
      { key: 'combinedRatio', name: 'Combined ratio %', fn: qk('combinedRatio'), fmt: 'pct', flag: { type: 'bps', th: 250 }, inverse: true, hl: true },
      { key: 'investmentIncome', name: 'Investment income (₹ cr)', fn: qk('investmentIncome') },
      { key: 'pat', name: 'Net profit (₹ cr)', fn: qk('pat'), yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
