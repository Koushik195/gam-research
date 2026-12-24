// IFCI report, part 2: what the company does, history and corporate actions, SHCIL and the NSE stake, industry and
// tailwind test.
const X = require('./IFCI.ctx');
const { C, K, K26, QS, SH, n0, n1, price, shares, lookNse, nseVal, remarkOwners, TAX } = X;

const business = {
  id: 'business', nav: 'What IFCI does', kicker: 'The business', title: 'What IFCI does: collects old loans, runs government schemes, and owns most of SHCIL',
  blocks: [
    { p: 'IFCI Ltd (Industrial Finance Corporation of India, set up by the IFC Act of 1948 and a company since 1993) was India\'s first development finance institution: a long-term lender to industry. It no longer lends. Its Q1FY27 results say it "has not been taking any fresh loan exposure", so its standard loans run off and the NPA ratio rises. What is left has four parts:' },
    { exhibit: { type: 'table', title: 'The four parts of IFCI (FY26 unless stated)', head: ['Part', 'What it is', 'Size', 'What it earns'], wide: [1, 3], rows: [
      ['Legacy loan book (IFCI standalone)', 'Corporate and infrastructure loans made before FY22, now in recovery', `Gross NPA ₹${n0(K26.gnpa)} cr (${K26.gnpaPct}%); net loans ₹${n0(K26.loansNet)} cr (consolidated)`, `Interest ₹341 cr standalone (incl. ₹93 cr on Stage 3 loans written off at once); impairment ₹${n0(K26.standaloneImpairment)} cr`],
      ['Government mandates', 'Nodal / project-management agency for PLI schemes, the Sugar Development Fund and others', 'No balance sheet', 'Standalone fees and commission ₹79 cr'],
      ['StockHolding (SHCIL), 52.86%', 'India\'s largest custodian; depository participant; Central Record Keeping Agency for e-stamping; held ~4.44% of NSE', `Net worth ~₹${n0(SH.fy26.shareCapital + SH.fy26.reserves)} cr; income ₹${n0(SH.fy26.turnover)} cr`, `PAT ~₹${n0(SH.fy26.pat)} cr (incl. NSE dividends)`],
      ['Other subsidiaries', 'IFCI Factors (99.9%), IIDL real estate (100%), IFCI Venture Capital (98.6%), IFCI Financial Services broking (94.8%), MPCON (79.7%)', 'Small', 'Mixed; IFCI Factors has negative reserves'],
    ], source: 'AR FY26 (Board\'s report, AOC-1 p106, consolidated statements); Q1FY27 results (11-Aug-2026). AOC-1 figures are read from a rotated table and are approximate.' } },
    { callout: '**So what:** IFCI is best read as a holding company. In FY26 the consolidated group earned ₹435 cr; IFCI itself earned ₹52 cr, and SHCIL\'s other shareholders took ₹254 cr. The questions that matter are what SHCIL and its NSE shares are worth, and how much of that value reaches IFCI\'s minority shareholders.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: pioneer, incubator, casualty, ward of the state',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: [
      ['1948', 'Created by the IFC Act as India\'s first DFI', 'Cheap, protected funding; long-term loans to industry'],
      ['1986', 'Co-founded StockHolding (SHCIL) with other institutions', 'IFCI ends up with 52.86%'],
      ['1993-99', 'Converted to a company, listed; renamed IFCI Ltd', 'Lost access to cheap statutory funding after 1991'],
      ['FY17-FY23', 'Bad loans: owners\' losses in FY17 and FY19-FY23 (₹1,942 cr in FY21, ₹1,831 cr in FY22)', 'Book per share fell from ₹29 (FY16) to ₹11 (FY22)'],
      ['FY18-FY25', 'Repeated GoI capital infusions (preferential allotments, application money)', 'Equity capital ₹1,662 cr (FY17) → ₹2,694 cr; government 55.5% → 72.6%'],
      ['FY22', 'Fresh lending stopped', 'Run-off: borrowings cut from ₹28,598 cr (FY16) to ₹3,523 cr (FY26)'],
      ['18-Apr-2024', '12.40 cr shares to GoI at ₹40.33 (₹500 cr)', '+5.0% shares'],
      ['22-Nov-2024', 'DFS in-principle approval to consider consolidating the IFCI group; board approval', 'No scheme or swap ratio yet'],
      ['28-Feb-2025', '8.07 cr shares to GoI at ₹61.94 (₹500 cr)', '+3.1% shares; 269.43 cr shares since'],
      ['FY25', 'NSE stake (via SHCIL) marked up through OCI: ₹7,157 cr fair-value gain', 'Owners\' book ₹4,535 cr → ₹8,691 cr'],
      ['17-24 Sep 2026', 'NSE IPO at ₹1,785 (all offer for sale); SHCIL sells 61,87,500 shares; NSE lists on BSE', 'NSE stake now has a market price'],
    ], source: 'AR FY25, AR FY26, Q1FY27 results; Screener.in; NSE IPO (HDFC Sky IPO page; Business Today 17-Sep-2026, 24-Sep-2026)' } },
    { callout: '**The pattern:** each time IFCI ran short of capital the government put in more and took more of the company. Minority shareholders were diluted at whatever the market price was. The Apr-2024 and Feb-2025 allotments (₹1,000 cr) were the latest; the capital ratio is still negative, so they may not be the last.' },
  ],
};

const perShare = v => n1(v / shares);
const shcil = {
  id: 'shcil', nav: 'SHCIL and the NSE stake', kicker: 'The asset', title: 'SHCIL and its NSE stake: the reason the stock is worth anything',
  blocks: [
    { p: `StockHolding is the custodian for many Indian institutional investors, a large depository participant and the government-appointed Central Record Keeping Agency for e-stamping. IFCI owns 52.86%; banks and insurers own most of the rest. In FY26 SHCIL earned ~₹${n0(SH.fy26.pat)} cr on income of ~₹${n0(SH.fy26.turnover)} cr (AOC-1). A large part of that profit is NSE's dividend: consolidated dividend income was ₹${n0(K26.dividendIncome)} cr in FY26 (₹204 cr in FY25), consistent with NSE's dividend on ~11 cr shares. Outside the NSE dividend, SHCIL earned roughly ₹${n0(X.shcilCorePat)} cr (our estimate).` },
    { exhibit: { type: 'table', title: 'The NSE stake, step by step (₹ crore unless stated)', head: ['Step', 'Figure', 'Source / note'], wide: [2], rows: [
      ['NSE shares outstanding', '247.5 cr', 'NSE RHP (HDFC Sky IPO page)'],
      ['SHCIL\'s stake', `${SH.nseStakePct}% ≈ ${SH.nseSharesApprox.toFixed(2)} cr shares`, 'Business Today (17-Sep-2026); share count is our arithmetic'],
      ['Carried at Mar-26 (FVTOCI unlisted equity)', n0(K26.fvociEquity), `AR FY26 note 8 (≈ ₹${n0(K26.fvociEquity / SH.nseSharesApprox)} per NSE share)`],
      ['Sold in the IPO', '61,87,500 shares at ₹1,785 ≈ ₹1,104 cr', 'Business Today (17-Sep-2026), citing the RHP'],
      ['Value at the 30-Sep-2026 close (₹1,763.05)', n0(nseVal), 'Screener (BSE 544937); IPO shares valued at the close'],
      ['Fair-value gain vs Mar-26', n0(X.nseUplift), 'Goes through OCI, not profit'],
      [`IFCI's share after ${(TAX * 100).toFixed(2)}% deferred tax`, `${n0(remarkOwners)} (₹${perShare(remarkOwners)} a share)`, 'GAM; in our FY27E book'],
      ['IFCI\'s look-through NSE value after tax', `${n0(lookNse)} (₹${perShare(lookNse)} a share)`, `vs IFCI market value ₹${n0(X.mcap)} cr at ₹${n1(price)}`],
    ], source: 'GAM Research arithmetic on the sources shown' } },
    { callout: `**So what:** the NSE stake was IFCI's hidden asset; since 24-Sep-2026 it is a quoted one. It explains ₹${perShare(lookNse)} of IFCI's ₹${n1(price)} share price. The rest has to come from SHCIL's own business, IFCI's other assets less its debts, and hope about the consolidation. Unlike the NSE stake, SHCIL's cash does not reach IFCI unless SHCIL pays it out: IFCI gets 52.86% of SHCIL's dividends and nothing else.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & tailwind test', kicker: 'Industry', title: 'Industry: the DFI model is gone; the tailwind is in market infrastructure, and it reaches IFCI only through SHCIL',
  blocks: [
    { p: X.D.industry },
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach IFCI?', 'Why'], wide: [2], rows: [
      ['Credit growth in India', 'No', 'IFCI cannot lend with a negative capital ratio'],
      ['Infrastructure / development finance push', 'No', 'The government built NaBFID (2021) instead of reviving IFCI'],
      ['Capital-market activity (demat accounts, custody assets)', 'Partly', 'Through SHCIL\'s fees, 52.86% owned'],
      ['NSE\'s listing and growth', 'Partly', `Through SHCIL\'s ~4.44% (≈₹${perShare(lookNse)} a share after tax), marked to market from FY27`],
      ['Stamp-duty digitisation (e-stamping)', 'Partly', 'SHCIL is the record-keeping agency'],
      ['Government scheme administration (PLI)', 'Yes, small', 'Standalone fees ₹79 cr in FY26'],
    ], source: 'GAM Research' } },
  ],
};

module.exports = { business, history, shcil, industry };
