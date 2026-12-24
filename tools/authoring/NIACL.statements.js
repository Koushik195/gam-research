// New India Assurance report, part A (continued): ownership charts and annotated statements (standalone, Rs crore).
// Statement rows use the engine's fin block (FY20-FY26 actuals, FY27E-FY29E) and, for insurance lines the engine's history
// does not carry, arrays built here from company.json (FY24-FY26 actuals) and the forecast (fn rows).
const X = require('./NIACL.ctx');
const { K, F } = X;
const r = v => (v == null ? 'null' : Math.round(v * 100) / 100);
const row = (hist, fc) => `[${[null, null, null, null, ...hist, ...fc].map(r).join(',')}][i]`;
const k = f => K.map(x => x[f]);
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government owns 85.44%; the free float is under 15%',
  blocks: [{ pair: [
    { type: 'column', title: 'The government has not sold a share since the 2017 IPO', unit: 'Promoter (President of India) holding, %', x: 'SH.periods', series: [{ name: 'Government', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 100, source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
    { type: 'line', title: 'Domestic institutions own most of the float; foreign funds about 1%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Standalone, Indian GAAP. Net worth is the company\'s: share capital plus reserves and surplus, without the fair value change account (FVCA; unrealised gains on equities, Rs13,878 cr at Mar-26 and Rs16,054 cr at Jun-26). Screener\'s standalone "reserves" include the shareholders\' part of the FVCA; we restate them (NIACL.patch.js). Revenue is Screener\'s total income line (premiums earned plus investment income on policyholders\' funds); the insurance lines below come from the company\'s presentations (FY24-FY26) and our forecasts. FY20-FY23 insurance lines are not shown (we did not source them).' },
    { statement: { title: 'Underwriting, investment income and profit, FY20–FY29E', rows: [
      { section: 'Premiums and underwriting' },
      { key: 'gwp', name: 'Gross written premium (GWP)', fn: row(k('gwp'), F.gwp), hl: true, flag: { type: 'pct', th: 12 } },
      { key: 'nwp', name: 'Net written premium (NWP)', fn: row(k('nwp'), F.nwp) },
      { key: 'nep', name: 'Net earned premium (NEP)', fn: row(k('nep'), F.nep) },
      { key: 'lossRatio', name: 'Claims (loss) ratio, % of NEP', fn: row(k('lossRatio'), F.lossRatio), fmt: 'pct' },
      { key: 'expenseRatio', name: 'Expense ratio, % of NWP', fn: row(k('expenseRatio'), F.expenseRatio), fmt: 'pct' },
      { key: 'combinedRatio', name: 'Combined ratio %', fn: row(k('combinedRatio'), F.combinedRatio), fmt: 'pct', hl: true },
      { key: 'uwResult', name: 'Underwriting result', fn: row(k('uwResult'), F.uwResult) },
      { section: 'Investments and profit' },
      { key: 'investmentIncome', name: 'Investment income (incl. realised gains)', fn: row(k('investmentIncome'), F.investmentIncome), flag: { type: 'pct', th: 25 } },
      { key: 'sales', name: 'Revenue (Screener total income)', flag: { type: 'pct', th: 15 } },
      { key: 'pbt', name: 'Profit before tax', flag: { type: 'pct', th: 40 } },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth (excl. FVCA)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'roe', name: 'ROE %', fmt: 'pct' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly results (Screener standalone; revenue = total income)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'pbt', name: 'Profit before tax' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
