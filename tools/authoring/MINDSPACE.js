// Authoring source for the Mindspace Business Parks REIT initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated, after MINDSPACE.patch.js: history from
// FY22, profit to unitholders, 30-Sep-2026 NSE close). Part B (MINDSPACE.research.js + part2-6, ctx, sync) adds the research.
// Usage: node tools/authoring/MINDSPACE.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MINDSPACE', 'research');
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
// Annual DPU (Rs per unit), FY22-FY26 actual (Q1FY27 presentation p71); forecasts come from the model (fin.dps)
const DPU_A = [18.45, 19.10, 19.16, 21.95, 24.09];
const DIST_A = [1094, 1133, 1136, 1312, 1516];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 83% in four years and distributions up 39%: acquisitions and new buildings grew the REIT faster than they grew DPU',
  blocks: [
    { p: 'Mindspace earned ₹1,761 cr of revenue and ₹1,376 cr of EBITDA (operating profit before other income, Screener basis) in FY22, its first full year after listing in August 2020. It has since bought Commerzone Raidurg and The Square 110 in Hyderabad, three sponsor buildings in Mumbai and Pune (paid in units, January 2026) and two Chennai parks (Commerzone Pallikaranai and 51% of One Radial, May-June 2026), and rebuilt older blocks at Madhapur. Revenue reached **₹3,216 cr in FY26 (+24%)** and EBITDA **₹2,438 cr**. The Screener margin has moved in a 67-78% band; the company\'s own net operating income (NOI) margin was 82% in FY26 (₹2,664 cr on ₹3,234 cr of revenue).' },
    { p: 'Unitholders got less of the growth. Distributions rose from ₹1,094 cr to ₹1,516 cr, but DPU (distribution per unit) only from **₹18.45 to ₹24.09, 6.9% a year**, because finance cost tripled (₹264 cr to ₹836 cr) and new units were issued for acquisitions (64.83 cr units at Mar-2026 against 59.30 cr at listing; 66.20 cr at Jun-2026). FY25 DPU of ₹21.95 includes a one-off tax refund of about ₹0.77 a unit. **Accounting profit is a poor guide for a REIT**: profit to unitholders was ₹652 cr in FY26 while ₹1,516 cr was distributed, because depreciation and deferred tax are not cash and SPVs repay loans to the trust.' },
    { pair: [
      { type: 'column', title: 'Revenue has nearly doubled since FY22', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'DPU: 7% a year so far, faster from FY27E', unit: 'Distribution per unit (₹)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'DPU', ref: 'fin.dps', fmt: 'n1' }], labels: 'all', source: 'Mindspace distribution history (FY25 includes ₹0.77 one-off); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin back to 76%', unit: 'EBITDA margin, Screener basis (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Finance cost has tripled since FY22', unit: 'Finance cost (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Finance cost', values: [264, 343, 457, 557, 836, ...AS.interest], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'From EBITDA to accounting profit and to distributions (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26'], rows: [
      ['Revenue', '{{A.sales.2|num}}', '{{A.sales.3|num}}', '{{A.sales.4|num}}'], ['EBITDA (Screener)', '{{A.ebitda.2|num}}', '{{A.ebitda.3|num}}', '{{A.ebitda.4|num}}'],
      ['Other income', '{{A.otherIncome.2|num}}', '{{A.otherIncome.3|num}}', '{{A.otherIncome.4|num}}'], ['Finance cost', '{{A.interest.2|num}}', '{{A.interest.3|num}}', '{{A.interest.4|num}}'],
      ['Depreciation', '{{A.dep.2|num}}', '{{A.dep.3|num}}', '{{A.dep.4|num}}'], ['Profit before tax', '{{A.pbt.2|num}}', '{{A.pbt.3|num}}', '{{A.pbt.4|num}}'],
      { hl: true, cells: ['**Profit to unitholders (after tax and minorities)**', '**{{A.pat.2|num}}**', '**{{A.pat.3|num}}**', '**{{A.pat.4|num}}**'] },
      { hl: true, cells: ['**Distributions to unitholders**', `**${DIST_A[2].toLocaleString('en-IN')}**`, `**${DIST_A[3].toLocaleString('en-IN')}**`, `**${DIST_A[4].toLocaleString('en-IN')}**`] }, ['DPU (₹)', '19.16', '21.95', '24.09'],
    ], source: 'Screener.in (profit for EPS, i.e. after minorities); Q4FY26 presentation p6 (FY25-26 distributions); FY24 = DPU × 59.30 cr units' } },
    { callout: '**Our view:** read Mindspace through NOI, NDCF (net distributable cash flow) and DPU, not EPS. On that basis FY26 (+10% DPU) and Q1FY27 (+15%) are the best since listing. The question for FY27-FY29 is how much of the ₹1,700-1,800 cr of extra NOI management expects over three years reaches unitholders after interest on the debt that paid for it.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt jumped to 30% of property value after the Chennai deals: still AAA, but 58% of debt matures within three years',
  blocks: [
    { p: 'Net debt was **₹15,405 cr at Jun-2026**, up from ₹11,573 cr three months earlier: the two Chennai acquisitions were paid mostly in cash. Gross debt was ₹17,644 cr, **loan to value (LTV) 29.7%** (24.3% at Mar-2026), interest cover 2.9 times and the average cost **7.42%**, with 60% fixed. In Q1 the REIT raised ₹3,325 cr, of which ₹2,825 cr as commercial paper at 7.0% and ₹500 cr as bonds at 7.6%. Both CRISIL and ICRA rate it AAA. Undrawn lines were ₹408 cr.' },
    { p: 'Book equity says little about value: distributions exceed accounting profit every year, so net worth falls relative to the assets. The valuer\'s **net asset value (NAV) was ₹527 a unit at Mar-2026** (gross asset value ₹51,890 cr), up from ₹316.8 at listing and ₹483.7 at Sep-2025; the units at ₹500.66 trade at 0.95 times it.' },
    { pair: [
      { type: 'column', title: 'Borrowings have risen with every acquisition', unit: 'Borrowings at year end (₹ crore)', x: 'A.labels', from: 'FY22', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: '₹10,198 cr of debt matures in FY27-FY29', unit: 'Debt maturing by fiscal year (₹ crore), Jun-2026', x: ['FY27', 'FY28', 'FY29', 'FY30', 'FY31', 'FY32+'], series: [{ name: 'Maturing', values: [3515, 3992, 2692, 1223, 1625, 4598], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation p72' },
    ] },
    { exhibit: { type: 'table', title: 'Debt and value (₹ crore unless stated)', head: ['', 'Mar-2026', 'Jun-2026'], rows: [
      ['Gross asset value (valuer)', '51,890', '51,890 (Mar-26 valuation)'], ['Gross debt', '–', '17,644'], ['Net debt', '11,573', '15,405'],
      ['Loan to value', '24.3%', '29.7%'], ['Average cost of debt', '7.4% (FY26)', '7.42%'], ['Interest cover', '–', '2.9x'], ['NAV per unit (₹)', '527.0', '–'],
    ], source: 'Q1FY27 investor presentation p23, p72-73; Q4FY26 presentation p6, p20' } },
    { callout: '**So what:** leverage is moderate for an AAA landlord and management says the LTV can rise, but each 50 bp on ₹17,644 cr is about ₹88 cr a year, or ₹1.3 a unit (4% of our FY28E DPU). With ₹2,825 cr of commercial paper rolling every few months and ₹7,507 cr due in FY27-FY28, refinancing cost is the swing factor in our DPU forecast.' },
  ],
};

const ownershipBase = { pie: [['Sponsor group (K Raheja)', 67.3], ['Foreign institutions', 12.4], ['Domestic institutions and public', 20.3]] };

module.exports = { financials, balance, ownershipBase, RD, SRC, DPU_A, DIST_A };

if (require.main === module) {
  const P = module.exports, B = require('./MINDSPACE.research');
  const parts = { financials: P.financials, balance: P.balance, ownershipBase: P.ownershipBase };
  const report = { symbol: 'MINDSPACE', listing: 'NSE: MINDSPACE · BSE: 543217', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Real estate (REITs)', cover: B.cover, sections: B.sections(parts), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/\bRs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
