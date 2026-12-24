// Bank of Maharashtra report, part 3: deposit franchise and funding, loan book, spread and NIM, asset quality.
const X = require('./MAHABANK.ctx');
const { SG, F, fin, fi, n0, n1, n2, pc, Q1, K, AK, AS, A } = X;
const fy = AK.map(a => a.fy), yrs = SG.annual;

const franchise = {
  id: 'franchise', nav: 'Deposits & funding', kicker: 'Funding', title: 'The deposit franchise: CASA above 50% is the edge, but deposits now grow 8-10 points slower than loans',
  blocks: [
    { p: `Deposits were ₹${n0(Q1.deposits)} cr at Jun-2026 (+${Q1.depYoY}% YoY, but below ₹${n0(Q1.depositsMar26)} cr at Mar-2026 as seasonal current-account balances ran off). CASA was ${AK[4].casa}% of deposits in FY26 (${AK[0].casa}% in FY22): the high share comes from state-government and public-sector current accounts and a large savings base in Maharashtra. Cost of deposits was ${Q1.costOfDeposits}% in Q1FY27 (4.47% in Q3FY26). The weak spot is growth: with loans growing 20%+ and deposits 13-14%, the credit-deposit ratio reached ${Q1.cdRatio}%, borrowings rose from ₹${n0(A.borrowings[9])} cr (Mar-24) to ₹${n0(A.borrowings[11])} cr (Mar-26), and the bank plans ₹10,000 cr of infrastructure bonds in FY27.` },
    { pair: [
      { type: 'column', title: 'Deposits vs gross advances: the gap is closing', unit: 'At March (₹ \'000 crore)', x: fy, series: [{ name: 'Deposits', values: yrs.map(r => Math.round(r.deposits / 1000)), fmt: 'num' }, { name: 'Gross advances', values: yrs.map(r => Math.round(r.grossAdv / 1000)), fmt: 'num' }], labels: 'all', source: 'AR FY26 p.28' },
      { type: 'line', title: 'Cost of funds ~4.3%: low, and we hold it there', unit: 'Interest expended ÷ average deposits + borrowings (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'all', min: 2, max: 6, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**What the engine does and does not model:** our model treats deposits and borrowings as one funding line that balances the sheet, priced at one blended cost of funds (${AS.costOfFunds.map(v => v + '%').join(' / ')} for FY27-29E). It does not model CASA separately, the cash reserve ratio (CRR) or statutory liquidity ratio (SLR); investments and cash are held at their FY26 share of advances. CASA and the CD ratio are tracked as reported KPIs. If CASA slipped below 50% as term deposits fund growth, our cost of funds would be too low.` },
  ],
};

const loans = {
  id: 'loans', nav: 'Loan book', kicker: 'Lending', title: 'The loan book: 20%+ growth led by retail; we model 18% / 16% / 15%',
  blocks: [
    { p: `Gross advances grew ${Q1.advYoY}% YoY to ₹${n0(Q1.grossAdv)} cr at Jun-2026. Retail (+${Q1.ramYoY.retail}%), agriculture (+${Q1.ramYoY.agri}%) and MSME (+${Q1.ramYoY.msme}%) all grew 23-29%; corporate loans grew too, keeping the RAM-to-corporate mix near the 60:40 target. Management guides 18% advances growth for FY27 against 14-15% deposit growth (FY27 guidance, reaffirmed after Q1). HSIE models an 18% CAGR to FY28E. Our 18% / 16% / 15% assumes growth slows toward what deposits and capital can fund.` },
    { pair: [
      { type: 'column', title: 'Net advances growth: 18-29% a year since FY22', unit: 'Growth in net advances (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', source: 'Company; GAM estimates' },
      { type: 'line', title: 'RAM share: ~60% of gross advances', unit: 'Retail + agri + MSME ÷ gross advances (%)', x: fy, series: [{ name: 'RAM share', values: yrs.map(r => Math.round((r.retail + r.agri + r.msme) / r.grossAdv * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 50, max: 70, source: 'AR FY26 p.28; GAM arithmetic' },
    ] },
    { callout: '**The engine has one loan line.** It does not model products, risk weights or priority-sector targets; a mix shift shows up only through our yield and credit-cost assumptions. Agriculture (14% of the book) carries the highest NPA ratio (7.96% at Mar-2024, Q4FY24 presentation) and is exposed to farm-loan waivers.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: best among PSU banks at ~3.8-3.9%, drifting down with rate cuts',
  blocks: [
    { p: `On the company's basis NIM was 3.56% in FY23, 3.92% FY24, 4.00% FY25 and 3.90% FY26 (AR FY26), then ${Q1.nim}% in Q1FY27 (${Q1.nimPrev}% a year earlier; ${Q1.nimCall}% cited on the call), still above the 3.75% guidance floor. Yield on advances fell from 8.95% (Q3FY26) to ${Q1.yieldOnAdvances}% (Q1FY27) as repo-linked loans repriced; cost of deposits fell less (4.47% to ${Q1.costOfDeposits}%). Our engine measures NII against average advances only, so its NIM is higher (~5%), but the direction is the same.` },
    { pair: [
      { type: 'line', title: 'Our basis: yield on advances and cost of funds', unit: '% (interest earned ÷ average advances; interest expended ÷ average funding)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'ends', min: 2, max: 14, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'NII ÷ average advances, our basis: easing', unit: '%', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'NIM (advances basis)', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 4, max: 6, source: 'GAM estimates' },
    ] },
    { callout: '**Our assumption:** yield on advances (our basis) eases from 11.17% (FY26) to {{F.yieldOnAum.0|pct}} / {{F.yieldOnAum.1|pct}} / {{F.yieldOnAum.2|pct}}; cost of funds {{F.costOfFunds.0|pct}}. NIM on our basis falls from 5.21% to {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}}: roughly a 15-20bp compression on the company\'s basis, toward the 3.75% guidance.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: net NPA 0.13%, 98.6% coverage and a COVID buffer still on the books',
  blocks: [
    { p: `Gross NPA fell from ${AK[0].gnpa}% (FY22) to ${AK[4].gnpa}% (FY26) and stayed at ${Q1.gnpa}% at Jun-2026 (₹${n0(Q1.gnpaCr)} cr); net NPA ${Q1.nnpa}%, provision coverage ${Q1.pcr}% including technical write-offs (91.4% excluding them at Mar-2026, AR FY26). Fresh slippages were ₹${n0(Q1.slippages)} cr in Q1FY27 (about 1.2% annualised) against guidance below 1%; recoveries and write-offs keep the ratios falling. The auditors' emphasis of matter notes an additional COVID-19 contingency provision of ₹1,010 cr held at Mar-2026; ₹250 cr was released in Q1FY27, leaving ₹${n0(Q1.covidLeft)} cr. HSIE also counts ~₹30 bn of ad-hoc buffers that should absorb the move to expected-credit-loss (ECL) provisioning.` },
    { pair: [
      { type: 'column', title: 'Gross and net NPA, FY22-FY26', unit: '% of advances', x: fy, series: [{ name: 'Gross NPA', values: AK.map(a => a.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: AK.map(a => a.nnpa), fmt: 'n2' }], labels: 'all', source: 'AR FY26 p.28' },
      { type: 'column', title: 'Credit cost: lower in FY26 as buffers were released', unit: 'Provisions (excl. tax) ÷ average advances (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 2.2, source: 'Q4FY24 presentation, AR FY26 p.162; GAM estimates' },
    ] },
    { callout: `**Our assumption:** credit cost {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} of average advances (provisions excl. tax, incl. standard-asset provisions for a fast-growing book), near the ~1% guidance and above FY26's 1.13% only slightly. Each 10bp of credit cost is ~₹${n0(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100))} cr of FY28E profit (~${n1(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100)}%). The engine has no stage-wise ECL or NPA forecast.` },
  ],
};

module.exports = { franchise, loans, spread, quality };
