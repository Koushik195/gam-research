// Authoring source for the Groww (Billionbrains Garage Ventures) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + GROWW.partA2.js): chapters built on reported financials (Screener, consolidated; FY25 revenue split per the
// AR FY26 comparatives in GROWW.patch.js). Part B (GROWW.research.js + part2-6, shared GROWW.ctx.js / ctx1 / ctx2) adds the research.
// Usage: node src/model.js GROWW, node tools/authoring/GROWW.js, node src/model.js GROWW
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GROWW', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('GROWW: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'GROWW.json'), 'utf8'));
const FINX = [...M.annual.labels, ...M.forecast.F.years], FINV = [...M.annual.interest, ...M.forecast.F.interest].map(Math.round); // fin.interest does not exist
const SRC = { co: 'Company filings (AR FY26, Q4FY26 and Q1FY27 shareholders\' letters), Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up eleven times in four years; profit ₹2,083 cr in FY26 after a tax-driven loss in FY24',
  blocks: [
    { p: 'Groww\'s numbers fall into three periods. **FY22-23: the switch to broking.** A mutual-fund app that added stocks and F&O; revenue rose from ₹427 cr to ₹1,142 cr and the company turned profitable (₹458 cr in FY23). **FY24: growth and a one-off loss.** Revenue more than doubled to ₹2,794 cr, but moving the parent company from the US to India cost an exceptional ₹1,340 cr (Screener), so the year shows a loss of ₹805 cr; before that charge profit was ~₹767 cr. **FY25-26: scale under the F&O rules.** Revenue rose 40% to ₹3,902 cr in FY25 and 19% to ₹4,645 cr in FY26 even though SEBI\'s index-derivative rules (from Nov-2024) cut industry volumes, because Groww kept gaining share and its margin trading (MTF) and lending books grew. EBITDA margin was ~60% in both years; profit ₹1,824 cr and ₹2,083 cr. **Finance cost** is small (₹46 cr in FY26): unlike Angel One, Groww has funded its MTF book mostly from its own equity so far.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹427 cr to ₹4,645 cr in four years', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: FY24 loss is the one-off exit tax', unit: 'Net profit, consolidated (₹ crore)', x: 'fin.labels', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', highlight: 'FY24', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: ~60% since FY25', unit: 'EBITDA ÷ revenue from operations (%), Screener basis', x: 'fin.labels', from: 'FY23', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 80, source: SRC.co },
      { type: 'column', title: 'Finance cost: small, but rising with the books', unit: 'Finance cost (₹ crore); FY27-29E GAM', x: FINX, series: [{ name: 'Finance cost', values: FINV, fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** a high-margin, scale-driven platform whose biggest line (derivative broking) is still set by the regulator. We expect revenue +{{F.salesGrowth.0|pct}} in FY27E (Q1FY27 was +66% YoY; we assume a slower rest of year), then +{{F.salesGrowth.1|pct}} and +{{F.salesGrowth.2|pct}}; EPS ₹{{F.eps.0|n2}} in FY27E (+{{F.epsGrowth.0|pct}}), then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}. EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'ROE 29% in FY26 on equity doubled by the IPO; no dividend yet, and the capital goes into the MTF and credit books',
  blocks: [
    { p: 'Groww needs little fixed capital: its fixed assets are mostly technology and goodwill (₹1,239 cr at Mar-2026, of which ₹920 cr from the Fisdom purchase). It needs working capital for the **MTF book** (₹2,814 cr at Mar-2026, ₹3,775 cr at Jun-2026) and the **on-book credit** of Groww Creditserv (personal loans and loans against securities: ₹4,247 cr of loans in total at Mar-2026, MTF included). The IPO raised ₹1,060 cr of fresh money in Nov-2025, the year\'s profit stayed in the business and borrowings were only ₹224 cr at Mar-2026, so **net worth doubled to ₹9,651 cr** and ROE fell from 50% (FY25) to 29% (FY26). No dividend was paid for FY26 (AR p.52). Reported cash from operations was −₹21 cr in FY26: the MTF and loan books run through it.' },
    { pair: [
      { type: 'column', title: 'ROE: 50% in FY25, 29% in FY26 on IPO equity', unit: 'Net profit ÷ average net worth (%); FY24 is the exit-tax year', x: 'fin.labels', from: 'FY25', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Net worth: ₹9,651 cr at Mar-2026', unit: 'Net worth at 31 March (₹ crore)', x: 'fin.labels', series: [{ name: 'Net worth', ref: 'fin.netWorth', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** The MTF book earns 14.95% (Groww\'s fixed rate) and is funded mostly with equity today; management expects ₹600-700 cr to be added each quarter (Q1 call). That keeps ROE in the mid-20s even with no dividend ({{F.roe.0|pct}} in FY27E, {{F.roe.2|pct}} by FY29E in our forecasts). Once the book outgrows spare equity, Groww will borrow (as Angel One does) and finance cost will rise; we assume modest borrowing.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./GROWW.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'GROWW.research.js')) ? require('./GROWW.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'GROWW', listing: 'NSE: GROWW · BSE: 544603', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
