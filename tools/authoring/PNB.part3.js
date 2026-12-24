// PNB report, part 3: deposit franchise and funding, loan book, spread and NIM, asset quality.
const X = require('./PNB.ctx');
const { SG, F, fin, n0, n1, n2, pc, Q1, K, AK, AS, kq, G27 } = X;
const fy = AK.map(a => a.fy), DP = SG.depositsQ1FY27, LB = SG.loanBookQ1FY27;
const qs = ['Q1FY26', 'Q4FY26', 'Q1FY27'];

const franchise = {
  id: 'franchise', nav: 'Deposits & funding', kicker: 'Funding', title: 'The deposit franchise: ₹17 lakh crore, 37% CASA, but growing slower than loans',
  blocks: [
    { p: `Deposits were ₹${n0(Q1.deposits)} cr at Jun-2026 (+${Q1.depYoY}% YoY) against advances growth of ${Q1.advYoY}%; borrowings were ₹${n0(Q1.borrowings)} cr. Savings deposits were ₹${n0(DP.savings)} cr and current deposits ₹${n0(DP.current)} cr, a CASA ratio of ${DP.casaShare}% (37% a year earlier; FY27 guidance 38%). The credit-deposit ratio was ${Q1.cdRatio}%. The bank is raising up to US$${Q1.fcnrTargetUsdBn} bn in foreign-currency NRI deposits (FCNR(B), US$${Q1.fcnrRaisedUsdM} m by mid-July), which management says are exempt from the cash-reserve and statutory-liquidity requirements under the RBI window (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: 'Deposits +34% in three years', unit: 'Total deposits at March, standalone (₹ \'000 crore)', x: fy, series: [{ name: 'Deposits', values: AK.map(a => Math.round(a.deposits / 1000)), fmt: 'num' }], labels: 'all', source: 'AR FY26 p.34' },
      { type: 'line', title: 'Cost of deposits: 4.10% → 5.23% → 5.16%', unit: 'Cost of deposits, standalone (%), and our cost of funds (consolidated)', x: fy, series: [{ name: 'Cost of deposits', values: AK.map(a => a.costOfDeposits), fmt: 'n2' }, { name: 'Cost of funds (our basis)', values: fy.map(l => Math.round(fin.costOfFunds[fin.labels.indexOf(l)] * 100) / 100), fmt: 'n2' }], labels: 'ends', min: 3, max: 6, source: 'AR FY26 p.34; Screener.in' },
    ] },
    { callout: `**What the engine does and does not model:** deposits and borrowings are one funding line that balances the sheet, priced at a blended cost of funds (${AS.costOfFunds.map(v => v + '%').join(' / ')} for FY27-29E). CASA, the cash reserve ratio (CRR) and statutory liquidity ratio (SLR) are not modelled; we hold investments + cash with the RBI at ${AS.bs.liquidityPctOfAum.join(' / ')}% of advances (47% in FY26), easing as the bank lends out surplus liquidity, which is what the 73.8% credit-deposit ratio allows.` },
  ],
};

const loans = {
  id: 'loans', nav: 'Loan book', kicker: 'Lending', title: 'The loan book: 12-14% growth, led by small business and vehicles; corporate kept on a short leash',
  blocks: [
    { p: `Global gross advances grew ${Q1.advYoY}% YoY to ₹${n0(Q1.globalAdvances)} cr at Jun-2026. RAM (retail, agriculture, MSME) grew ${Q1.ramYoY}% and is ${Q1.ramShare}% of domestic advances: MSME +${Q1.msmeYoY}%, agriculture +${Q1.agriYoY}%, retail +${Q1.retailYoY}% (+${Q1.retailExIbpcYoY}% before IBPC sell-downs), vehicle +${Q1.vehicleYoY}%, housing +${Q1.homeYoY}%. Corporate grew ${Q1.corporateYoY}% and overseas advances ${Q1.overseasYoY}% to ₹${n0(LB.overseasAdvances)} cr. Guidance for FY27 is credit growth of ${G27.credit}.` },
    { pair: [
      { type: 'column', title: 'Standalone advances, FY23-FY26', unit: 'Net advances at March (₹ \'000 crore)', x: fy, series: [{ name: 'Advances', values: AK.map(a => Math.round(a.advancesSa / 1000)), fmt: 'num' }], labels: 'all', source: 'AR FY26 p.34' },
      { type: 'column', title: 'Growth we model: 12-12.5% a year', unit: 'Consolidated net advances growth (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The engine has one loan line.** It does not model products, risk weights or IBPC sell-downs; a mix shift toward MSME and vehicle loans shows up only through our yield and credit-cost assumptions. Our growth (12.5% FY27E, 12% after) sits at the bottom of guidance and below the system\'s 16% in FY26.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: global NIM down from 3.09% to 2.50%; we assume a floor, not a recovery',
  blocks: [
    { p: `On the company's basis (NII ÷ average interest-earning assets) global NIM was ${AK.map(a => `${a.nim}% in ${a.fy}`).join(', ')}, then ${kq('Q1FY27').nimGlobal}% in Q1FY27 (${kq('Q1FY26').nimGlobal}% a year earlier, ${kq('Q4FY26').nimGlobal}% in Q4FY26). Yield on advances fell from 8.34% (FY25) to 7.80% (FY26) as repo-linked loans repriced after the 2025 rate cuts, while cost of deposits barely moved (5.23% to 5.16%). Management guides NIM to ${G27.nim} for FY27 and NII growth of ${G27.niiGrowth}; it missed both FY26 guides (${G27.fy26Delivery.split(': ')[1].split(';').slice(0, 1)[0]}).` },
    { pair: [
      { type: 'line', title: 'Our basis: yield on advances and cost of funds', unit: '% (interest earned ÷ average advances; interest expended ÷ average funding)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'ends', min: 3, max: 13, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'NII ÷ average advances, our basis', unit: '%', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NIM (advances basis)', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 2.5, max: 5, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Our assumption:** interest earned ÷ average advances eases from 11.25% (FY26) to {{F.yieldOnAum.0|pct}} in FY27E, {{F.yieldOnAum.1|pct}} and {{F.yieldOnAum.2|pct}}; cost of funds {{F.costOfFunds.0|pct}} then {{F.costOfFunds.1|pct}}. That gives NII +{{F.niiGrowth.0|pct0}} in FY27E (guidance 7%) and NIM on our basis of {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}}: flat from here. Our basis is higher than the company's because we divide by advances only (investments and cash are about half of advances again). A 10bp change in yield is ~₹${n0(F.avgAum[1] * 0.001)} cr of FY28E NII.` },
  ],
};

const gq = ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'];
const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: from 18% gross NPA (FY18) to 2.8%, with 97% coverage and a floating buffer for ECL',
  blocks: [
    { p: `Gross NPA was ₹${n0(Q1.gnpaCr)} cr (2.78%) at Jun-2026 and net NPA ₹${n0(Q1.nnpaCr)} cr (0.28%); provision coverage was ${Q1.pcrInclTwo}% including technically written-off loans and ${Q1.pcrExTwo}% without. Slippages were ₹${n0(Q1.slippagesCr)} cr in Q1FY27 (${kq('Q1FY27').slippage}% annualised) and credit cost ${kq('Q1FY27').creditCost}%. Bad loans now sit in agriculture (gross NPA ${LB.gnpaBySector[1][1]}%) and MSME (${LB.gnpaBySector[2][1]}%); retail is ${LB.gnpaBySector[0][1]}% and corporate ${LB.gnpaBySector[3][1]}%. The bank has built floating provisions of ₹${n0(Q1.floatingProvTotal)} cr (₹${Q1.floatingProvQ1} cr in Q1) ahead of the move to expected-credit-loss (ECL) provisioning on 1-Apr-2027.` },
    { pair: [
      { type: 'column', title: 'Gross and net NPA, last five quarters', unit: '% of advances, standalone', x: gq, series: [{ name: 'Gross NPA', values: gq.map(q => kq(q).gnpa), fmt: 'n2' }, { name: 'Net NPA', values: gq.map(q => kq(q).nnpa), fmt: 'n2' }], labels: 'all', source: 'Quarterly presentations Q1FY26-Q1FY27' },
      { type: 'column', title: 'Credit cost: 2.3% (FY22) to ~0.2%', unit: 'Provisions ÷ average advances, consolidated (%); FY27-29E GAM incl. ~11bp ECL run-rate', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Our assumption:** credit cost {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} of average advances, below the guided ceiling of 0.4% but above FY26's 0.21% from FY28E, when recurring ECL charges start (management: "around 10 to 12 basis point impact ... on quarter-to-quarter basis"; we read this as 10-12bp of annual credit cost; if it means per quarter, credit cost would be ~0.3pp higher). Each 10bp of credit cost is ~₹${n0(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100))} cr of FY28E profit (~${n1(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100)}%). The one-time ECL transition (₹9,500-10,000 cr gross, management) is **not** in our forecasts: management said final calculations would be done by October 2026 and did not say on the Q1 call how it will be booked; we show it as a risk to book (about ₹${n0(X.eclPerShareAfterTax)} a share, net of floating provisions and tax).` },
  ],
};

module.exports = { franchise, loans, spread, quality };
