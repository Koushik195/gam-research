// Authoring source for the Maharashtra Seamless initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; MAHSEAMLES.patch.js re-aligns Tax % / payout).
// Part B (MAHSEAMLES.research.js + part2-6, shared MAHSEAMLES.ctx.js / ctx2.js) adds the research chapters.
// MAHSEAMLES.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/MAHSEAMLES.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MAHSEAMLES', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(19|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A cyclical past its peak: operating EBITDA ₹1,199 cr (FY24) to ₹669 cr (FY26), while other income rose to ₹383 cr',
  blocks: [
    { p: 'Revenue more than doubled from ₹2,308 cr (FY21) to ₹5,716 cr (FY23) as the Telangana mill bought in 2020 ramped up and steel and pipe prices rose, then slipped to ₹5,404 cr, ₹5,269 cr and ₹4,674 cr (FY26) as realisations fell. Operating EBITDA (before other income) peaked at ₹1,199 cr (22% of revenue) in FY24 and fell to ₹908 cr (17%) and ₹669 cr (14%). Tonnes sold did not fall much (seamless 399 kt, 442 kt, 419 kt in FY24-26): the fall is price and mix. Seamless EBITDA per tonne went from ₹25,931 to ₹12,591. Net profit fell less (₹952 cr to ₹701 cr) because other income, mostly gains on the treasury, rose from ₹142 cr to ₹383 cr. In FY26 other income was 41% of pre-tax profit; in Q1FY27 it was 54%.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹5,716 cr (FY23) to ₹4,674 cr (FY26)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin: 22% in FY24, 14% in FY26 (16% in Q1FY27)', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 26, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Where FY26 profit came from (₹ crore, standalone segment note)', head: ['Segment', 'External revenue', 'Segment result (after depreciation)', 'Company EBITDA', 'Segment assets'], rows: [
      ['Steel pipes and tubes (seamless ₹527 cr + ERW ₹62 cr of EBITDA)', '4,615', '526', '589', '2,889'],
      ['Power (50 MW solar, 7 MW wind; mostly captive)', '25 (+55 internal)', '58', '70', '238'],
      ['Rig (Jindal Explorer)', '31', '−9', '25', '683'],
      ['Others: treasury and other income', '387', '387', '–', '3,905'],
      { hl: true, cells: ['**Total (standalone, before finance cost and exceptional item)**', '**5,059**', '**962**', '**684**', '**7,714**'] },
    ], source: 'Annual Report FY26, note 2.37 (segment information); Q1FY27 presentation slide 9 (EBITDA mix). Consolidated revenue is ₹4,674 cr and profit ₹701 cr (standalone ₹718 cr): the difference is mainly the ₹13.6 cr share of loss of the Jindal Pipes (Singapore) associate.' } },
    { callout: '**Our view:** read two profit statements, not one. The mills earned ₹589 cr of EBITDA in FY26 on ₹2,889 cr of assets; the treasury earned ₹387 cr on ₹3,905 cr; the rig lost money after depreciation on ₹683 cr of assets. Half the balance sheet is a fund portfolio, and its gains now decide whether a quarter looks good.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns: ROCE from 23% (FY24) to 14% (FY26); the cash is kept, not paid out',
  blocks: [
    { p: 'Maharashtra Seamless has spent little on its plants: ₹8-32 cr a year in FY21-25 and ~₹170 cr in FY26 (including ₹88 cr to refurbish the rig). Operating cash flow of ₹912 cr, ₹1,041 cr, ₹610 cr and ₹933 cr in FY23-26 went first to repaying ₹709 cr of debt and then into the treasury. The dividend has been ₹10 a share (₹134 cr) for three years: 14%, 17% and 19% of profit. A ₹852 cr capex plan (Telangana finishing line, hot-mill upgrade, cold-drawn and OCTG lines, captive solar) has been on the slides for years; ₹89 cr had been paid on the Telangana line by August 2026 and the ₹350 cr hot-mill upgrade has not started. Management says it is "conserving cash" for distressed acquisitions and sees "no cap" on the cash it holds (29-Jan-2026).' },
    { pair: [
      { type: 'column', title: 'Operating cash flow dwarfs capex; the rest piles up', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY20 is the year United Seamless Tubulaar (Telangana) was consolidated.' },
      { type: 'line', title: 'ROCE (Screener basis): 23% in FY24, 14% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** we forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E, below a ~12.5% cost of equity, because net cash and investments rise to ₹{{F.treasury.2|num}} cr by FY29E in our model and earn a fund return. The mills themselves earn well on their small asset base. A buyback or a large special dividend would lift returns at once; management has given no sign of either.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ₹3,838 cr at Jun-2026: 90% in mutual funds, marked to market every quarter',
  blocks: [
    { p: 'At 30-Jun-2026 the company held ₹3,848 cr of liquid investments against ₹10 cr of debt: mutual funds ₹3,462 cr, bonds and NCDs ₹303 cr, deposits ₹24 cr and cash ₹59 cr (₹2,630 cr in all at Mar-2025; ₹3,860 cr at Mar-2026). Bonds were cut from ₹638 cr to ₹303 cr and the money moved into funds. The presentation says the funds are equity schemes (large-cap, multi-cap, index, hybrid) and "other" schemes (bond funds, gold and silver) plus liquid schemes; management would not give the split ("it is not required", 29-Jan-2026). The gains run through profit: other income was ₹160 cr, ₹76 cr, ₹200 cr, −₹51 cr and ₹174 cr in the five quarters to Q1FY27. Working capital is heavy for the size (inventory 140 days, receivables 44 days) because steel is bought against each order. There are no corporate guarantees and no loans to unrelated parties.' },
    { pair: [
      { type: 'line', title: 'Working-capital days (Screener): 116 in FY26, 137 in FY24', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Working-capital days', values: RR('Working Capital Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Investments: ₹646 cr (FY22) to ₹3,821 cr (FY26); borrowings to nil', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }, { name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Investments (mutual funds, bonds; incl. ₹40 cr associate)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Cash and bank (Screener)', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade payables', '{{A.payables.8|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Contingent items (AR FY26 notes 2.28, 2.30): letters of credit ₹283 cr; bank guarantees ₹263 cr; income-tax demands under appeal ₹117 cr; capital commitments ₹45 cr.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoter group 70.28%, institutions 13.56% at Jun-2026; the group\'s stake has crept up every year',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters 67.9% (Dec-23) to 70.3% (Jun-26); foreign funds ~10%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 1.29 lakh (Dec-24) to 0.83 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (treasury gains; exceptional items to FY21)', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income (treasury)', flag: { type: 'pct', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./MAHSEAMLES.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'MAHSEAMLES.research.js')) ? require('./MAHSEAMLES.research') : null;
  const report = {
    symbol: 'MAHSEAMLES', listing: 'NSE: MAHSEAMLES · BSE: 500265', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Steel Pipes',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
