// ICICI Bank report, part 3: deposit franchise and funding, loan book, spread and NIM, asset quality.
const X = require('./ICICIBANK.ctx');
const { C, F, fin, n0, n1, Q1, K, AS } = X;
const q = K.map(k => k.q), BAL = C.balance, yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100);

const franchise = {
  id: 'franchise', nav: 'Deposits & funding', kicker: 'Funding', title: 'The deposit franchise: 39.5% current and savings accounts, and cost of deposits down 44bp in a year',
  blocks: [
    { p: `Deposits were ₹18,33,586 cr at Jun-2026 (+14.0% YoY), 94% of the bank's funding; borrowings ₹1,26,292 cr. Current and savings accounts (CASA, the cheapest money) were 39.5% of period-end deposits and 38.1% on average in Q1FY27, down from 45% in Q4FY22 as savers moved to term deposits when rates rose. The cost of deposits fell from 4.85% (Q1FY26) to 4.41% (Q1FY27) as term deposits repriced after the 2025 rate cuts. With loans growing 19.6% and deposits 14.0%, the domestic credit-to-deposit ratio rose to 87.5% (83.8% a year earlier): growth is starting to outrun deposits, which is why the bank is raising FCNR deposits and borrowings.` },
    { pair: [
      { type: 'column', title: 'Deposits compound at ~14% a year', unit: 'Total deposits at March, standalone (₹ \'000 crore)', x: yrs, series: [{ name: 'Deposits', values: yrs.map(y => Math.round(BAL[y].deposits / 1000)), fmt: 'num' }], labels: 'all', source: 'Performance reviews Q4FY22, Q4FY24, Q4FY26' },
      { type: 'line', title: 'Cost of funds: 4.5% in FY26 on our basis, held near 4.35-4.4%', unit: 'Interest expended ÷ average deposits + borrowings, standalone (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'all', min: 2, max: 6, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**What the engine does and does not model:** deposits and borrowings are one funding line that balances the sheet, at one blended cost (${AS.costOfFunds.map(v => v + '%').join(' / ')} for FY27-29E). It does not model CASA, the cash reserve ratio (CRR), the statutory liquidity ratio (SLR) or the liquidity coverage ratio; we hold investments and cash at their FY26 share of advances. CASA is tracked as a reported KPI.` },
  ],
};

const loans = {
  id: 'loans', nav: 'Loan book', kicker: 'Lending', title: 'The loan book: growth moved from retail to business banking, rural and corporate',
  blocks: [
    { p: 'Advances grew 19.6% YoY to ₹16,31,260 cr at Jun-2026. Retail (49.2% of loans) grew only 12.0%: mortgages +14.6%, personal loans +12.9%, auto +3.6%, credit cards −1.9%. The growth came from business banking (+28.2%), rural (+35.4%), domestic corporate (+18.5%) and overseas (+52.5%, from a small base). Lending to NBFCs and housing finance companies was ₹92,052 cr (4.5% of advances) and to builders ₹74,721 cr (4.3%), of which 0.7% was rated BB or below or non-performing (call, 18-Jul-2026). The top 20 borrowers were 6.5% of exposure, all rated A- or better internally.' },
    { pair: [
      { type: 'column', title: 'Advances, FY21-FY26', unit: 'Net advances at March, standalone (₹ \'000 crore)', x: yrs, series: [{ name: 'Advances', values: yrs.map(y => Math.round(BAL[y].advances / 1000)), fmt: 'num' }], labels: 'all', source: 'Performance reviews' },
      { type: 'hbar', title: 'Growth by book, Jun-2026 YoY', unit: '%', x: ['Overseas', 'Rural', 'Business banking', 'Corporate', 'Mortgages', 'Personal loans', 'Auto', 'Credit cards'], series: [{ name: 'YoY', values: [52.5, 35.4, 28.2, 18.5, 14.6, 12.9, 3.6, -1.9], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 investor presentation p.14-15' },
    ] },
    { callout: '**The engine has one loan line.** It does not model products, risk weights or securitisation; a mix shift shows up only through our yield and credit-cost assumptions. We grow advances {{F.aumGrowth.0|pct0}} / {{F.aumGrowth.1|pct0}} / {{F.aumGrowth.2|pct0}} in FY27-29E.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: NIM held at 4.3-4.4% through the rate cuts; we keep it flat',
  blocks: [
    { p: 'On the company\'s basis (NII ÷ average interest-earning assets) NIM was 4.32% in FY26 and 4.36% in Q1FY27 (4.28% without 8bp of interest on income-tax refunds), against 4.34% in Q1FY26. 57% of domestic loans reprice with the repo rate or other external benchmarks, 13% with MCLR and 30% are fixed, so loan yields followed the 2025 cuts; deposit costs followed with a lag. Management expects margins to be "range bound", with some pressure if FCNR deposits are raised with leverage. Our engine measures NII against average advances only, so its NIM is higher (~6%), but the direction is the same.' },
    { pair: [
      { type: 'line', title: 'Our basis: yield on advances and cost of funds', unit: '% (interest earned ÷ average advances; interest expended ÷ average funding)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'ends', min: 2, max: 14, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'NII ÷ average advances, our basis', unit: '%', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NIM (advances basis)', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 4, max: 7, source: 'GAM estimates' },
    ] },
    { callout: '**Our assumption:** yield on advances {{F.yieldOnAum.0|pct}} in FY27E and {{F.yieldOnAum.1|pct}} after (11.74% in FY26), cost of funds {{F.costOfFunds.0|pct}}-{{F.costOfFunds.2|pct}}. NIM on our basis {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}}: slightly lower each year as cheaper corporate and overseas loans grow faster. Anand Rathi models company NIM of 4.3% for FY27-28E; we are consistent with that.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: net NPA 0.35%, ₹22,963 cr of non-specific provisions, and a normal credit cost of ~50bp',
  blocks: [
    { p: `Gross NPA fell from 2.16% (Mar-24) to 1.40% (Mar-26) and 1.38% at Jun-2026 (₹23,847 cr); net NPA was 0.35% (₹5,908 cr) with provision coverage of 74.7%. Gross additions were ₹5,552 cr in Q1FY27 (₹4,331 cr retail and rural, incl. ₹706 cr seasonal kisan-credit-card NPAs; ₹1,221 cr corporate and business banking), recoveries and upgrades ₹2,845 cr, write-offs ₹1,673 cr. Provisions were only 32bp of advances because of a large recovery through the NCLT on an account sold earlier to NARCL; management calls ~50bp the normal level. Beyond specific provisions the bank holds ₹22,963 cr (1.4% of loans), incl. ₹13,100 cr of contingency provisions and the ₹1,283 cr RBI-directed agri provision.` },
    { pair: [
      { type: 'column', title: 'Gross and net NPA at March', unit: '% of customer assets, standalone', x: ['FY24', 'FY25', 'FY26', 'Jun-26'], series: [{ name: 'Gross NPA', values: [2.16, 1.67, 1.40, 1.38], fmt: 'n2' }, { name: 'Net NPA', values: [0.42, 0.39, 0.33, 0.35], fmt: 'n2' }], labels: 'all', source: 'Performance reviews Q4FY24, Q4FY26, Q1FY27' },
      { type: 'column', title: 'Provisions: 2.2% of advances in FY21, under 0.4% since FY24', unit: 'Provisions and contingencies (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Provisions', ref: 'fin.provisions', fmt: 'num' }], labels: 'all', source: 'Performance reviews; GAM estimates' },
    ] },
    { callout: `**Our assumption:** credit cost {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} of average advances: FY27E is Q1's 32bp plus the normal 50bp for the rest of the year; 50bp from FY28E as ECL starts. We do not release any of the ₹13,100 cr contingency buffer. Each 10bp of credit cost is ~₹${n0(cc10)} cr of FY28E profit (~${n1(cc10 / F.pat[1] * 100)}%). The engine has no stage-wise ECL or NPA forecast.` },
  ],
};

module.exports = { franchise, loans, spread, quality };
