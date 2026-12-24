// Kotak Mahindra Bank report, part 3: deposit franchise, loan book, spread, asset quality (standalone bank).
const X = require('./KOTAKBANK.ctx');
const { AK, K, Q1, n0, pc } = X;
const q = K.map(k => k.q), yr = AK.map(k => k.fy);

const franchise = {
  id: 'franchise', nav: 'Deposit franchise', kicker: 'Funding', title: 'Deposits: cheap and granular, but the CASA ratio has fallen from 61% to ~40%',
  blocks: [
    { p: `At Jun-2026 the bank had ₹${n0(Q1.deposits)} cr of deposits (+${Q1.depYoY}% YoY): ₹${n0(Q1.casaAmt)} cr of current and savings deposits (CASA) and ₹3,41,992 cr of term deposits (+14%). Kotak\'s CASA ratio was 60.7% in FY22. As rates rose in 2022-24, savers moved to term deposits and the ratio fell to 43.0% in FY25; it was ${Q1.casaRatio}% in Q1FY27 (43.3% at Mar-2026, a seasonal high). Average cost of savings deposits fell from 3.32% to 2.86% in a year and cost of funds from 5.01% to 4.46%.` },
    { p: 'Kotak811, the app-based account the RBI order paused in 2024, is again the main way new savers arrive: 811 savings balances were 12.7% of the bank\'s savings deposits at Jun-2026, growing 32% a year (Q1FY27 presentation). The bank says it is closing dormant and inactive accounts and cleaning up its microfinance customer base; the analyst who asked on the call put the customer count at ~50 million, down from ~54 million a year earlier.' },
    { pair: [
      { type: 'column', title: 'CASA ratio at March: from 61% to 43%', unit: 'CASA ÷ total deposits, standalone (%)', x: yr, series: [{ name: 'CASA ratio', values: AK.map(k => k.casa), fmt: 'pct' }], labels: 'all', min: 0, max: 70, source: 'AR FY25-FY26; Q4FY26 presentation' },
      { type: 'line', title: 'Cost of funds down 55bp in a year', unit: 'Cost of funds, standalone (%)', x: q, series: [{ name: 'Cost of funds', values: K.map(k => k.cof), fmt: 'n2' }], labels: 'all', min: 4, max: 5.5, source: 'Q1FY27 presentation p.9, 12' },
    ] },
    { callout: '**So what:** Kotak\'s deposit franchise is still good (cost of savings deposits 2.86%, credit-deposit ratio 89%) but no longer exceptional: the CASA advantage that justified a premium multiple in 2015-21 has mostly gone. The 811 relaunch and the Solitaire affluent programme are the tools to rebuild it.' },
  ],
};

const loans = {
  id: 'loans', nav: 'Loan book', kicker: 'Lending', title: 'Loans: SME and corporate drive growth; unsecured retail cut back to under 9%',
  blocks: [
    { p: `Net advances grew ${pc((AK[4].advancesSa / AK[3].advancesSa - 1) * 100)} in FY26 and ${Q1.advYoY}% YoY to ₹${n0(Q1.netAdvances)} cr at Jun-2026. Growth came from SME (+20%) and corporate banking (+15%), where the bank took advantage of "better spreads", and from home loans and LAP (+15%). Credit cards (−1%), personal and business loans (+5%) and vehicle finance (+5%) grew slowly: the bank was cautious in unsecured lending in FY25-26, and the 2024 RBI order stopped new cards for ten months. Unsecured retail was ${Q1.unsecuredPctOfNetAdv}% of net advances at Jun-2026. Credit substitutes (corporate bonds and commercial paper held instead of loans) were ₹${n0(Q1.creditSubstitutes)} cr.` },
    { exhibit: { type: 'table', title: 'Loan book by segment, Jun-2026 (standalone, ₹ crore)', head: ['Segment', 'Jun-26', 'Share', 'YoY'], rows: X.C.loanMixQ1FY27.rows.map(r => [r[0], n0(r[1]), `${(r[1] / X.C.loanMixQ1FY27.rows.reduce((a, x) => a + x[1], 0) * 100).toFixed(1)}%`, pc(r[2])]), source: 'Q1FY27 presentation p.10' } },
    { callout: '**So what:** the mix has moved toward lower-yield, lower-risk lending (SME, corporate, mortgages). That protects asset quality but caps the margin. If unsecured retail and cards start growing again, as management says they now are sequentially, NIM can recover; if they do not, NIM stays ~4.5%.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Margins', kicker: 'Spread', title: 'Net interest margin: 5.3% peak, 4.5-4.6% now; stable for three quarters',
  blocks: [
    { p: 'The bank\'s NIM (NII ÷ average interest-earning assets) peaked at 5.33% in FY23, when Kotak\'s high share of floating-rate loans repriced up faster than its deposits. It fell to 4.96% in FY25 and 4.60% in FY26 as the RBI cut the repo rate by 100bp and loans repriced down first. Q1FY27 NIM was 4.53% (Q4FY26: 4.67%); management declined to guide on NIM, calling earlier comments on margin decline "an industry issue" (Q1FY27 call).' },
    { pair: [
      { type: 'column', title: 'Bank NIM by year', unit: 'NIM, standalone (%)', x: yr, series: [{ name: 'NIM', values: AK.map(k => k.nimSa), fmt: 'n2' }], labels: 'all', min: 0, max: 6, source: 'AR FY25-FY26; Q4FY26 presentation' },
      { type: 'line', title: 'Our model: NII per rupee of consolidated advances', unit: 'NII ÷ average consolidated advances (%); not the company NIM', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 5, max: 9, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Our assumption:** interest yield on advances 12.7% → 12.6% and cost of funds ~4.5% over FY27-29E, so NII per rupee of consolidated advances drifts down from 7.6% (FY26) to ~7.2% (FY29E). That is a little more cautious than flat NIM, because the mix keeps moving to SME and corporate loans.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: clean, and improving after the unsecured spike of FY25',
  blocks: [
    { p: `Gross NPA fell from 2.34% (FY22) to ${AK[4].gnpa}% (FY26) and ${K[3].gnpa}% at Jun-2026; net NPA was ${K[3].nnpa}% with a ${K[3].pcr}% provision coverage ratio. Fresh slippages in Q1FY27 were ₹${n0(Q1.slippages)} cr, ${Q1.slippageRatio}% of advances annualised, down from 1.63% a year earlier (Q4FY26: 0.82%); ₹165 cr of them were upgraded within the quarter. SMA-2 loans (60-90 days overdue) were ₹${Q1.smA2} cr. Credit cost was 0.93% (annualised) in Q1FY26 and 0.46% in Q1FY27.` },
    { pair: [
      { type: 'column', title: 'Gross and net NPA at a five-year low', unit: '% of advances, standalone, at March', x: yr, series: [{ name: 'Gross NPA', values: AK.map(k => k.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: AK.map(k => k.nnpa), fmt: 'n2' }], labels: 'all', source: 'AR FY25-FY26; Q4FY26 presentation' },
      { type: 'column', title: 'Credit cost halved in a year', unit: 'Provisions ÷ average advances, standalone, annualised (%)', x: q, series: [{ name: 'Credit cost', values: K.map(k => k.creditCostPct), fmt: 'n2' }], labels: 'all', min: 0, max: 1.2, source: 'Q1FY27 presentation; Q4FY26 call' },
    ] },
    { callout: `**Our assumption:** consolidated credit cost {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} for FY27-29E: Q1's run-rate plus some normalisation and ~12-15bp from the ECL transition (management) once it applies. The bear case adds 30bp.` },
  ],
};

module.exports = { franchise, loans, spread, quality };
