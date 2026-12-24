// Authoring source for the Brookfield India Real Estate Trust (REIT) initiating-coverage report (as of 30-Sep-2026, Q1FY27).
// Basis: consolidated, profit attributable to unitholders, units after the April-2026 QIP, FY20-FY21 dropped and full DPU as
// "dividend" history (BIRET.patch.js). Part A (this file): chapters on reported financials. Part B: BIRET.research.js.
// Usage: node tools/authoring/BIRET.js
const X = require('./BIRET.ctx');
const { fs, path, RD, C, A, M, SG, n0, n1, n2, price, DPU } = X;
const Q1 = C.q1fy27, F6 = C.fy26, DB = C.debt, Qm = M.quarterly, L = A.sales.length - 1;
const qi = Qm.labels.map((l, i) => i).slice(-5), SRC = 'Screener.in (consolidated; profit attributable to unitholders); Q1FY27 results; GAM Research';

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: 'Revenue has tripled since FY22 through acquisitions; accounting profit is small and says little about what unitholders receive',
  blocks: [
    { p: `Revenue was ₹${n0(F6.revenue)} cr in FY26 (+24%) and ₹${n0(Q1.revenue)} cr in Q1FY27 (+52% on a year ago, almost all from Ecoworld, bought in December 2025). Net operating income (NOI: rent and maintenance income less the direct cost of running the buildings) was ₹${n0(F6.noi)} cr in FY26 and ₹${n0(Q1.noi)} cr in Q1FY27, a ${n1(Q1.noi / Q1.revenue * 100)}% margin. Same-store NOI, which strips out acquisitions, grew ${Q1.sameStoreNoiGrowth}% in Q1FY27 and ${F6.sameStoreNoiGrowth}% in FY26.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹877 cr in FY22, ₹2,971 cr in FY26, ₹{{F.sales.0|num}} cr in FY27E', unit: '₹ crore', x: 'fin.labels', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Acquisitions drove it: leasable area from 14 to 33 million sq ft', unit: 'Operating area (million sq ft, March)', x: SG.annual.map(a => a.fy), series: [{ name: 'Area', values: SG.annual.map(a => a.areaMsf), fmt: 'n1' }], labels: 'all', source: 'Company data via BOBCAPS (12-Aug-2026, Fig 6); Q4FY26 presentation' },
    ] },
    { pair: [
      { type: 'column', title: 'Accounting earnings per unit: small and erratic', unit: 'EPU (₹, attributable)', x: 'fin.labels', series: [{ name: 'EPU', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (FY26 restated to 82.99 cr post-QIP units: reported ₹7.29 on weighted units); GAM estimates' },
      { type: 'column', title: 'What unitholders actually get: distribution per unit', unit: 'DPU (₹)', x: 'fin.labels', series: [{ name: 'DPU', ref: 'fin.dps', fmt: 'n2' }], labels: 'all', source: 'Company distribution history; GAM estimates FY27-29E' },
    ] },
    { exhibit: { type: 'table', title: 'Quarterly results (₹ crore, consolidated)', head: ['', ...qi.map(i => Qm.labels[i])], rows: [
      ['Revenue', ...qi.map(i => n0(Qm.sales[i]))], ['Operating profit', ...qi.map(i => n0(Qm.ebitda[i]))], ['Finance cost', ...qi.map(i => n0(Qm.interest[i]))], ['Depreciation', ...qi.map(i => n0(Qm.dep[i]))],
      { hl: true, cells: ['**Profit attributable to unitholders**', ...qi.map(i => `**${n0(Qm.pat[i])}**`)] }, ['Distribution per unit (₹)', ...qi.map(i => { const r = SG.quarterly.find(q => q.q === Qm.labels[i]); return r ? n2(r.dpu) : '–'; })],
    ], source: 'Screener.in consolidated quarterly results (profit for EPS); company distribution history. Q3FY26 onward include Ecoworld; Q4FY26 profit carried a ₹141 cr deferred-tax charge' } },
    { p: `**Q1FY27 (June 2026).** Revenue ₹${n0(Q1.revenue)} cr, NOI ₹${n0(Q1.noi)} cr (+52%), finance cost ₹${n0(Q1.financeCost)} cr, profit ₹${n0(Q1.pat)} cr of which ₹${n0(Q1.patAttrib)} cr belongs to unitholders (EPU ₹${n2(Q1.epu)}); partners' share ₹${n1(Q1.nci)} cr, up from ₹7.7 cr as GIC's and 360 ONE's stakes grew. Leasing was ${Q1.grossLeasingMsf} million sq ft at a ${Q1.releasingSpread}% re-leasing spread; committed occupancy held at ${Q1.occupancy}%. DPU ₹${n2(Q1.dpu)} (+6.7% on a year ago).` },
    { callout: '**So what:** do not value a REIT on its earnings. Depreciation on ₹38,000 cr of buildings, interest on loans to its own SPVs and the partners\' share all sit between rent and profit. What matters is the cash it must pass on: at least 90% of net distributable cash flow (NDCF). FY26 DPU was ₹21.40 against EPU of ₹7.29.' },
  ],
};

const MIX = Q1.dpuMix;
const distributions = {
  id: 'distributions', nav: 'Distributions', kicker: 'Cash to unitholders', title: 'Distributions: ₹5.60 a unit a quarter, now growing again after three years of dilution',
  blocks: [
    { p: `DPU fell from ₹${n2(SG.annual[0].dpu)} in FY22 to ₹${n2(SG.annual[2].dpu)} in FY24, then rose to ₹${n2(SG.annual[3].dpu)} and ₹${n2(SG.annual[4].dpu)}. The FY22 figure included the period from listing to March 2021. The fall came as BIRET issued units to buy Downtown Powai and Candor G1 and as interest rates rose; the recovery came from lease-up (committed occupancy ${SG.annual[2].occupancy}% in FY24, ${SG.annual[4].occupancy}% in FY26) and cheaper debt (average cost 7.3% in FY26). In the Q1FY27 call a unitholder asked why DPU has still not regained its level of the first year after listing.` },
    { pair: [
      { type: 'column', title: `DPU by quarter: ₹5.25 a year ago, ₹${n2(Q1.dpu)} in Q1FY27`, unit: 'DPU (₹)', x: SG.quarterly.map(q => q.q), series: [{ name: 'DPU', values: SG.quarterly.map(q => q.dpu), fmt: 'n2' }], labels: 'all', source: 'Q4FY26 presentation page 9; Q1FY27 results' },
      { type: 'stacked', title: 'What the ₹5.60 was made of (Q1FY27)', unit: '₹ per unit', x: ['Q1FY27'], series: [{ name: 'Repayment of SPV loans and NCDs', values: [MIX.repayment], fmt: 'n2' }, { name: 'Interest on SPV loans, CCDs, NCDs', values: [MIX.interest], fmt: 'n2' }, { name: 'Dividend', values: [MIX.dividend], fmt: 'n2' }, { name: 'Other (deposits, funds)', values: [MIX.other], fmt: 'n2', color: '#7a8a99' }], labels: 'all', source: 'Q1FY27 results note 9; presentation page 8' },
    ] },
    { exhibit: { type: 'table', title: 'From rent to distribution, Q1FY27 (₹ million)', head: ['Step', '₹ mn', 'Comment'], wide: [2], rows: [
      ['Net operating income (consolidated)', '7,566', 'Excludes the North Commercial Portfolio (equity-accounted)'], ['EBITDA after management fees and other income', '7,485', ''],
      ['Interest on external debt (SPVs)', '(2,205)', '7.3% average cost'], ['NDCF at SPV level', '5,244', 'After cash tax (130), working capital and capex'], ['Surplus cash in SPVs used', '144', ''], ['Partners\' share (GIC, 360 ONE)', '(1,045)', 'Their share of the SPVs they co-own'],
      ['Distribution from the North Commercial Portfolio (50%)', '433', ''], ['Cash received by the REIT', '4,770', 'Interest 1,770; dividends 784; loan repayments 2,216'],
      ['REIT-level interest and treasury income', '(340)', 'Interest on REIT debt (494), treasury income net of REIT expenses +154'], ['Surplus cash used', '218', 'Management expects ~₹35-40 cr more to be used'],
      { hl: true, cells: ['**Distributed (₹5.60 × 829.9 mn units)**', '**4,647**', '**100% of NDCF**'] },
    ], source: 'Q1FY27 presentation page 20; call of 11-Aug-2026' } },
    { callout: `**Why the mix matters.** Only ${n0(MIX.dividend / Q1.dpu * 100)}% of the distribution was a dividend; ${n0(MIX.repayment / Q1.dpu * 100)}% was the SPVs repaying loans to the REIT, which is a return of the unitholders' own capital. Management expects the dividend share to rise to the early 20s per cent. Repayments cannot run for ever: as the shareholder loans are repaid, more must come as dividends, which depend on SPV profits after tax. The proposed move of the SPVs to the new tax regime (no MAT) would help; the bill passed the Lok Sabha on 6-Aug-2026, but we have not verified that it was law by ${X.ASOF_TXT}.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `Balance sheet: LTV ${DB.ltvExShareholderInstr}%, AAA-rated, little debt due before FY31`,
  blocks: [
    { exhibit: { type: 'table', title: 'Debt and leverage at 30-Jun-2026', head: ['Item', 'Value', 'Comment'], wide: [2], rows: [
      ['Gross debt, portfolio assets', `₹${DB.grossRsBn} bn`, 'Banks and NCDs; 86% floating, mostly linked to the repo rate'], ['Gross debt, North Commercial Portfolio (100%)', `₹${DB.ncpGrossRsBn} bn`, 'BIRET owns 50%; not consolidated'],
      ['Loan to value (excluding shareholder instruments)', `${DB.ltvExShareholderInstr}%`, `${DB.ltvConsolidated}% including partners' CCDs/NCDs; regulatory cap 49%`], ['Net borrowings ratio (results note 10)', `${DB.netBorrowingsRatioJun26}%`, '34.0% at Mar-26 before the QIP'],
      ['Average cost of debt', `${DB.avgRate}%`, 'Long-dated; little amortisation before FY31'], ['Ratings', DB.ratings, ''], ['Cash and equivalents', `₹${n0(DB.cashJun26RsMn / 10)} cr`, 'QIP money; part earmarked for BKC'],
      ['Headroom to 35% LTV', `₹${DB.dryPowderRsBn} bn`, 'After the proposed BKC purchase (company)'],
    ], source: 'Q1FY27 presentation pages 21 and 29; Q1FY27 results notes 9-10' } },
    { p: `Accounting net worth was ₹${n0(A.netWorth[L])} cr at Mar-26 (about ₹${n0(A.netWorth[L] / 74.94)} a unit on the 74.9 cr units then), against a NAV of ₹${C.nav.mar26Rounded} a unit: the buildings are carried at depreciated cost in the accounts, but at independent valuer's fair value (₹${n0(C.nav.investmentPropertyRsMn / 10)} cr) in the NAV. The QIP added ₹2,600 cr in April 2026.` },
    { callout: `**Engine note.** Our model has no REIT layout. Its forecast "net cash" line falls by about ₹${n0(-(M.forecast.F.treasury[2] - M.forecast.F.treasury[0]) / 2)} cr a year because it pays the full DPU out of accounting profit plus depreciation; in practice part of each distribution is funded by deferred tax and the North Commercial Portfolio's cash, and SPV loan repayments are internal. This affects only the statements, not the target.` },
  ],
};

module.exports = { financials, distributions, balance, RD };
Object.assign(module.exports, require('./BIRET.statements'));

if (require.main === module) {
  const B = require('./BIRET.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'BIRET', listing: 'NSE: BIRET · BSE: 543261', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Real estate & REITs', cover: B.cover, sections: B.sections({ financials, distributions, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
