// Authoring source for the Vedanta Aluminium Metal (VAML) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated, swapped in and put on the owners'
// basis by VAML.patch.js; FY26 is the only reported year, earlier years are Vedanta's aluminium segment from
// segments.json). Part B (VAML.research.js + part2-6, shared VAML.ctx.js) adds the research chapters. VAML.val.js first
// syncs the volume x US$/t builds and the derived multiples into assumptions.json. Usage: node tools/authoring/VAML.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'VAML', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/VAML.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('VAML: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const SRC = { co: 'VAML Q1FY27 results (re-presented FY26), Screener.in (consolidated), GAM Research estimates FY27-29E', seg: 'Vedanta Ltd investor presentations FY24-FY26 (aluminium segment, pre-demerger); VAML Q1FY27 presentation' };
const MD = JSON.parse(fs.readFileSync(path.join(RD, '..', '..', '..', 'models', 'VAML.json'), 'utf8'));
const netCash = [-MD.annual.netDebt.at(-1), ...MD.forecast.F.treasury].map(Math.round);
const yrs = SG.annual.map(a => a.fy), segVals = f => SG.annual.map(a => a[f]);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Earnings follow LME and cost: EBITDA ₹5.8K cr in FY23, ₹25.5K cr in FY26, a war-lifted ~₹41K cr in FY27E',
  blocks: [
    { p: 'VAML has one reported year of its own: FY26, re-presented in the Q1FY27 results as if the demerger and the BALCO purchase had happened on 1-Apr-2025. Before that, the same assets were Vedanta Ltd\'s aluminium segment, which reported revenue, EBITDA, volumes and costs (not a full P&L). Read together they show how much the business swings: segment EBITDA was ₹5,837 cr in FY23 (hot-metal cost US$2,324/t against LME US$2,481), ₹25,502 cr in FY26 (cost US$1,752, LME US$2,775) and ₹10,499 cr in Q1FY27 alone (cost US$1,698, LME US$3,571 after the Gulf supply shock). Volumes barely moved (2.29 Mt to 2.46 Mt): margin did all the work.' },
    { pair: [
      { type: 'column', title: 'Aluminium segment EBITDA: ₹5.8K cr (FY23) to ₹25.5K cr (FY26)', unit: '₹ crore (company definition)', x: yrs, series: [{ name: 'EBITDA', values: segVals('ebitda'), fmt: 'num' }], labels: 'all', source: SRC.seg },
      { type: 'line', title: 'Cost fell US$570/t in three years while LME rose', unit: 'US$ per tonne', x: yrs, series: [{ name: 'LME aluminium', values: segVals('lme'), fmt: 'num' }, { name: 'Hot-metal cost', values: segVals('cop'), fmt: 'num' }], labels: 'all', source: SRC.seg },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue: ₹66.9K cr in FY26, ~₹88K cr a year in FY27-29E', unit: 'Revenue (₹ crore, Screener basis)', x: 'fin.labels', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 37.6% in FY26, ~46% in FY27-29E on high LME', unit: 'EBITDA margin (%)', x: 'fin.labels', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 60, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'From segment to company: FY23-FY26 and Q1FY27 (₹ crore)', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Aluminium production (kt)', ...SG.annual.map(a => a.kt.toLocaleString('en-IN')), '632'],
      ['Revenue (company)', ...SG.annual.map(a => a.rev.toLocaleString('en-IN')), '21,105'],
      ['EBITDA: Vedanta Aluminium (Jharsuguda, Lanjigarh)', ...SG.annual.map(a => a.vaEbitda.toLocaleString('en-IN')), '7,634'],
      ['EBITDA: BALCO (100%)', ...SG.annual.map(a => a.balcoEbitda.toLocaleString('en-IN')), '2,893'],
      { hl: true, cells: ['**EBITDA (company)**', ...SG.annual.map(a => `**${a.ebitda.toLocaleString('en-IN')}**`), '**10,499**'] },
      ['EBITDA per tonne (US$)', ...SG.annual.map(a => a.usdT.toLocaleString('en-IN')), '1,756'],
      ['Net profit to owners (VAML accounts)', '–', '–', '–', '11,819', '5,629'],
    ], source: SRC.seg + '. FY23-FY25 are pre-demerger segment figures; Vedanta did not publish a segment P&L below EBITDA. FY26 net profit is the re-presented figure after ₹2,334 cr of BALCO minorities.' } },
    { callout: '**Our view:** this is a pure aluminium margin business, and FY27E is a windfall year: the war took LME to US$3,571 in Q1FY27, and we forecast EBITDA of ₹{{F.ebitda.0|num}} cr. Our FY28E (₹{{F.ebitda.1|num}} cr) assumes LME eases to US$3,000 and that about half of the promised US$175-200/t cost cut arrives, with BALCO\'s new potline adding ~180 kt. Earnings then plateau: there is no new capacity in our numbers after FY28.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'The build-out is nearly done: ₹20K cr of ₹27K cr spent; cash now goes to debt and dividends, unless the 3 Mtpa smelter starts',
  blocks: [
    { p: 'VAML\'s current projects were approved at ₹27,203 cr; ₹20,057 cr was spent by Jun-2026: the BALCO smelter and value-added lines (₹10,698 of ₹11,816 cr), the Lanjigarh refinery to 5 Mtpa (₹6,028 of ₹6,585 cr), Jharsuguda value-added capacity (almost done) and the coal and bauxite mines (₹1,712 of ₹7,146 cr, most still to come). Management guides ~₹7,000 cr of capex in FY27 (₹5,000 cr growth, ₹2,000 cr maintenance) and ₹3,500-4,000 cr of growth spend in FY28; we model ₹7,000 / 6,000 / 5,000 cr for FY27-29E. A new 3 Mtpa smelter is "on the drawing board" (at BALCO\'s ~US$2,500/t that is ~US$7.5 bn); it is not in our numbers and would change the cash story completely.' },
    { exhibit: { type: 'table', title: 'Projects in progress (₹ crore, at 30-Jun-2026)', head: ['Project', 'Approved', 'Spent to Jun-26', 'Unspent'], rows: JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8')).projects.map(r => [r[0], r[1].toLocaleString('en-IN'), r[2].toLocaleString('en-IN'), r[3].toLocaleString('en-IN')]), source: 'VAML Q1FY27 presentation (30-Jul-2026). Mines exclude upfront payments.' } },
    { pair: [
      { type: 'column', title: 'Capex falls from ₹7K cr to ₹5K cr a year in our numbers', unit: '₹ crore', x: 'fin.labels', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }, { name: 'Free cash flow', ref: 'fin.fcf', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY26 cash flow not reported for VAML.' },
      { type: 'column', title: 'Dividend per share: ₹8 interim paid; ~₹20-23 a year in our numbers', unit: '₹ per share', x: 'fin.labels', series: [{ name: 'DPS', ref: 'fin.dps', fmt: 'n1' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**The capital question:** return on equity looks spectacular ({{fin.roe.1|pct}} in FY27E) only because the demerger left VAML with a small book (₹{{A.netWorth.0|num}} cr of owners\' equity at Mar-26) and ₹37.7K cr of debt. The real test is what Vedanta does with the cash: management talks of a 3-5% dividend yield (half the group\'s dividends from VAML, much of it going up to Vedanta Resources) and a 3 Mtpa smelter. Both are reasonable; neither is free.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt ₹29.5K cr at Jun-2026 (0.9x EBITDA), falling fast; BALCO is already net cash',
  blocks: [
    { p: 'The demerger allocated debt on 30-Apr-2026 balances: of Vedanta\'s ~US$5.5 bn of net debt, ~US$3.5 bn went to aluminium (management, 29-Apr-2026). Company-basis net debt was ₹33,013 cr at Mar-2026 (Vedanta Aluminium ₹32,116 cr, BALCO ₹897 cr) and ₹29,532 cr at Jun-2026 after ₹5,013 cr of free cash flow in one quarter; BALCO had turned net cash (₹1,167 cr). Gross debt was ₹35.6K cr (89% rupee), cost below 9%, average maturity ~3.5 years; scheduled term repayments are ~₹6,700 cr in FY27 and ~₹4,000 cr in FY28 (CRISIL). All three agencies upgraded VAML to AA+ (Stable) between May and Aug-2026.' },
    { exhibit: { type: 'table', title: 'Balance sheet at Mar-2026 (₹ crore)', head: ['', 'Screener basis (model)', 'Company / note'], rows: [
      ['Owners\' equity', '{{A.netWorth.0|num}}', 'Total equity ₹21,852 cr incl. ₹8,355 cr of non-controlling interest (BALCO)'],
      ['Borrowings', '{{A.borrowings.0|num}}', 'Gross debt ₹37.7K cr (term ₹36.3K cr, working capital ₹1.4K cr)'],
      ['Cash and investments', '{{A.cashAndInvestments.0|num}}', 'Cash and equivalents ₹4.7K cr'],
      ['Net debt', '{{A.netDebt.0|num}}', 'Company ₹33,013 cr (1.3x FY26 EBITDA)'],
      ['Net fixed assets + CWIP', '{{A.fixedAssets.0|num}} + {{A.cwip.0|num}}', 'CWIP after a ₹349 cr write-off in Q4FY26'],
      ['Inventories / trade payables', '{{A.inventories.0|num}} / {{A.payables.0|num}}', 'Inventory ~121 days of sales (Screener)'],
    ], source: 'Screener.in (consolidated, Mar-2026); VAML Q1FY27 results note 9 and presentation (30-Jul-2026)' } },
    { pair: [
      { type: 'column', title: 'Net debt in our model: from ₹32.6K cr (Mar-26) to net cash by FY29E', unit: '₹ crore (net cash; negative = net debt)', x: 'fin.labels', series: [{ name: 'Net cash', values: netCash, fmt: 'num' }], labels: 'all', source: SRC.co + '. FY26 = Screener basis (borrowings less cash and investments).' },
      { type: 'line', title: 'Net debt / EBITDA: 1.3x at Mar-26, 0.9x at Jun-26', unit: 'x (company definition)', x: ['Mar-26', 'Jun-26'], series: [{ name: 'Net debt / EBITDA', values: [1.3, 0.9], fmt: 'x' }], labels: 'all', source: 'VAML Q1FY27 presentation (30-Jul-2026)' },
    ] },
    { callout: '**In the model:** net debt is on Screener\'s basis (₹{{A.netDebt.0|num}} cr at Mar-26). Because our net profit is after BALCO\'s minorities, the forecast cash build is roughly the owners\' share. We have net debt at about ₹16K cr by Mar-27E, ~₹5K cr by Mar-28E and net cash by Mar-29E, after ~₹20-23 a share of dividends a year. Two things could change that: the ₹22,180 cr of convertible debentures issued to Vedanta for BALCO (we assume they were cancelled within the group: the Jun-26 debt and share count exclude them) and the 3 Mtpa smelter.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Vedanta Resources 56.4%, LIC 4.6%, foreign funds 12.6%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoters 56.4% from day one (mirror of Vedanta Ltd)', unit: '% of shares (Jun-2026)', x: ['Promoters', 'FIIs', 'DIIs', 'Public', 'Others'], series: [{ name: 'Holding', values: [56.38, 12.55, 13.9, 16.93, 0.23], fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern via Screener.in (Jun-2026)' },
      { type: 'hbar', title: 'Named holders: Twin Star alone owns 40%', unit: '% of shares', x: ['Twin Star Holdings', 'Vedanta Holdings Mauritius II', 'LIC', 'Vedanta Holdings Mauritius', 'PTC Cables', 'ICICI Pru Multicap', 'Welter Trading'], series: [{ name: 'Holding', values: [40.02, 12.6, 4.55, 2.75, 1.91, 1.82, 0.98], fmt: 'pct' }], labels: 'all', source: 'Statutory listing advertisement (9-Jun-2026)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY26–FY29E (consolidated; net profit after BALCO minorities)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items in actuals)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹, 391.04 cr shares)', fmt: 'n1' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Q3FY26 derived as FY26 less the other three quarters)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const VAL = require('./VAML.val'); VAL.syncBuilds(); VAL.syncVal();
  const B = fs.existsSync(path.join(__dirname, 'VAML.research.js')) ? require('./VAML.research') : null;
  const report = {
    symbol: 'VAML', listing: 'NSE: VAML · BSE: 544780', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
