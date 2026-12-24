// Authoring source for the Anand Rathi Wealth initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + ANANDRATHI.partA2.js): chapters built on reported financials (Screener, consolidated; ANANDRATHI.patch.js
// splits other income out of revenue, realigns tax/payout rows and uses profit to owners). Part B (ANANDRATHI.research.js + part2-6,
// shared ANANDRATHI.ctx.js / ctx1 / ctx2) adds the research chapters. Usage: node tools/authoring/ANANDRATHI.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ANANDRATHI', 'research');
// The initiation text is frozen at 30-Sep-2026 (TCS.js precedent). Once the model rolls to a results-update date, the update is
// written by tools/authoring/ANANDRATHI.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ANANDRATHI: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Screener.in (consolidated; revenue from operations, other income split out per the company deck); AR FY26; GAM Research', deck: 'Company investor presentations FY21-Q1FY27; GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue 4.3x and profit 8.9x in five years (FY21-26); FY27E reported EPS dips as a ₹388 cr ESOP grant is expensed',
  blocks: [
    { p: 'Anand Rathi Wealth reports two sets of profit. **Reported** profit follows the accounts. **"Adjusted"** profit, which the company guides on and puts first in its presentations, leaves out two items that started in Q4FY26: fair-value gains on its unlisted stake in the group NBFC, Anand Rathi Global Finance (ARGFL), and the cost of the ESOP 2025 grant to the CEO and Joint CEO. In FY26 the two nearly cancelled out (reported PAT ₹397 cr, adjusted ₹386 cr). In Q1FY27 they did not: reported ₹163 cr, adjusted ₹116 cr. This report uses reported figures, with no fair-value gains forecast and the ESOP charge included. Revenue here is revenue from operations; Screener\'s annual sales include other income, so we split it out.' },
    { pair: [
      { type: 'column', title: 'Revenue from operations: 4.3x since FY21', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹45 cr to ₹396 cr; FY27E carries the ESOP charge', unit: 'Net profit to owners, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 42-43% since FY22; ~34% in FY27E after ESOP', unit: 'EBITDA ÷ revenue from operations (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 20, max: 50, source: SRC.co },
      { type: 'column', title: 'EPS: +33% a year FY22-26, then a dip', unit: 'EPS (₹, adjusted for the 2025 and 2026 bonuses)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** few listed financial firms have compounded as smoothly: revenue +34% a year and profit +55% a year since the FY21 Covid base, with no capital raised. The next three years look different on a reported basis. The ESOP 2025 grant (₹388 cr fair value) costs ~₹168 cr in FY27E, ₹98 cr in FY28E and ₹60 cr in FY29E. With no fair-value gains forecast, reported EPS falls to ₹{{F.eps.0|n2}} in FY27E ({{F.epsGrowth.0|chg}}). It then rises to ₹{{F.eps.1|n2}} and ₹{{F.eps.2|n2}} as revenue grows ~19-20% and the charge fades. Before the ESOP charge, profit grows ~20-25% a year, in line with the company\'s guidance.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'A capital-light business: ROE 40-47%, ~30% paid out, a ₹165 cr buyback in FY25, and cash parked in group-issued products',
  blocks: [
    { p: 'The business needs almost no capital: fixed assets are offices and technology, and clients\' money never sits on the balance sheet. Cash from operations was ₹{{A.cfo.5|num}} cr in FY26. Equity rose to ₹{{A.netWorth.5|num}} cr at Mar-2026. The company paid ₹13 a share for FY26 before the bonus (₹6.5 after; ~27% of EPS) and bought back ₹164.7 cr of shares in FY25. Surplus cash is not all in cash. At Mar-2026 it held ₹298 cr of fixed deposits (lien-marked for an overdraft), ₹86 cr of ARGFL structured products, ₹29 cr of Anand Rathi Financial Services structured products, ₹86 cr of ARGFL perpetual debentures and the ARGFL equity stake (₹217 cr at fair value). Most of these are group companies (AR FY26 standalone notes 6-7).' },
    { pair: [
      { type: 'column', title: 'Cash from operations', unit: '₹ crore (Screener)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: 40-47% since FY22', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Returns stay very high, but fall as cash builds.** Our forecasts keep a 30% payout and no buyback, so cash and treasury build up and ROE drifts to {{F.roe.0|pct}} in FY27E and {{F.roe.2|pct}} in FY29E (the company quotes 46.7% for FY26 on its adjusted profit). A buyback or a higher payout, as in FY25, would hold ROE up. A new AMC, if licensed, would need regulatory capital: we have not modelled one.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./ANANDRATHI.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'ANANDRATHI.research.js')) ? require('./ANANDRATHI.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'ANANDRATHI', listing: 'NSE: ANANDRATHI · BSE: 543415', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
