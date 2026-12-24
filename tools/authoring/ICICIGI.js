// Authoring source for the ICICI Lombard General Insurance initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + ICICIGI.partA2.js): chapters on reported financials. ICICI Lombard reports on Indian GAAP (IGAAP) in FY27
// too, so Screener's history, the company's KPIs (company.json annualKpis, reaching the report as kpi.*) and our forecasts share one
// basis. Part B (ICICIGI.research.js + part2-6, shared ICICIGI.ctx.js / ctx2) adds the research chapters.
// Usage: node tools/authoring/ICICIGI.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ICICIGI', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update is written by
// tools/authoring/ICICIGI.update-<Q>.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ICICIGI: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company investor presentations Q4FY26 (15-Apr-2026) and Q1FY27 (15-Jul-2026); MOSL 15-Jul-2026 (FY20-FY26 history)', sc: 'Screener.in (standalone, IGAAP)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit more than doubled from FY22 to ₹2,772 cr in FY26; Q1FY27 halved it to ₹403 cr on one-offs and a weak claims quarter',
  blocks: [
    { p: 'ICICI Lombard\'s profit grew from ₹1,271 cr in FY22 (a COVID-claims year) to ₹1,729 cr, ₹1,919 cr, ₹2,508 cr and ₹2,772 cr in FY23-FY26, while gross written premium grew from ₹18,562 cr to ₹30,618 cr (MOSL history; company decks). None of that growth came from underwriting: the combined ratio was 102.8-104.5% in FY23-FY26 and the underwriting result a loss every year (−₹1,108 cr in FY26). Profit is investment income on the float and on the company\'s own capital: ₹4,825 cr in FY26 on a book that reached ₹58,421 cr. Q1FY27 broke the trend: profit fell 46% to ₹403 cr as the combined ratio jumped to 107.2% (two large fire claims, ₹63 cr; a ₹165 cr motor third-party reserve after a Supreme Court ruling) and realised gains halved. Before those two items profit was ₹575 cr, still 23% lower (q1deck p.3).' },
    { pair: [
      { type: 'column', title: 'Gross written premium: ~13% a year since FY22', unit: 'GWP (₹ crore); FY27-29E GAM', x: 'fin.labels', series: [{ name: 'GWP', ref: 'kpi.gwp', fmt: 'num' }], labels: 'all', from: 'FY20', source: SRC.co },
      { type: 'column', title: 'Profit: underwriting losses, investment gains', unit: '₹ crore; FY27-29E GAM', x: 'fin.labels', series: [{ name: 'Underwriting result', ref: 'kpi.uwResult', fmt: 'num' }, { name: 'Investment income', ref: 'kpi.investmentIncome', fmt: 'num' }, { name: 'Net profit', ref: 'kpi.pat', fmt: 'num' }], labels: 'none', from: 'FY20', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'Combined ratio: above 100% every year since FY22', unit: 'Combined ratio, 1/n (%): claims ÷ NEP + (commission + opex) ÷ NWP', x: 'fin.labels', series: [{ name: 'Combined ratio', ref: 'kpi.combinedRatio', fmt: 'pct' }], labels: 'all', from: 'FY20', min: 95, max: 110, lines: [{ v: 100, text: 'Break-even' }], source: SRC.co },
      { type: 'column', title: 'Q1FY27: the one-offs and what is left', unit: 'Net profit (₹ crore)', x: ['Q1FY26', 'Q1FY27 reported', 'Q1FY27 before one-offs'], series: [{ name: 'PAT', values: [747, 403, 575], fmt: 'num' }], labels: 'all', source: 'Q1FY27 press release p.3' },
    ] },
    { callout: '**Our view:** Q1FY27 was worse than the one-offs explain: before them the combined ratio was 103.4% vs 102.9% a year earlier, health claims rose (83.5% vs 80.8%) and fire pricing kept falling. We carry Q1 in full and forecast EPS of ₹{{F.eps.0|n2}} in FY27E (−6%), ₹{{F.eps.1|n2}} in FY28E and ₹{{F.eps.2|n2}} in FY29E, close to Emkay (₹53.7 / 64.8 / 76.3) and below MOSL and HSIE for FY28E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & returns', kicker: 'Capital and returns', title: 'ROE of 17-19% for three years on a 2.7x solvency ratio; a quarter of profit paid out',
  blocks: [
    { p: 'IRDAI requires a solvency ratio (available ÷ required capital) of at least 1.5x. ICICI Lombard has run at 2.6-2.7x for years: 2.62x at Mar-2024, 2.69x at Mar-2025, 2.67x at Mar-2026 (14 bp lost to equity mark-to-market losses) and 2.71x at Jun-2026 (q1deck p.14; q4deck p.15). It needs no new equity to grow. Return on average equity was 17.2% in FY24, 19.1% in FY25 and 17.8% in FY26 (18.1% before a ₹55 cr wage-code charge), and 9.6% annualised in Q1FY27 (13.6% before the one-offs). The FY26 dividend was ₹13.50 a share (₹12.50 in FY25), ~24% of EPS.' },
    { pair: [
      { type: 'column', title: 'ROE: 17-19%, ~15-17% in our forecasts', unit: 'Return on average equity (%); FY27-29E GAM', x: 'fin.labels', series: [{ name: 'ROE', ref: 'kpi.roe', fmt: 'pct' }], labels: 'all', from: 'FY24', source: SRC.co },
      { type: 'column', title: 'Solvency: 2.7x against a 1.5x minimum', unit: 'Solvency ratio (x)', x: ['FY24', 'FY25', 'FY26', 'Jun-26'], series: [{ name: 'Solvency', values: [2.62, 2.69, 2.67, 2.71], fmt: 'n2' }], labels: 'all', source: 'Q4FY26 deck p.15; Q1FY27 deck p.14' },
    ] },
    { callout: '**Capital is not the constraint.** At our forecast net worth grows from ₹16,847 cr (Mar-2026) to ₹{{F.netWorth.2|num}} cr by Mar-2029 with a 25% payout. ROE stays below its FY25 peak (~15-17%) because underwriting does not turn profitable in our forecasts and the float grows only with premiums.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./ICICIGI.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'ICICIGI.research.js')) ? require('./ICICIGI.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'ICICIGI', listing: 'NSE: ICICIGI · BSE: 540716', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
