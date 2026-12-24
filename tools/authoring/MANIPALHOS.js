// Authoring source for the Manipal Health Enterprises initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated = RHP restated; profit attributable to
// owners, Q3FY26 derived and the Mar-26 balance sheet pro forma for the Aug-2026 IPO: see MANIPALHOS.patch.js).
// Part B (MANIPALHOS.research.js + part2-6, shared MANIPALHOS.ctx.js) adds the research chapters.
// Usage: node tools/authoring/MANIPALHOS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MANIPALHOS', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('MANIPALHOS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const SRC = { co: 'RHP restated consolidated financials (FY24-26), Screener.in (consolidated, post-Ind AS 116), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 5.7x since FY21, mostly through acquisitions; margins slipped as Sahyadri came in',
  blocks: [
    { p: 'Revenue rose from ₹1,813 cr in FY21 (a Covid year) to ₹10,336 cr in FY26. Much of it was bought: Columbia Asia and Vikram (2021), AMRI (Sep-2023), Medica (Jul-2024) and Sahyadri (Oct-2025). Growth was 28% in FY24, 34% in FY25 and 25% in FY26; on a pro forma basis (Sahyadri for the full year in both years) FY26 grew 18%. The EBITDA margin after Ind AS 116 and ESOP cost (Screener basis) was 27% in FY23-24, 25.8% in FY25 and 25.3% in FY26: each acquired network starts below the group average. Profit attributable to shareholders fell from ₹1,065 cr in FY25 (which had a ₹36 cr exceptional gain) to ₹892 cr in FY26, as interest on the ₹5,553 cr of NCDs raised for Sahyadri and ₹74 cr of exceptional costs came in.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,813 cr to ₹10,336 cr in five years', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.co },
      { type: 'column', title: 'Net profit: FY25 peak, then the cost of Sahyadri', unit: 'Net profit attributable to shareholders (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 27% in FY23-24, 25% in FY26', unit: 'EBITDA margin, post-Ind AS 116, after ESOP (%)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 35, source: SRC.co },
      { type: 'hbar', title: 'Where the money goes: other expenses (incl. doctors\' fees) are 40% of revenue', unit: 'FY26 costs and EBITDA, % of revenue', x: ['Medicines and consumables', 'Employees (excl. ESOP)', 'Other expenses (incl. professional fees)', 'EBITDA (company, before ESOP)'], series: [{ name: 'Share', values: [20.5, 14.1, 39.8, 25.6], fmt: 'pct' }], labels: 'all', highlight: 'EBITDA (company, before ESOP)', source: 'Q1FY27 presentation p.19 (FY26 column)' },
    ] },
    { callout: '**Our view:** Manipal is a well-run roll-up. Its own hospitals earn ~25-26% margins and turn beds fast (2.7-day stays), and it has lifted acquired hospitals before (Columbia Asia 30.5% → 33.8% in two years). But the record of reported profit and returns is dominated by what it paid for acquisitions, and FY26-27 carry the most expensive one yet.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Growth bought with acquisitions: ₹10,500 cr of goodwill and intangibles, ROCE down to 12%',
  blocks: [
    { p: 'Over FY24-26 Manipal generated ₹5,037 cr of operating cash (Screener) and spent ₹10,415 cr on investing, most of it on AMRI, Medica and Sahyadri; borrowings and equity issued to sellers and investors covered the gap. By Mar-2026 goodwill was ₹8,121 cr and other intangibles ₹2,406 cr, 42% of total assets (RHP). Screener ROCE fell from 18-19% (FY22-24) to 12% in FY26; the company\'s own ROCE (on its definition) was 21.9%, down from 27.0%. The plan from here is mostly organic: ~₹2,000 cr of capex in FY27 and ~₹4,000 cr over 3-4 years for ~3,000 beds.' },
    { pair: [
      { type: 'column', title: 'Operating cash flow vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 18-19% to 12% as acquisitions were paid for', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in (capital includes goodwill and lease liabilities)' },
    ] },
    { callout: '**The capital question:** after the IPO the balance sheet can fund the plan; the question is returns. On our numbers ROE is {{F.roe.0|pct}} in FY27E and {{F.roe.2|pct}} in FY29E, below the 11.6% cost of equity we use, because ₹8,000 cr of new equity and the goodwill sit in the base. Returns on the next ~3,000 beds (greenfield, at ~₹1.3 cr a bed) should be much higher than on the acquisitions.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & IPO', kicker: 'Balance sheet', title: 'The IPO repaired the balance sheet: net debt from ₹9,865 cr to ₹1,865 cr (incl. leases)',
  blocks: [
    { p: 'At Mar-2026 Manipal had ₹10,553 cr of borrowings (including ₹5,553 cr of NCDs raised to buy Sahyadri) and ₹2,310 cr of lease liabilities, against ₹2,998 cr of cash and mutual funds: net debt ₹7,587 cr excluding leases (2.7x EBITDA) and ₹9,865 cr including them. The ₹8,000 cr fresh issue in Aug-2026 repays the NCDs (management: in Q2FY27) and leaves ~₹2,450 cr of cash, of which ₹574 cr is earmarked to buy out Sahyadri\'s minority shareholders. Pro forma at Mar-26, cash exceeds borrowings by ~₹445 cr excluding leases, and net debt including leases is ₹1,865 cr. Management\'s ~0.9x EBITDA (₹2,777 cr at Jun-26) takes out the NCDs but not the rest of the IPO cash, and comes after ₹900 cr of Q1 capex. Our model starts from that pro forma balance sheet.' },
    { exhibit: { type: 'table', title: 'Balance sheet: Mar-26 reported and pro forma for the IPO (₹ crore)', head: ['', 'Mar-25', 'Mar-26 reported', 'IPO effect', 'Mar-26 pro forma'], rows: [
      ['Equity attributable to owners', '5,847', '8,426', '+8,000', '16,426'],
      ['Borrowings (excl. leases)', '4,767', '10,553', '−5,553 (NCDs)', '5,001'],
      ['Lease liabilities', '1,618', '2,310', '–', '2,310'],
      ['Cash, deposits and mutual funds', '~2,106', '2,998', '+2,447', '5,445'],
      { hl: true, cells: ['**Net debt excl. leases**', '**~2,661**', '**7,555 (company: 7,587)**', '**−8,000**', '**~−445 (net cash)**'] },
      { hl: true, cells: ['**Net debt incl. leases (model basis)**', '**~4,279**', '**9,865**', '**−8,000**', '**1,865**'] },
      ['Goodwill + other intangibles', '3,902', '10,527', '–', '10,527'],
      ['Non-controlling interests (book)', '153', '373', '₹574 cr cash earmarked to buy Sahyadri\'s ~10%', '373'],
    ], source: 'RHP restated balance sheet (Axis Capital IPO note p.13-15); Q1FY27 presentation p.10; Screener.in; GAM Research. Pro forma uses gross proceeds (issue costs not disclosed: gap). The company\'s own net debt figures differ slightly in which investments they count.' } },
    { callout: '**Note:** "net debt ~0.9x" (management) is the Q1 figure with the NCDs taken out; it does not count the extra ~₹2,450 cr of IPO cash, which will be spent on capex and the Sahyadri buyout. Our valuation counts every rupee once: cash in net debt, the Sahyadri buyout in the minorities line.' },
  ],
};

const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Temasek ~44%, the Pai family ~28%, TPG ~9%; free float ~12%', blocks: [] };

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (post-Ind AS, after ESOP)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation (incl. right-of-use)' },
      { key: 'otherIncome', name: 'Other income (net of exceptional items in history)' }, { key: 'interest', name: 'Finance cost (incl. leases)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹; FY26 pro forma on 131.5 cr shares)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Q3FY26 derived)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

const statementNotes = {};
module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'MANIPALHOS.research.js')) ? require('./MANIPALHOS.research') : null;
  const report = {
    symbol: 'MANIPALHOS', listing: 'NSE: MANIPALHOS · BSE: 544847', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Healthcare',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
