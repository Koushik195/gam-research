// State Bank of India report, part 3: deposit franchise, loan book, spread and NIM, asset quality.
const X = require('./SBIN.ctx');
const { F, fin, fi, n0, n1, n2, pc, Q1, K, AK, G27, SG } = X;
const SQ = SG.quarterly, q1 = K.find(k => k.q === 'Q1FY27'), q4 = K.find(k => k.q === 'Q4FY26');
const yrs = AK.map(a => a.fy);

const franchise = {
  id: 'franchise', nav: 'Deposit franchise', kicker: 'Funding', title: 'The deposit franchise: ₹60 lakh crore at ~4.9%, but CASA is slipping and deposits grow only 10%',
  blocks: [
    { p: `SBI's real asset is its liability side. Deposits were ₹${n1(Q1.deposits / 1e5)} lakh crore at Jun-2026, savings and current accounts ${q1.casa}% of domestic deposits, and the cost of deposits ~4.9% (MOSL). But the domestic CASA ratio has slipped every year, from ${AK[0].casa}% (FY22, broker basis) to ${AK[4].casa}% (FY26), as savers moved money into term deposits and mutual funds, and deposits grew only ${Q1.depYoY}% YoY in Q1FY27 against loans at ${Q1.netAdvYoY}%. The loan-deposit ratio rose to ${q1.ldr}% (Jun-2026) from ${q4.ldr}% at Mar-2026. Management guides 10-11% deposit growth and is raising cheap foreign-currency deposits (FCNR(B): ~USD 6bn by Aug-2026, target ~USD 10bn).` },
    { pair: [
      { type: 'column', title: 'Domestic CASA ratio: down ~4 points in four years', unit: 'CASA ÷ domestic deposits (%), company; FY22-23 broker basis', x: yrs, series: [{ name: 'CASA ratio', values: AK.map(a => a.casa), fmt: 'pct' }], labels: 'all', min: 30, max: 46, source: 'SBI results via PL Capital, BOBCAPS, press' },
      { type: 'column', title: 'CASA deposits flat for three quarters', unit: 'CASA deposits, standalone (₹ lakh crore)', x: SQ.map(s => s.q), series: [{ name: 'CASA', values: SQ.map(s => s.casaLakhCr), fmt: 'n1' }], labels: 'all', min: 15, source: SG.src },
    ] },
    { callout: '**So what:** cheap, sticky deposits are why SBI can lend at thin spreads and still earn ~1.1% on assets. The franchise is intact, but deposits are no longer growing as fast as loans: either margins give (dearer term and wholesale money) or growth slows. Our model assumes a little of both.' },
  ],
};

const loans = {
  id: 'loans', nav: 'Loan book', kicker: 'Lending', title: 'The loan book: growing 15-19% across every segment, led by agriculture and SME',
  blocks: [
    { p: `Gross advances reached ₹${n1(Q1.grossAdvances / 1e5)} lakh crore at Jun-2026 (+${Q1.grossAdvYoY}% YoY). Every segment grew double digits: agriculture +25%, SME +22%, foreign offices +21%, corporate +18%, retail personal +15% (Ventura, Upstox). Retail's share fell about a point in a year to 35% as Xpress Credit (unsecured salary loans) slowed by design. The corporate pipeline is ~₹9 lakh crore. We model net advances +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}} for FY27-29E, inside the 14-15% guidance and slowing as deposits constrain.` },
    { pair: [
      { type: 'column', title: 'Advances growth: re-accelerated to 17% in FY26', unit: 'Growth in standalone net advances (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', min: 0, source: 'SBI results; GAM estimates' },
      { type: 'column', title: 'Loan mix a year apart', unit: '% of gross advances', x: Object.keys(SG.loanMix.Q1FY27), series: [{ name: 'Q1FY26', values: Object.values(SG.loanMix.Q1FY26), fmt: 'n1' }, { name: 'Q1FY27', values: Object.values(SG.loanMix.Q1FY27), fmt: 'n1' }], labels: 'none', source: SG.src },
    ] },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: domestic NIM back to ~3.0%, but the FY23 peak (3.58%) is not coming back',
  blocks: [
    { p: `Domestic NIM was ${AK.find(a => a.fy === 'FY23').nim}% in FY23, ${AK.find(a => a.fy === 'FY24').nim}% in FY24, ${AK.find(a => a.fy === 'FY25').nim}% in FY25 and ${AK.find(a => a.fy === 'FY26').nim}% in FY26; it dipped to ${q4.nim}% in Q4FY26 and recovered to ${q1.nim}% in Q1FY27 (whole bank ${q1.nimBank}%). Management guides ~3% (MOSL: "to remain above 3%"). The 2025 repo cuts repriced loans first; deposit costs follow with a lag, which helped Q1. Against that, deposits grow slower than loans, and treasury yields have fallen.` },
    { p: 'Our engine measures margin per rupee of advances (interest earned on loans AND investments ÷ average advances), so its NIM (~3.8% in FY26) is higher than SBI\'s 3.0% on earning assets; the trend is what matters. We model NIM on this basis of {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}}: yield {{F.yieldOnAum.0|pct}} → {{F.yieldOnAum.2|pct}}, cost of funds {{F.costOfFunds.0|pct}} → {{F.costOfFunds.2|pct}}.' },
    { pair: [
      { type: 'line', title: 'Engine NIM (on advances): steadily lower', unit: 'NII ÷ average advances (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'NIM (engine)', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 3, max: 5, source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'Yield and funding cost converge', unit: '% (engine basis)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Interest earned ÷ avg advances', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Interest expended ÷ avg funding', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'ends', min: 0, source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: the cleanest in two decades; credit cost can only go up from here',
  blocks: [
    { p: `Gross NPA was ${q1.gnpa}% (₹${n0(q1.gnpaCr)} cr) and net NPA ${q1.nnpa}% (₹${n0(q1.nnpaCr)} cr) at Jun-2026, with ${q1.pcr}% provision cover (91.8% counting written-off loans). Gross slippages were ₹${n0(Q1.slippagesCr)} cr in Q1FY27 (0.57% annualised; agriculture ~₹2,600 cr, SME ~₹2,300 cr, personal ~₹2,100 cr per PL/MOSL), against recoveries and upgrades of ₹${n0(Q1.recoveriesCr)} cr. Provisions excluding tax were ₹${n0(q1.provisions)} cr, of which ~₹850 cr for the performance-linked incentive (MOSL), i.e. ~0.4% of loans annualised in total; loan-loss provisions alone were 0.27% (company).` },
    { pair: [
      { type: 'column', title: 'Slippages vs provisions, quarterly', unit: '₹ billion, standalone', x: SQ.map(s => s.q), series: [{ name: 'Gross slippages', values: SQ.map(s => s.slippagesBn), fmt: 'num' }, { name: 'Provisions (excl. tax)', values: SQ.map(s => s.provisionsBn), fmt: 'num' }], labels: 'all', source: SG.src },
      { type: 'line', title: 'Our credit cost: 0.42-0.46%, above FY25-26', unit: 'Provisions ÷ average advances (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 0.8, source: 'SBI results; GAM estimates' },
    ] },
    { callout: '**So what:** with GNPA at 1.5% and 92% total cover, the downside from today\'s book is small; the risk is the next cycle. Agriculture and SME, the fastest-growing books, produced two-thirds of Q1 slippages. The move to expected-credit-loss (ECL) provisioning is the known unknown: management expects no material impact, helped by the SBI MF sale proceeds.' },
  ],
};

module.exports = { franchise, loans, spread, quality };
