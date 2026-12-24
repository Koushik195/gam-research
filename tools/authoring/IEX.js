// Authoring source for the Indian Energy Exchange (IEX) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + IEX.partA2.js): chapters built on reported financials (Screener, consolidated). Part B (IEX.research.js +
// part2-6, shared IEX.ctx.js / ctx1 / ctx2) adds the research chapters. Usage: node tools/authoring/IEX.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'IEX', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/IEX.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('IEX: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings (AR FY26, analyst-meet deck), Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit 2.4x in five years (₹205 cr FY21 to ₹493 cr FY26) on volume; FY27E +9% as certificates fall away, FY29E flat if coupling arrives',
  blocks: [
    { p: 'IEX\'s income statement is short. **Revenue** (₹616 cr in FY26, +15%) is transaction fees on each unit of electricity and each certificate traded, plus annual subscriptions and admission fees from members. **Costs** are people (₹48 cr), technology (₹14 cr), other operating costs (₹23 cr, of which legal and professional ₹12 cr) and CSR (₹9 cr): almost all fixed, so EBITDA margins have sat at 84% since FY22. **Other income** (₹151 cr, a fifth of profit before tax) is treasury income on cash and investments, including the clients\' settlement money the exchange holds for a day or two, plus the 47% share of Indian Gas Exchange\'s profit (₹20 cr). Net profit was ₹493 cr (+15%).' },
    { pair: [
      { type: 'column', title: 'Revenue: +14% a year since FY21', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: up 2.4x in five years', unit: 'Net profit, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 84% since FY22', unit: 'EBITDA ÷ revenue from operations (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 70, max: 90, source: SRC.co },
      { type: 'column', title: 'Other income: treasury plus IGX, a fifth of PBT', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** an exceptional toll business whose growth is now capped by regulation, not demand. We expect revenue +{{F.salesGrowth.0|pct}} in FY27E (electricity volume +16%, certificates down), +{{F.salesGrowth.1|pct}} in FY28E and only +{{F.salesGrowth.2|pct}} in FY29E, when we assume the Day-Ahead Market is coupled. EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Pays out ~63% of profit, has bought back shares once, and still earns ~40% on equity',
  blocks: [
    { p: 'IEX needs almost no capital: net fixed assets are ₹97 cr (software, data centre, offices) and capex runs at ₹10-20 cr a year. Cash from operations was ₹433 cr in FY26 against net profit of ₹493 cr (treasury income is in profit but not in operating cash flow, and settlement balances swing at year-end). The dividend was ₹3.5 a share for FY26 (₹1.5 interim, ₹2 final), 63% of EPS; there was an open-market buyback of up to ₹98 cr in FY23. ROE was {{A.roe.11|pct}} in FY26 with ~₹1,190 cr of its own treasury on the books. At the analyst meet (24-Jul-2026) the CMD said a buyback "we will consider in future". The IGX offer for sale (22.3% of IGX, filed 14-Jul-2026) would bring in more cash; we do not count it until it happens.' },
    { pair: [
      { type: 'column', title: 'Cash from operations', unit: '₹ crore (Screener)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); swings with settlement balances at year-end' },
      { type: 'column', title: 'ROE: ~40% for five years', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** Own cash and investments of ~₹1,190 cr (~₹13 a share, 12% of the market value at ₹107) plus a 47% stake in IGX earn a low return; a 65% payout means the pile keeps growing ({{F.treasury.2|num}} cr by Mar-29E in our model). A buyback at today\'s ~16x forward earnings would add value; none had been announced by 30-Sep-2026.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./IEX.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'IEX.research.js')) ? require('./IEX.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'IEX', listing: 'NSE: IEX · BSE: 540750', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services and utilities',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
