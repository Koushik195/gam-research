// Authoring source for the ITC initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + ITC.partA2.js): chapters built on reported financials (Screener, consolidated; ITC.patch.js puts Net
// Profit on the attributable basis). Part B (ITC.research.js + part2-6, shared ITC.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/ITC.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ITC', 'research');
const SRC = { co: 'Company filings (AR FY22-FY26, quarterly decks), Screener.in (consolidated; Net Profit attributable), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five good years, then a tax shock: EBITDA grew ~10% a year FY21-FY26; FY27 EBITDA falls ~14% before recovering',
  blocks: [
    { p: 'Between FY21 and FY26 ITC\'s consolidated net revenue rose from ₹49,257 cr to ₹78,868 cr and EBITDA from ₹17,065 cr to ₹27,306 cr: the post-Covid cigarette recovery (net cigarette revenue +11% a year, segment EBIT from ₹13,498 cr to ₹22,246 cr), FMCG-Others scaling up, and a paper super-cycle in FY23 that has since unwound. Two things make the reported lines hard to read. **First, the hotels demerger (1-Jan-2025):** Screener\'s FY24 is restated without hotels while FY23 and earlier include them, and FY25 net profit (₹34,747 cr) includes a ₹14,653 cr after-tax gain on the demerger; before it FY25 EPS was ~₹16.1, about flat on FY24. **Second, the new cigarette tax (1-Feb-2026):** excise duty in the P&L jumped from ₹6,289 cr to ₹11,045 cr in FY26, of which ~₹2,548 cr sits in a one-time step-up of excise-inclusive finished-goods stock; that is why Q4FY26 revenue (₹17,825 cr) and margin (39%) look odd. Q1FY27 is the first clean quarter of the new regime: net revenue −11%, EBITDA −24%, profit before exceptional items −23%.' },
    { pair: [
      { type: 'column', title: 'Net revenue: ₹49,257 cr (FY21) to ₹78,868 cr (FY26); FY27E ~+5%', unit: 'Revenue from operations net of excise, consolidated (₹ crore); FY23 and earlier include hotels', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'EBITDA peaks at ₹27,306 cr in FY26, falls in FY27E', unit: 'EBITDA, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'Margins: ~35% for years, ~29% in FY27E', unit: 'EBITDA margin on net revenue (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 20, max: 40, source: SRC.co },
      { type: 'column', title: 'EPS: FY25 inflated by the demerger gain; FY27E dips to ~₹14', unit: 'EPS, attributable (₹); FY25 includes ~₹11.7 of demerger gain', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n2' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** ITC was a steady compounder (EPS before one-offs +9% a year FY21-FY26) whose quality came from one business: cigarettes, ~82% of segment profit in FY26. The Feb-2026 tax change resets that engine for a year; our FY27E EPS of {{F.eps.0|n2}} is ~15% below FY26 before exceptional items, and FY29E ({{F.eps.2|n2}}) is only ~10% above FY26. That is ~3% a year of EPS growth over FY26-29E, which is the honest frame for any multiple.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'A cash machine that pays out ~85-90%: dividends of ₹18,168 cr a year, modest capex, and a new appetite for acquisitions',
  blocks: [
    { p: 'ITC turns almost all its profit into cash: cash from operations was ₹18,464 cr in FY26 on ₹20,689 cr of attributable profit (after ~₹3,000 cr more inventory, much of it excise carried in stock), and capex only ₹2,752 cr (3.5% of revenue; segment note). The dividend policy is 80-85% of standalone profit; FY26 dividends were ₹14.50 a share (₹6.50 interim paid on 27-Feb-2026 + ₹8.00 final), ₹18,168 cr in cash, after ₹14.35 for FY25 and a ₹2.75 special in FY23. The new element is acquisitions: Sresta (24 Mantra, ₹472.5 cr), control of Sproutlife (Yoga Bar) from 1-Apr-2026, staged buys of Mother Sparsh and Ample Foods (Prasuma), and Century Pulp and Paper (up to ₹3,500 cr, completed 1-Aug-2026) - the largest deal in ITC\'s recent history and a bet on a cyclical business at the bottom of its cycle.' },
    { pair: [
      { type: 'column', title: 'Operating cash covers capex five to eight times', unit: '₹ crore (Screener; capex = fixed assets purchased)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Returns stay high: ROE ~29%, ROCE ~39%', unit: '% (Screener; FY25 ROE inflated by the demerger gain)', x: 'A.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'A.roe', fmt: 'pct' }, { name: 'ROCE (pre-tax)', ref: 'A.roce', fmt: 'pct' }], labels: 'all', min: 0, max: 60, source: 'Screener.in; GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash goes (₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E (GAM)'], rows: [
      ['Cash from operations (Screener)', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}', '{{F.cfo.0|num}}'],
      ['Capex (segment note; FY25 incl. ₹433 cr in hotels; FY27E incl. Century Pulp ₹3,498 cr and FMCG stake tranches)', '−2,611', '−2,752', '−{{F.capex.0|num}}'],
      ['Dividends (declared for the year)', '−17,957', '−18,168', '−{{F.dividends.0|num}}'],
      ['Dividend per share (₹)', '14.35', '14.50', '{{F.dps.0|n2}}'],
      ['Payout of consolidated EPS', '52% (incl. demerger gain); ~89% before it', '88%', '{{as.payout.0}}%'],
    ], source: 'Screener.in; AR FY26 note 31 and Ten Years at a Glance; Q4FY26 deck; GAM estimates (the model books each year\'s dividend in that year)' } },
    { callout: '**The capital question:** with ~₹30,000 cr of net treasury earning ~7% before tax and an ROE near 29%, ITC\'s capital allocation is mostly about two choices: how much to pay out (it pays ~88-90%), and whether acquisitions earn their cost. The FMCG deals are small and growth-oriented; Century Pulp adds ~₹3,000 cr of revenue at undisclosed (and, in this cycle, probably thin) margins. We would like to see disclosed returns on these deals; ITC gives none.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./ITC.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'ITC.research.js')) ? require('./ITC.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'ITC', listing: 'NSE: ITC', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer staples',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
