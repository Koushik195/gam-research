// Authoring source for the Piramal Finance initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on the
// `lender` engine (src/forecast-lender.js). History is FY25-FY26 only (PIRAMALFIN.patch.js: Screener's earlier
// columns are DHFL / Piramal Capital & Housing Finance, not Piramal Enterprises).
// Part A (this file): chapters built on reported financials (Screener consolidated + company history).
// Part B (PIRAMALFIN.research.js + part2-6, shared PIRAMALFIN.ctx.js) adds the research chapters.
// Usage: node tools/authoring/PIRAMALFIN.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PIRAMALFIN', 'research');
const SRC = { co: 'Screener.in (consolidated, merged basis FY25-FY26); Motilal Oswal and Arihant results updates (Apr and Jul-2026) reproducing company figures; GAM Research', est: 'Screener.in, broker notes; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five years of clean-up, one year of one-offs: FY26 profit of ₹1,506 cr was almost entirely exceptional gains',
  blocks: [
    { p: 'Piramal Enterprises\' lending history has three phases. **FY21-FY22:** a wholesale lender (89% of a ₹48,900 cr book in FY21) buys DHFL out of insolvency (Sep-2021) and becomes half retail. **FY23-FY24:** the real-estate book is provided for and sold down; FY23 profit is dominated by the ₹8,066 cr pharma demerger gain, and FY24 is a loss year (consolidated loss of ₹1,684 cr per Arihant\'s table) after provisions on AIF investments and the legacy book. **FY25-FY26:** a growth book of retail loans and a smaller "Wholesale 2.0" grows ~30% a year; profit is ₹485 cr in FY25 and ₹1,506 cr in FY26, but FY26 is almost all one-off: ₹1,326 cr of Q4 exceptional gains (Piramal Imaging deferred consideration and the Shriram Life stake sale), against which ~₹1,168 cr of legacy provisions and a ₹590 cr property write-off were booked. Before exceptional items FY26 profit was about nil (Motilal Oswal).' },
    { p: 'Our model carries only FY25 and FY26: Screener\'s earlier columns belong to DHFL and to the unlisted subsidiary, not to the listed company\'s shareholders (see the history chapter). That is why the charts start in FY25.' },
    { pair: [
      { type: 'column', title: 'Net profit: FY27E is the first clean year', unit: 'Consolidated net profit (₹ crore); FY26 incl. ₹1,326 cr of exceptional gains', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: single digits to FY28E, ~11% by FY29E', unit: 'Return on average equity (%); tax-free until ~2032', x: 'fin.labels', from: 'FY26', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 15, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income grows with the book', unit: 'Net interest income excl. fees (₹ crore)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Cost-to-income falls as branches fill up', unit: 'Operating expenses ÷ net total income (%)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'Cost-to-income', ref: 'fin.costToIncome', fmt: 'pct' }], labels: 'all', min: 30, max: 80, source: SRC.est },
    ] },
    { callout: '**Our view:** the underlying engine is improving fast (Q1FY27 profit ₹461 cr with no exceptional items, growth-business ROA 1.9%), but the starting ROE is low and will stay low for a while: a ₹28,000 cr equity base built for a wholesale lender is only now being put to work. We forecast PAT of ₹{{F.pat.0|num}} / ₹{{F.pat.1|num}} / ₹{{F.pat.2|num}} cr for FY27-29E and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}, helped by a tax shield that pays no tax until ~2032.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹1.1 lakh crore balance sheet with lots of equity, but less regulatory capital than it looks',
  blocks: [
    { p: 'At Mar-2026 Piramal Finance had ₹1,10,546 cr of assets: ₹98,264 cr of loans and other assets, ₹9,814 cr of investments (including the Shriram General Insurance stake, the Pramerica Life joint venture and AIF units) and ₹2,468 cr of fixed assets and work in progress. It was funded by ₹28,148 cr of equity, ₹79,989 cr of borrowings and ₹2,409 cr of other liabilities. AUM was only 3.6x net worth (Cholamandalam ~7x). But Tier 1 capital was 18.85% in Jun-2026, not the ~26% that equity ÷ AUM suggests: about ₹9,000 cr of the net worth is deducted for regulatory purposes (insurance and other investments, deferred tax assets, upfront income on assigned and co-lent loans; Arihant, Emkay 17-Jul-2026). That gap is why the company raised ₹2,100 cr in an Aug-2026 QIP and approved ₹1,750 cr of promoter warrants in Sep-2026, both at ₹2,110 a share.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26', 'Mar-27E', 'Mar-28E', 'Mar-29E'], rows: [
      ['AUM', '{{fin.aum.0|num}}', '{{fin.aum.1|num}}', '{{F.aum.0|num}}', '{{F.aum.1|num}}', '{{F.aum.2|num}}'],
      ['Shareholders\' equity (net worth)', '{{fin.netWorth.0|num}}', '{{fin.netWorth.1|num}}', '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}', '{{F.netWorth.2|num}}'],
      ['Borrowings', '{{fin.borrowings.0|num}}', '{{fin.borrowings.1|num}}', '{{F.borrowings.0|num}}', '{{F.borrowings.1|num}}', '{{F.borrowings.2|num}}'],
      ['Total assets', '{{fin.totalAssets.0|num}}', '{{fin.totalAssets.1|num}}', '{{F.totalAssets.0|num}}', '{{F.totalAssets.1|num}}', '{{F.totalAssets.2|num}}'],
      ['AUM ÷ net worth (x)', '{{fin.leverage.0|n2}}', '{{fin.leverage.1|n2}}', '{{F.leverage.0|n2}}', '{{F.leverage.1|n2}}', '{{F.leverage.2|n2}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.0|n2}}', '{{fin.debtEquity.1|n2}}', '{{F.debtEquity.0|n2}}', '{{F.debtEquity.1|n2}}', '{{F.debtEquity.2|n2}}'],
    ], source: `${SRC.co}. Mar-27E includes the ₹2,100 cr QIP (Aug-2026); Mar-28E the ₹1,750 cr promoter warrants, assumed fully converted.` } },
    { pair: [
      { type: 'stacked', title: 'Borrowings grow faster than equity: leverage is the ROE lever', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'n1' }], minLabel: 10, source: SRC.est },
      { type: 'column', title: 'AUM ÷ net worth: 3.6x to ~4.6x by FY29E', unit: 'AUM ÷ net worth (x); management target 4.5-5x', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'Leverage', ref: 'fin.leverage', fmt: 'n2' }], labels: 'all', min: 0, max: 6, source: SRC.est },
    ] },
    { callout: '**Read this right:** for a lender, negative operating cash flow is normal while the book grows; what matters is capital. Piramal\'s net worth is large but partly "locked" in investments and deferred tax, so its usable capital is smaller than the headline. Management is comfortable running Tier 1 down to 17-18% and wants leverage of 4.5-5x. In Aug-Sep 2026 it raised ₹2,100 cr through a QIP and approved ₹1,750 cr of promoter warrants, both at ₹2,110 (~1.6x book), which lifts book per share.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Piramal family holds 46%; domestic funds have been buying since the listing',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up from 14.5% to 18.6% since the listing', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (merged company from Sep-2025)' },
      { type: 'column', title: 'Promoter steady at 46.2%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format, merged basis)',
  blocks: [
    { p: 'Screener\'s NBFC layout, rebuilt into a lender income statement, FY25 onwards (the merged company; earlier Screener columns are DHFL / PCHFL). Revenue = interest income + fees and other operating income (assignment gains, insurance and other fees); operating expenses include depreciation (FY26 includes a ₹590 cr write-off of an investment property); "credit losses" = provisions and write-offs as Motilal Oswal reports them. Other income = share of associates and JVs plus non-operating income and exceptional items (FY26: ₹1,326 cr). No tax is charged because of accumulated tax losses.' },
    { statement: { title: 'Lender P&L and balance sheet, FY25–FY29E', rows: [
      { key: 'aum', name: 'AUM (year-end)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'feeIncome', name: 'Fees & other operating income' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Credit losses & provisions', flag: { type: 'pct', th: 30 }, inverse: true },
      { key: 'otherIncome', name: 'Other income incl. associates and exceptional items' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 50 } },
      { key: 'creditCost', name: 'Credit cost (losses ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 50 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout, merged basis)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + credit losses', yoy: true, flag: { type: 'pct', th: 30 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'PIRAMALFIN.research.js')) ? require('./PIRAMALFIN.research') : null;
  const report = {
    symbol: 'PIRAMALFIN', listing: 'NSE: PIRAMALFIN · BSE: 544597', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
