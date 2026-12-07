// Authoring source for the Tejas Networks initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no patch needed: no minorities,
// shares 17.77 cr = FY26 loss / EPS). Part B (TEJASNET.research.js + part2-6, shared TEJASNET.ctx.js / ctx2.js) adds the
// research chapters. TEJASNET.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/TEJASNET.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TEJASNET', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(19|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'One customer, one boom, one bust: revenue ₹920 cr (FY23) → ₹8,923 cr (FY25) → ₹1,103 cr (FY26)',
  blocks: [
    { p: 'Before BSNL, Tejas was a ₹400-900 cr optical and access-equipment maker with 18-22% operating margins in FY17-19 and losses in FY20, FY22 and FY23. The BSNL 4G order (₹7,492 cr via TCS, Aug-2023) took revenue to ₹2,471 cr in FY24 and ₹8,923 cr in FY25, 82% of it from TCS, with record profit of ₹447 cr. When the supplies ended, revenue fell 88% to ₹1,103 cr in FY26. Costs did not: gross R&D rose to ₹609 cr, and inventory and warranty provisions (₹170 cr and ₹108 cr) pushed gross profit below zero. EBITDA was −₹682 cr and the net loss ₹909 cr. Q1FY27 improved (revenue ₹402 cr, +99% YoY) but still lost ₹202 cr.' },
    { pair: [
      { type: 'column', title: 'Revenue: the BSNL spike and the cliff', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin: 14% in FY25, −62% in FY26', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -70, max: 30, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Where the FY26 loss came from (₹ crore; % of revenue)', head: ['', 'FY24', 'FY25', 'FY26'], rows: [
      ['Revenue from operations', '2,471', '8,923', '1,103'],
      ['Cost of goods sold (materials, manufacturing, service)', '1,768 (71.6%)', '6,954 (77.9%)', '1,141 (103.4%)'],
      ['  of which inventory and warranty provisions', 'n.d.', '181 (inventory)', '279 (170 + 108)'],
      ['Gross profit', '703 (28.4%)', '1,969 (22.1%)', '−38'],
      ['R&D gross / capitalised / net', '403 / −273 / 130', '557 / −305 / 252', '609 / −330 / 279'],
      ['Selling + G&A + credit losses', '297', '459', '365'],
      { hl: true, cells: ['**EBITDA**', '**275 (11.1%)**', '**1,258 (14.1%)**', '**−682**'] },
      ['Depreciation and amortisation', '182', '353', '403'],
      ['EBIT', '93', '905', '−1,085'],
    ], source: 'AR FY26, Management Discussion and Analysis 6.7-6.8 (consolidated)' } },
    { callout: '**Our view:** Tejas has a fixed-cost base built for a much larger company: ~₹1,100 cr a year of R&D, people, overheads and warranty against ~₹1,600 cr of annualised revenue in Q1FY27. It needs ~₹3,500 cr of revenue at a ~42% contribution margin just to cover depreciation, before interest. BSNL gave it that scale once; nothing else has yet.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capital allocation: R&D is the capex, and most of it is capitalised',
  blocks: [
    { p: 'Tejas outsources manufacturing to EMS partners, so its capex is mostly capitalised product development: ₹273 cr in FY24, ₹305 cr in FY25 and ₹330 cr in FY26 of gross R&D (₹403 / 557 / 609 cr). Add the NEC technology licence (~₹550 cr, "a large part" paid) and intangibles under development reached ₹950 cr at Mar-2026 (₹404 cr a year earlier), a key audit matter. ROCE (Screener) was 4% in FY24, 15% in FY25 and −15% in FY26; over FY22-26 free cash flow totalled about −₹5,100 cr, funded by Tata\'s ₹1,850 cr and ~₹4,100 cr of new borrowings.' },
    { pair: [
      { type: 'column', title: 'Capex above operating cash in every year since FY22', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 15% in the BSNL year, −15% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: -20, max: 20, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** we forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E and net worth falling to ₹{{F.netWorth.2|num}} cr by Mar-2029 without new equity. Management says FY27 R&D will be "tailored to the business outlook". Dividends stopped after ₹2.5 a share for FY25.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: ₹4,478 cr of working capital and ₹4,277 cr of net debt on ~₹1,600 cr of annualised revenue',
  blocks: [
    { p: 'At Mar-2026 Tejas carried inventory of ₹2,438 cr (bought ahead for the BSNL add-on and other radio deals) and trade receivables of ₹3,258 cr, ₹2,800 cr of them from TCS for BSNL, against which TCS had paid a ₹1,336 cr advance (other current liabilities). Payables were only ₹478 cr. Net working capital (company definition) was ₹4,138 cr; borrowings ₹4,035 cr (₹916 cr long-term; the rest working-capital lines and commercial paper, rated [ICRA]A1+ in Jan-2026), cash ₹505 cr, net debt ₹3,531 cr. By Jun-2026 working capital had risen to ₹4,478 cr and net debt to ₹4,277 cr. Net worth fell from ₹3,847 cr to ₹2,931 cr in FY26.' },
    { pair: [
      { type: 'line', title: 'Working-capital days (Screener): 56 in FY25, 211 in FY26', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Working-capital days', values: RR('Working Capital Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings: ₹50 cr (FY23) to ₹4,177 cr (FY26)', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and equivalents (Screener; excl. liquid funds)', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (mostly liquid funds)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets (incl. intangibles)', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['CWIP (mostly intangibles under development)', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
    ], source: SRC.co + '. Mar-26 receivables include ₹2,800 cr from TCS (related party) against a ₹1,336 cr TCS advance; loss allowance ₹207 cr. Contingent liabilities ~₹96 cr (excise, customs, tax, GST).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Tata (Panatone) 53.3%; foreign funds down from 11% to 6%; retail holders doubled',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds sold through the bust; the public bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 1.7 lakh (Dec-23) to 3.4 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 50 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 1000 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 100 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 100 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 80 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./TEJASNET.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'TEJASNET.research.js')) ? require('./TEJASNET.research') : null;
  const report = {
    symbol: 'TEJASNET', listing: 'NSE: TEJASNET · BSE: 540595', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Telecom Equipment',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
