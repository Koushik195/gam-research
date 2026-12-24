// Authoring source for the Ola Electric initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; in-memory fixes in
// OLAELEC.patch.js). Part B (OLAELEC.research.js + part2-6, shared OLAELEC.ctx.js) adds the research chapters.
// OLAELEC.mult.js first writes the derived multiples into assumptions.json.
// Usage: node tools/authoring/OLAELEC.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'OLAELEC', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/OLAELEC.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('OLAELEC: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research. Mar-2026 balance sheet pro forma for the ₹780 cr QIP of Jun-2026 (see Balance sheet)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue halved twice in two years; losses of ₹8,000 cr since FY19 and still ₹1,800 cr a year',
  blocks: [
    { p: 'Ola Electric went from nothing to India\'s largest e-scooter maker in three years: revenue ₹373 cr in FY22, ₹2,631 cr in FY23 and a peak of ₹5,010 cr in FY24. Then it went into reverse. Revenue fell 10% in FY25 and 50% in FY26 (₹2,253 cr), and the trailing four quarters to Jun-2026 were ₹1,880 cr. Deliveries fell from 3.59 lakh in FY25 to 1.74 lakh in FY26 after a service crisis (10,644 complaints at the consumer regulator), store closures by state transport departments and a collapse in brand trust. The company has never made an operating profit: the EBITDA loss (before other income) was ₹1,266 cr in FY24, ₹1,735 cr in FY25 and ₹978 cr in FY26, and net losses add up to ₹8,159 cr over FY19-FY26.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹5,010 cr in FY24, ₹2,253 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net loss: ₹1,500-2,300 cr every year since FY23', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: −25% at best (FY24), −43% in FY26', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY23', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Material cost fell from 87% to 69% of revenue (Gen-3, PLI)', unit: 'Material cost, % of revenue', x: 'A.labels', from: 'FY23', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: '**Our view:** two things moved in opposite directions. Unit economics improved a lot: gross margin rose from 18% in FY25 to 31% in FY26 (the cheaper Gen-3 platform, in-house motors and packs, PLI incentives and a warranty bill that fell from ₹500+ cr to ₹59 cr). But volume halved, and with 85-90% of operating costs fixed (company), the better gross margin was swamped. FY26\'s EBITDA loss was smaller than FY25\'s only because opex was cut from ~₹840 cr a quarter to ~₹430 cr. Depreciation (₹684 cr) and interest (₹360 cr) on a factory built for ten times today\'s volume add another ₹1,000 cr of cost below EBITDA.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash burn & funding', kicker: 'Capital', title: 'Cash burn: ₹8,000+ cr of free cash flow consumed since FY22; the next raise is already approved',
  blocks: [
    { p: 'Ola Electric has been funded by its founder\'s backers (SoftBank, Tiger, Temasek and others before the IPO), the Aug-2024 IPO (₹5,500 cr of new money at ₹76), debt (₹2,476 cr of borrowings at Mar-2026) and, in Jun-2026, a ₹780 cr QIP at ₹35.86. Free cash flow was −₹1,772 cr in FY22, −₹2,350 cr in FY23, −₹1,845 cr in FY24, −₹3,367 cr in FY25 and −₹1,492 cr in FY26; Q1FY27 was −₹351 cr. The only positive quarter for operating cash flow was Q4FY26 (+₹91 cr), helped by PLI receipts and a ₹515 cr release of inventory as sales collapsed. In Sep-2026 the board approved an enabling resolution for another raise of up to ₹1,500 cr; management also plans separate equity in the cell subsidiary to expand from 6 to 20 GWh.' },
    { pair: [
      { type: 'column', title: 'Operating cash flow: negative every year', unit: '₹ crore', x: 'A.labels', from: 'FY22', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: 'Screener.in; AR FY26' },
      { type: 'column', title: 'Free cash flow: −₹3,367 cr in FY25, −₹1,492 cr in FY26', unit: 'Free cash flow (₹ crore)', x: 'A.labels', from: 'FY22', series: [{ name: 'Free cash flow', ref: 'A.fcf', fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26' },
    ] },
    { callout: '**The capital question:** after the QIP Ola has ~₹2,300 cr of gross cash (pro forma Mar-2026) against ₹2,763 cr of borrowings and leases. On our numbers free cash flow is {{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E, so net debt rises to ~₹{{F.treasury.2|num}} cr by FY29E unless more equity is raised. Our target uses that net debt; if the gap is filled with new shares instead, the value per existing share depends on the issue price. This is the main reason the stock is a bet on volumes recovering fast.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net debt of ~₹460 cr pro forma, rising; ₹5,500 cr of IPO money mostly spent',
  blocks: [
    { p: 'At Mar-2026 Ola held ₹1,554 cr of cash and bank deposits (₹421 cr cash, ₹1,121 cr other bank balances, ₹12 cr deposits in other financial assets; ₹11 cr restricted) against ₹2,476 cr of borrowings (NCDs, term loans and working-capital lines in the vehicle and cell subsidiaries, ₹5,275 cr of which is guaranteed by the parent) and ₹287 cr of leases: net debt ₹1,209 cr. Adding the ₹745 cr raised (net) in the Jun-2026 QIP gives **~₹464 cr pro forma, ~₹1 a share**. Of the IPO\'s ₹5,275 cr net proceeds, ₹4,153 cr was spent by Mar-2026; shareholders approved moving the ₹1,228 cr earmarked for the cell plant to debt repayment, R&D and growth (the cell plant is now debt-funded). Book equity was ₹3,351 cr at Mar-2026 (₹4,096 cr pro forma), ~₹9 a share, after ₹8,159 cr of cumulative losses.' },
    { callout: '**Pro forma note:** the engine has no share-issue line for industrial companies, so we add the QIP (₹780 cr gross, ₹745 cr net of costs) to the Mar-2026 balance sheet (cash and reserves) and count its 21.76 cr shares. Reported Mar-2026 net worth was ₹3,351 cr; shown here as {{A.netWorth.6|num}} cr. Ola publishes balance sheets only half-yearly, so there is no Jun-2026 figure.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26 (pro forma)'], rows: [
      ['Net worth', '{{A.netWorth.3|num}}', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}'],
      ['Borrowings (incl. leases; Mar-24 incl. ₹2,973 cr of preference shares)', '{{A.borrowings.3|num}}', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}'],
      ['Cash and bank balances (pro forma incl. QIP)', '{{A.cash.3|num}}', '{{A.cash.4|num}}', '{{A.cash.5|num}}', '{{A.cash.6|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.3|num}}', '{{A.fixedAssets.4|num}}', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}'],
      ['Capital work in progress (incl. intangibles under development)', '{{A.cwip.3|num}}', '{{A.cwip.4|num}}', '{{A.cwip.5|num}}', '{{A.cwip.6|num}}'],
      ['Inventories', '{{A.inventories.3|num}}', '{{A.inventories.4|num}}', '{{A.inventories.5|num}}', '{{A.inventories.6|num}}'],
      ['Trade payables', '{{A.payables.3|num}}', '{{A.payables.4|num}}', '{{A.payables.5|num}}', '{{A.payables.6|num}}'],
    ], source: SRC.co } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: founder 30%, Indian funds buying the QIP, 19 lakh retail holders',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter stake diluted and sold down; Indian institutions rose to 12%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 14 lakh after the IPO, 19 lakh in Jun-2026', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./OLAELEC.mult').syncMult();
  const B = fs.existsSync(path.join(__dirname, 'OLAELEC.research.js')) ? require('./OLAELEC.research') : null;
  const report = {
    symbol: 'OLAELEC', listing: 'NSE: OLAELEC · BSE: 544225', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Automobiles',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
