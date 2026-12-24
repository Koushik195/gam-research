// Authoring source for the Embassy Office Parks REIT initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated, after EMBASSY.patch.js: history from
// FY20, exact unit count, 30-Sep-2026 NSE close). Part B (EMBASSY.research.js + part2-5, ctx, mult) adds the research.
// Usage: node tools/authoring/EMBASSY.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'EMBASSY', 'research');
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
// Annual DPU (Rs per unit), FY20-FY26 actual (distribution history page) and our FY27E-FY29E
const DPU_A = [24.39, 21.48, 21.76, 21.71, 21.33, 23.01, 25.28];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue has doubled since FY20 and EBITDA margins sit at 76-77%; DPU grew only 4% in five years because debt-funded growth fed interest, not unitholders, until FY25',
  blocks: [
    { p: 'Embassy earned ₹2,193 cr of revenue and ₹1,538 cr of EBITDA (operating profit before other income, Screener basis) in FY20, its first year as a listed REIT. It bought Embassy TechVillage in December 2020, Embassy Business Hub in 2023 and Embassy Splendid TechZone in Chennai in June 2024, and delivered 17.3 msf of new buildings. Revenue reached **₹4,582 cr in FY26** and EBITDA **₹3,509 cr**; the margin has stayed in a 70-78% band, as it should for rent with landlord-paid property costs.' },
    { p: 'Unitholders saw much less of that growth. DPU (distribution per unit) was ₹24.39 in FY20, fell to ₹21.48 in FY21 (Covid; the TechVillage deal also added units) and stayed at ₹21.3-21.8 for four years while finance cost rose from ₹382 cr to ₹1,087 cr. DPU only broke out in FY25 (₹23.01) and FY26 (₹25.28, +10%) as occupancy recovered from the low 80s to 90%. **Accounting profit is a poor guide for a REIT**: FY25 net profit of ₹1,624 cr was lifted by a deferred-tax credit and FY26 profit of ₹339 cr was cut by a deferred-tax charge; distributions follow cash, not profit.' },
    { pair: [
      { type: 'column', title: 'Revenue has more than doubled since listing', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'DPU: flat for four years, then +8% and +10%', unit: 'Distribution per unit (₹)', x: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'DPU', values: [...DPU_A, 27.8, 30.4, 32.8], fmt: 'n1' }], labels: 'all', source: 'Embassy REIT distribution history; GAM estimates (FY27E = guidance midpoint)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: a steady 75-78%', unit: 'EBITDA margin, Screener basis (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Finance cost has quadrupled since FY20', unit: 'Finance cost (₹ crore)', x: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Finance cost', values: [382, 645, 829, 976, 1087, 1329, 1495, 1680, 1800, 1900], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'From EBITDA to accounting profit and to distributions (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26'], rows: [
      ['Revenue', '{{A.sales.4|num}}', '{{A.sales.5|num}}', '{{A.sales.6|num}}'], ['EBITDA (Screener)', '{{A.ebitda.4|num}}', '{{A.ebitda.5|num}}', '{{A.ebitda.6|num}}'],
      ['Other income (incl. exceptional)', '{{A.otherIncome.4|num}}', '{{A.otherIncome.5|num}}', '{{A.otherIncome.6|num}}'], ['Finance cost', '{{A.interest.4|num}}', '{{A.interest.5|num}}', '{{A.interest.6|num}}'],
      ['Depreciation', '{{A.dep.4|num}}', '{{A.dep.5|num}}', '{{A.dep.6|num}}'], ['Profit before tax', '{{A.pbt.4|num}}', '{{A.pbt.5|num}}', '{{A.pbt.6|num}}'],
      { hl: true, cells: ['**Net profit**', '**{{A.pat.4|num}}**', '**{{A.pat.5|num}}**', '**{{A.pat.6|num}}**'] },
      { hl: true, cells: ['**Distributions to unitholders**', '**2,022**', '**2,181**', '**2,396**'] }, ['DPU (₹)', '21.33', '23.01', '25.28'],
    ], source: 'Screener.in; Q4FY26 presentation p8 (FY25-26 distributions); FY24 = DPU × 94.79 cr units. FY25 tax was a ₹1,431 cr credit, FY26 tax 70% of profit before tax (deferred tax)' } },
    { callout: '**Our view:** read Embassy through NOI (net operating income), NDCF (net distributable cash flow) and DPU, not EPS. On that basis the last two years are the best since listing, and FY27 guidance (DPU ₹27.00-28.60, +7% to +13%) asks for more of the same. The open question is how much of NOI growth leaks to interest as ₹23,000 cr of debt reprices.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt is 31% of property value and 5.3 times EBITDA: comfortable for an AAA-rated landlord, but it is why DPU grows slower than NOI',
  blocks: [
    { p: 'Gross borrowings were **₹22,535 cr at Mar-2026** (Screener; the company states ₹22,385 cr), up from ₹5,746 cr at Mar-2020: the TechVillage, Business Hub and Splendid TechZone deals and the development pipeline were funded mostly with debt after the Dec-2020 unit issue. Net debt was ₹21,879 cr at Jun-2026, **31% of gross asset value (GAV)** and 5.3 times EBITDA (covenant basis, Mar-2026). Interest cover is 2.7 times (excluding capitalised interest). The average cost was **7.32%** in Jun-2026 (7.90% in FY25, 7.25% in FY26) and 59% of debt is fixed. The REIT says it has ₹12,900 cr of debt headroom.' },
    { p: 'Book equity has fallen from ₹28,826 cr of unit capital to ₹20,780 cr of net worth because distributions exceed accounting profit every year: a REIT returns capital through debt repayment from its SPVs (81% of the Q1FY27 distribution). Book value therefore says little; the valuer\'s **net asset value (NAV) was ₹491.62 a unit at Mar-2026** (GAV ₹70,540 cr less ₹22,385 cr of debt and net other liabilities).' },
    { pair: [
      { type: 'column', title: 'Borrowings: four times the FY20 level', unit: 'Borrowings at year end (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Debt maturities: about ₹8,600 cr due in FY27-28', unit: 'Debt maturing by fiscal year (₹ crore), Jun-2026', x: ['FY27', 'FY28', 'FY29', 'FY30', 'FY31', 'FY32+'], series: [{ name: 'Maturing', values: [4357, 4275, 1691, 2150, 1201, 9471], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p27 (bar totals as read from the chart)' },
    ] },
    { exhibit: { type: 'table', title: 'Debt and value (₹ crore unless stated)', head: ['', 'Mar-2025', 'Mar-2026', 'Jun-2026'], rows: [
      ['Gross asset value (valuer)', '–', '70,540', '70,540 (Mar-26 valuation)'], ['Gross debt (company)', '–', '22,385', '~23,000'], ['Net debt', '–', '–', '21,879'],
      ['Net debt / GAV', '–', '30%', '31%'], ['Average cost of debt', '7.90% (FY25)', '7.25%', '7.32%'], ['NAV per unit (₹)', '423.22', '491.62', '–'],
    ], source: 'Q4FY26 presentation p33-35; Q1FY27 presentation p27-28 and call; AR FY26 (FY25 average cost)' } },
    { callout: '**So what:** leverage is moderate and the credit rating is AAA, so there is no balance-sheet risk to the distribution. But each 25 bp on ₹23,000 cr is about ₹58 cr a year, or ₹0.61 of DPU (2% of FY27E DPU). FY27-28 refinancing is the swing factor in our DPU forecast.' },
  ],
};

const ownershipBase = {
  pie: [['Foreign institutions', 37], ['Mutual funds', 30], ['Individuals', 16], ['Sponsors (Embassy group)', 8], ['Insurers', 5], ['Others', 3]],
};

module.exports = { financials, balance, ownershipBase, RD, SRC, DPU_A };

if (require.main === module) {
  const P = module.exports, B = require('./EMBASSY.research');
  const parts = { financials: P.financials, balance: P.balance, ownershipBase: P.ownershipBase };
  const report = { symbol: 'EMBASSY', listing: 'NSE: EMBASSY · BSE: 542602', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Real estate (REITs)', cover: B.cover, sections: B.sections(parts), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/\bRs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
