// Federal Bank report, part 3: deposit franchise and funding, loan book, spread and NIM, asset quality.
const X = require('./FEDERALBNK.ctx');
const { C, SG, F, fin, fi, n0, n1, n2, pc, Q1, K, AK, AS } = X;
const q = K.map(k => k.q), fy = AK.map(a => a.fy);

const franchise = {
  id: 'franchise', nav: 'Deposits & funding', kicker: 'Funding', title: 'The deposit franchise: granular, NRI-heavy and getting cheaper, but CASA is still below the industry',
  blocks: [
    { p: `Deposits were ₹${n0(Q1.deposits)} cr at Jun-2026 (+${Q1.depYoY}% YoY), 94% of the bank's funding; borrowings were only ₹${n0(Q1.borrowings)} cr (4.6% of total assets). CASA (current and savings accounts, the cheapest money) was 32.2% of deposits, up from 30.4% a year earlier, and CASA plus retail term deposits below ₹3 crore were 85%. Average CASA grew 23% YoY. The loan-to-deposit ratio was 86.7% and the liquidity coverage ratio is being run at 115-120% (from 135-140%), which frees money to lend but leaves less slack (Sep-2026 investor presentation).` },
    { pair: [
      { type: 'column', title: 'Deposits compound at ~15% a year', unit: 'Total deposits at March, standalone (₹ \'000 crore)', x: fy, series: [{ name: 'Deposits', values: AK.map(a => Math.round(a.deposits / 1000)), fmt: 'num' }], labels: 'all', source: 'AR FY26 p.58-59' },
      { type: 'line', title: 'Cost of funds: from 5.9% to 5.4% (our basis)', unit: 'Interest expended ÷ average deposits + borrowings, consolidated (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'all', min: 3, max: 7, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**What the engine does and does not model:** our model treats deposits and borrowings as one funding line that balances the sheet, priced at one blended cost of funds (${AS.costOfFunds.map(v => v + '%').join(' / ')} for FY27-29E). It does not model CASA separately, the cash reserve ratio (CRR) or statutory liquidity ratio (SLR); we hold investments + cash at their FY26 share of advances instead. CASA and liquidity are tracked as reported KPIs above.` },
  ],
};

const loans = {
  id: 'loans', nav: 'Loan book', kicker: 'Lending', title: 'The loan book: 15% growth, a slow shift toward higher yields',
  blocks: [
    { p: `Net advances grew 15% YoY to ₹${n0(Q1.netAdvances)} cr at Jun-2026 (+5% QoQ; gross +13.4% YoY). Growth came from commercial banking (+${Q1.commercialBankingYoY}%), gold loans (+${Q1.goldYoY}%), credit cards (+${Q1.cardsYoY}%), CV/CE (+${Q1.cvceYoY}%) and LAP (+${Q1.lapYoY}%); corporate lending grew ${Q1.corporateYoY}% and was "partly opportunistic" (management, via ICICI Direct). Unsecured retail is under 5% of the book and microfinance about 1%: Federal has stayed out of the segments that hurt mid-size peers in 2024-26.` },
    { pair: [
      { type: 'column', title: 'Standalone advances, FY22-FY26', unit: 'Net advances at March (₹ \'000 crore)', x: fy, series: [{ name: 'Advances', values: AK.map(a => Math.round(a.advancesSa / 1000)), fmt: 'num' }], labels: 'all', source: 'AR FY26 p.58-59' },
      { type: 'column', title: 'Growth we model: 15-16% a year', unit: 'Consolidated advances growth (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', source: 'GAM estimates' },
    ] },
    { callout: '**The engine has one loan line.** It does not model products, risk weights or securitisation; a mix shift shows up only through our yield and credit-cost assumptions. The Standard Chartered card portfolio (terms undisclosed) is not in our numbers.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: deposit repricing lifted NIM from 2.94% to 3.33%; most of that tailwind is now in the price',
  blocks: [
    { p: 'On the company\'s basis (NII ÷ average interest-earning assets) NIM was 3.37% in FY23, 3.20% FY24, 3.13% FY25 and 3.24% FY26, then 3.33% in Q1FY27 after 2.94% in Q1FY26. Our engine measures NII against average advances only, so its NIM is higher (~4.6%), but the direction is the same. Yield on net advances fell from 9.17% to 8.73% over the year as repo-linked loans repriced; cost of deposits fell faster (5.78% to 5.21%).' },
    { pair: [
      { type: 'line', title: 'Our basis: yield on advances and cost of funds', unit: '% (interest earned ÷ average advances; interest expended ÷ average funding)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'ends', min: 3, max: 13, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'NII ÷ average advances, our basis', unit: '%', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NIM (advances basis)', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 3.5, max: 5, source: 'GAM estimates' },
    ] },
    { callout: `**Our assumption:** yield on advances eases from 11.36% (FY26, incl. ₹456 cr IT-refund interest) to {{F.yieldOnAum.0|pct}} in FY27E and {{F.yieldOnAum.1|pct}} after; cost of funds {{F.costOfFunds.0|pct}}. That keeps NIM (our basis) at {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}}: flat, not rising. Brokers who pay 1.8-2.0x book assume NIM climbs to ~3.4% (Anand Rathi) as the mix shifts; ICICI Direct expects the repricing benefit to fade after Q2FY27.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: the cleanest book in a decade, and a floating provision for the ECL switch',
  blocks: [
    { p: `Gross NPA fell from 2.80% (FY22) to 1.62% (FY26) and 1.52% at Jun-2026 (₹${n0(Q1.gnpaCr)} cr); net NPA to 0.18% (₹${n0(Q1.nnpaCr)} cr), with provision coverage of 87.4%. Fresh slippages were ₹409 cr in Q1FY27 (0.61% annualised) and credit cost 41bp. In Q4FY26 the bank used a one-off ₹456 cr of interest on a tax refund to create a floating NPA provision of the same size, a buffer for the move to expected-credit-loss (ECL) provisioning. Agri and microfinance NPAs (₹1,349 cr) are the largest pool after retail (₹1,513 cr).` },
    { pair: [
      { type: 'column', title: 'Gross and net NPA, FY22-FY26', unit: '% of advances, standalone', x: fy, series: [{ name: 'Gross NPA', values: AK.map(a => a.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: AK.map(a => a.nnpa), fmt: 'n2' }], labels: 'all', source: 'AR FY26 p.58-59' },
      { type: 'column', title: 'Provision coverage: 66% to 87%', unit: 'Provision coverage ratio, excl. technical write-offs (%)', x: fy, series: [{ name: 'PCR', values: AK.map(a => a.pcr), fmt: 'pct' }], labels: 'all', min: 50, max: 95, source: 'AR FY26 p.58-59' },
    ] },
    { callout: `**Our assumption:** credit cost {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} of average advances (consolidated, incl. Fedfina), inside management's 50-60bp through-the-cycle target. HSIE assumes ~65bp on MSME stress. Each 10bp of credit cost is ~₹${n0(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100))} cr of FY28E profit (~${n1(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100)}%). The engine has no stage-wise ECL or NPA forecast; the ECL transition impact is not in our numbers.` },
  ],
};

module.exports = { franchise, loans, spread, quality };
