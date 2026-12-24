// IDFC First Bank report, part 4: funding and liquidity, capital, ROA → ROE tree. Moat, guidance and earnings quality in part4b.
const X = require('./IDFCFIRSTB.ctx');
const { C, SG, F, A, fin, fi, n0, n1, n2, pc, Q1, K26, AS } = X;
const FU = Object.fromEntries(SG.funding.map(r => [r.q, r]));

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funding: from 9% retail deposits to 69% in seven years; the expensive IDFC bonds are gone',
  blocks: [
    { p: `At the merger (Dec-2018) IDFC First was funded mostly by wholesale money: legacy infrastructure bonds of ₹26,819 cr, other borrowings of ₹30,834 cr and certificates of deposit of ₹22,312 cr, with only ₹38,455 cr of customer deposits (CASA ratio 8.7%). By Jun-2026 retail deposits were 69% of deposits plus borrowings, borrowings ~10% and certificates of deposit below 4%. Customer deposits were ₹${n0(Q1.customerDeposits)} cr, CASA ₹${n0(Q1.casa)} cr (${Q1.casaRatio}%), and the average liquidity coverage ratio 116% (114% in Q4FY26). The bank says its share of retail LCR deposits is the highest among private banks. The trade-off is cost: the bank pays up for savings deposits and runs 1,155 branches, and its retail-liabilities business still loses money on internal pricing (cost-to-income 148% in FY26, targeted at ~100% in four to five years).` },
    { exhibit: { type: 'table', title: 'Deposits and borrowings (₹ crore)', head: ['', 'Dec-18 (merger)', 'Jun-25', 'Mar-26', 'Jun-26'], rows: [
      ['CASA deposits', '5,274', n0(FU.Q1FY26.casa), n0(FU.Q4FY26.casa), n0(FU.Q1FY27.casa)],
      ['Term deposits', '33,181', n0(FU.Q1FY26.termDeposits), n0(FU.Q4FY26.termDeposits), n0(FU.Q1FY27.termDeposits)],
      ['Certificates of deposit', '22,312', n0(FU.Q1FY26.cd), n0(FU.Q4FY26.cd), n0(FU.Q1FY27.cd)],
      ['Borrowings (excl. money market; incl. ₹4,500 cr Tier II)', '57,652', n0(FU.Q1FY26.borrowings), n0(FU.Q4FY26.borrowings), n0(FU.Q1FY27.borrowings)],
      ['CASA ratio', '8.7%', `${FU.Q1FY26.casaRatio}%`, `${FU.Q4FY26.casaRatio}%`, `${FU.Q1FY27.casaRatio}%`],
    ], source: 'Q1FY27 deck p19' } },
    { callout: '**What the engine does not see:** our lender model treats deposits and borrowings as one funding line at one cost, so it cannot show the CASA mix, the cash reserve ratio (CRR) or the statutory liquidity ratio (SLR) bonds banks must hold. We hold investments and cash at a fixed share of loans (FY26 ratio) and take the funding cost from the company\'s guidance. A faster shift to CASA would lower the cost of funds below our {{F.costOfFunds.1|pct}} (FY28E).' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital', kicker: 'Capital', title: 'Capital: CET1 13.3% today, consumed by ~20% growth; another raise is likely within two to three years',
  blocks: [
    { p: `CET1 was ${Q1.cet1}% and total capital ${Q1.crar}% at Jun-2026 (13.73% / 15.60% at Mar-2026), on risk-weighted assets of ₹${n0(Q1.rwa)} cr (${n0(Q1.rwa / Q1.loans * 100)}% of loans). The ₹7,500 cr raised from Warburg Pincus (₹4,876 cr) and ADIA (₹2,624 cr) through CCPS at ₹60 in 2025 added roughly 2.5pp of CET1 (our arithmetic: ₹7,500 cr ÷ ~₹2.9 lakh cr of risk-weighted assets). Growth eats capital: if risk-weighted assets grow ~20% a year and the bank retains ~90% of a ~9-12% ROE, CET1 falls by roughly 1-1.5pp a year (our arithmetic). Our model has no risk weights; its proxy, equity ÷ loans, falls from {{fin.equityToAum.11|pct}} (Mar-26) to {{F.equityToAum.2|pct}} (Mar-29E). We put no raise in the base case because none was announced by 30-Sep-2026, but a raise in FY28-29 would dilute book per share if done near book.` },
    { exhibit: { type: 'table', title: 'Capital adequacy (₹ crore)', head: ['', 'Jun-25', 'Mar-26', 'Jun-26'], rows: [
      ['Common equity (CET1 capital)', '37,058', '45,427', '47,341'], ['Tier 2 capital', '6,422', '6,186', '6,126'], ['Risk-weighted assets', '2,89,625', '3,30,919', '3,55,232'],
      ['CET1 ratio', '12.80%', '13.73%', '13.33%'], ['Total capital ratio (CRAR)', '15.01%', '15.60%', '15.05%'],
    ], source: 'Q1FY27 deck p60 (Jun-25 and Jun-26 include the quarter\'s profit; the Q1 op-risk RWA reset cost ~30bp)' } },
  ],
};

// ROA tree on average total assets (engine lines; FY26 actual, FY27-29E ours)
const avgTa = i => (fin.totalAssets[i] + fin.totalAssets[i - 1]) / 2;
const cols = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const pctTa = (k, sgn = 1) => cols.map(i => `${n2(sgn * fin[k][i] / avgTa(i) * 100)}%`);
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: a 6%+ income margin eaten by a ~4% cost base',
  blocks: [
    { p: 'The tree shows where each rupee of assets goes. IDFC First earns more on its assets than most banks (NII plus fees ~6.5-7% of average assets), but spends ~5% on costs and ~1.3-1.6% on provisions, leaving ~1% ROA in a good year. At ~9-10x assets to equity, that is a ~9-12% ROE. Management\'s long-run "1.7-1.8% ROA" would need costs to fall by ~0.7pp of assets with income held, which is what its business-level cost-to-income targets imply over four to five years.' },
    { exhibit: { type: 'table', title: 'ROA tree (% of average total assets)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Net interest income', ...pctTa('nii')], ['Fee & other income', ...pctTa('feeIncome')], ['Operating expenses', ...pctTa('opex', -1)],
      ['Provisions', ...pctTa('provisions', -1)], ['Treasury & other income', ...pctTa('otherIncome')], ['Tax', ...pctTa('tax', -1)],
      { hl: true, cells: ['**ROA**', ...cols.map(i => `**${n2(fin.roa[i])}%**`)] },
      ['× Average assets ÷ average equity', ...cols.map(i => `${n1(avgTa(i) / ((fin.netWorth[i] + fin.netWorth[i - 1]) / 2))}x`)],
      { hl: true, cells: ['**ROE**', ...cols.map(i => `**${n1(fin.roe[i])}%**`)] },
    ], source: 'Screener.in (consolidated; fees moved into income by our patch), GAM estimates. FY26 opex includes the ₹646 cr fraud charge (0.17% of assets)' } },
    { callout: `**So what:** every 0.1pp of assets cut from costs is worth ~₹${n0(0.001 * avgTa(cols[4]) * (1 - AS.taxRate[1] / 100))} cr of FY28E profit (~${n0(0.001 * avgTa(cols[4]) * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100)}%). That is why the cost-to-income ratio, not loan growth, decides the stock.` },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./IDFCFIRSTB.part4b') };
