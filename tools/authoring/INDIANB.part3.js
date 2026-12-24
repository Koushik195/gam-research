// Indian Bank report, part 3: deposit franchise, loan book and growth, spread and NIM, asset quality and credit cost.
const X = require('./INDIANB.ctx');
const { C, SG, F, fin, fi, n0, n1, n2, pc, Q1, K, AK } = X;
const SQ = SG.quarterly, SA = SG.annual;
const q = K.map(k => k.q);

const franchise = {
  id: 'franchise', nav: 'Deposit franchise', kicker: 'Funding', title: 'Funding: a ~40% CASA ratio and a 4.8% cost of deposits, among the cheaper large banks',
  blocks: [
    { p: `Deposits were ₹${n0(Q1.deposits)} cr at Jun-2026 (+${Q1.depYoY}% YoY), 95% domestic. The domestic CASA ratio (current and savings deposits, which pay little or no interest) was ${Q1.casaDomestic}%, slightly below the bank's 40% goal and down from ~42-43% in FY21-FY24 (our reading: savers moved to term deposits when rates rose). The cost of deposits fell from 5.14% in Q1FY26 to 4.80% in Q1FY27 as term deposits repriced after the 2025 rate cuts. Bulk deposits were held flat at ~₹1.61 lakh cr between March and June; when bulk rates rose to 7.7-8.0% the bank borrowed through money markets at ~5.0-5.25% instead (CEO, 10-Jul-2026). It plans USD1.5-2bn of FCNR(B) deposits and ECBs in FY27, which will add liquidity but not cut funding costs much (Executive Director).` },
    { pair: [
      { type: 'line', title: 'CASA ratio slipped from 43% to ~40%', unit: 'Domestic CASA ÷ domestic deposits at March, standalone (%)', x: AK.map(a => a.fy), series: [{ name: 'CASA ratio', values: AK.map(a => a.casa), fmt: 'pct' }], labels: 'all', min: 36, max: 45, source: 'Annual reports FY22, FY24, FY26 (directors\' reports)' },
      { type: 'line', title: 'Cost of deposits down 34bp in a year', unit: 'Cost of deposits, standalone (%)', x: q, series: [{ name: 'Cost of deposits', values: K.map(k => k.cod), fmt: 'n2' }], labels: 'all', min: 4.5, max: 5.3, source: 'Quarterly results presentations (performance ratios)' },
    ] },
    { callout: '**So what:** the deposit base is granular and sticky (government ownership helps), and cheap enough to support a ~3.2-3.3% margin on a low-risk book. But it is not growing faster than loans: deposits are guided +9-11% against advances +11-13%, and that gap, not demand for credit, is what caps growth.' },
  ],
};

const loans = {
  id: 'loans', nav: 'Loan book & growth', kicker: 'Lending', title: 'Loans: RAM-led growth of 13-15%, with gold, vehicles and infrastructure the fastest',
  blocks: [
    { p: `Gross advances grew ${Q1.advYoY}% YoY to ₹${n0(Q1.grossAdvances)} cr in Q1FY27 (FY26 +13.4%). Retail grew ${Q1.book.retailYoY}% (vehicles +${Q1.retailDetail.autoYoY}%, non-priority jewel loans +${Q1.retailDetail.jewelNonPriorityYoY}% on higher gold prices), MSME ${Q1.book.msmeYoY}%, agriculture ${Q1.book.agriYoY}% (slowed by an IT and policy change in jewel loans in April-May; the CEO expects 15-16% again) and corporate ${Q1.book.corporateYoY}%, led by infrastructure (+34%, including data centres) while NBFC lending was kept nearly flat. The bank shed ~₹6,000 cr of thinly priced corporate loans in Q1 to protect margin. Management expects gold-loan growth of only 15-16% in FY27 because last year's 26-28% came from gold prices; even after a 30% fall in gold prices, loan-to-value is comfortable (CEO).` },
    { pair: [
      { type: 'stacked', title: 'The book by segment: retail and MSME gain share', unit: 'Gross advances, standalone (₹ \'000 crore)', x: SQ.map(s => s.q), series: [{ name: 'Agriculture', values: SQ.map(s => Math.round(s.agriculture / 1000)), fmt: 'num' }, { name: 'Retail', values: SQ.map(s => Math.round(s.retail / 1000)), fmt: 'num' }, { name: 'MSME', values: SQ.map(s => Math.round(s.msme / 1000)), fmt: 'num' }, { name: 'Corporate', values: SQ.map(s => Math.round(s.corporate / 1000)), fmt: 'num' }, { name: 'Overseas', values: SQ.map(s => Math.round(s.overseas / 1000)), fmt: 'num', color: '#7a8a99' }], minLabel: 30, source: 'Q1FY27 presentation p.7-8' },
      { type: 'column', title: 'Gross advances and deposits by year', unit: 'Standalone, ₹ \'000 crore at March', x: SA.map(s => s.fy), series: [{ name: 'Gross advances', values: SA.map(s => Math.round(s.grossAdvances / 1000)), fmt: 'num' }, { name: 'Deposits', values: SA.map(s => Math.round(s.deposits / 1000)), fmt: 'num' }], labels: 'all', source: 'Annual reports FY24, FY26' },
    ] },
    { callout: `**Our model:** consolidated net advances +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}} in FY27-29E, at the top of the 11-13% guide (Q1 ran ahead of it), slowing as the CD ratio (${Q1.cdRatio}% at Jun-2026, guided ~80%) binds unless deposits accelerate.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: NIM bottomed at 3.23% after the rate cuts; guidance is flat at 3.10-3.25%',
  blocks: [
    { p: 'Company NIM (on interest-earning assets) fell from 3.41% in FY25 to 3.24% in FY26 as the 2025 repo cuts repriced external-benchmark and MCLR loans faster than deposits. It bottomed at 3.23% in Q1-Q2 and Q4FY26 and rose to 3.29% in Q1FY27 as term deposits repriced. The CEO sees "no major trigger" for further expansion: ~2bp of MCLR repricing still to come against 2-3bp of bulk-deposit benefit, so the upper end of the 3.10-3.25% guide is "achievable" and margins may rise 2-3bp more. Home-loan rates are ~7.15-7.20% and competition for highly rated corporates and PSUs is "cut-throat".' },
    { pair: [
      { type: 'line', title: 'NIM: 3.23% trough, 3.29% in Q1FY27', unit: 'Net interest margin, company (%)', x: q, series: [{ name: 'Global NIM', values: K.map(k => k.nim), fmt: 'n2' }, { name: 'Domestic NIM', values: K.map(k => k.nimDom), fmt: 'n2' }], labels: 'all', min: 3.0, max: 3.6, source: 'Quarterly results presentations' },
      { type: 'line', title: 'Our basis: NII ÷ average advances flat at ~4.3-4.4%', unit: 'Yield, cost of funds and NII ÷ average advances, consolidated (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Interest earned ÷ advances', ref: 'fin.yieldOnAum', fmt: 'n2' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'n2' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'n2' }], labels: 'ends', min: 0, max: 12, source: 'Screener.in, annual reports; GAM estimates' },
    ] },
    { callout: '**Read this right:** our engine measures yield and NIM per rupee of advances (interest on bonds and inter-bank lending is included in "interest earned"), so its 4.4% "NIM" is not comparable with the company\'s 3.24%. What matters is the trend: we hold it roughly flat, slipping ~10bp a year as investments grow slower than loans.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: 1.86% gross NPA, 0.15% net and 98% coverage; the clean-up is done',
  blocks: [
    { p: `Gross NPAs fell from ₹18,179 cr (3.09%) at Mar-2025 to ₹${n0(Q1.gnpaCr)} cr (1.86%) at Jun-2026, helped by ₹6,005 cr of technical write-offs in FY26; net NPA was ₹${n0(Q1.nnpaCr)} cr (0.15%). In Q1FY27 fresh slippages were ₹${n0(Q1.slippagesCr)} cr (0.77% annualised, 97% from RAM), against ₹${n0(Q1.recoveriesUpgradesCr)} cr of recoveries and upgrades. Agriculture (4.5% GNPA) and MSME (3.6%) carry most of the stress; corporate GNPA is 0.26%. SMA-1 and SMA-2 accounts above ₹5 cr were only ₹${n0(Q1.sma1and2Over5cr)} cr (0.26% of standard advances). All NCLT accounts (₹22,114 cr) are 100% provided. Management guides GNPA to 1.50-1.60% by Mar-2027 and slippage and credit cost below 1%.` },
    { pair: [
      { type: 'column', title: 'Gross NPA ratio: 5.95% (FY23) → 1.86%', unit: 'Gross NPA, standalone (% of gross advances)', x: [...AK.filter(a => a.gnpa).map(a => a.fy), 'Q1FY27'], series: [{ name: 'Gross NPA', values: [...AK.filter(a => a.gnpa).map(a => a.gnpa), Q1.gnpaCr / Q1.grossAdvances * 100].map(v => Math.round(v * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'AR FY24, AR FY26; Q1FY27 presentation p.28' },
      { type: 'column', title: 'Slippage and credit cost: both well under 1%', unit: 'Annualised, standalone (% of advances)', x: q.filter((x, i) => K[i].slippage != null), series: [{ name: 'Slippage ratio', values: K.filter(k => k.slippage != null).map(k => k.slippage), fmt: 'n2' }, { name: 'Credit cost', values: K.filter(k => k.slippage != null).map(k => k.creditCost), fmt: 'n2' }], labels: 'all', source: 'Q1FY27 presentation p.28; Q4FY26 presentation' },
    ] },
    { callout: `**Our view:** with 98% coverage there is almost no legacy risk, so credit cost is now about new slippages and the ECL transition. We model {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} of average advances in FY27-29E, above FY26's 0.58%, because the bank is building a ₹1,500-2,000 cr ECL buffer this year and ECL adds ~12bp of ongoing cost (CEO). Covid-restructured loans still standard are ₹${n0(Q1.covidRestructuredStd)} cr with 33% coverage (₹1,144 cr of provisions): a small tail.` },
  ],
};

module.exports = { franchise, loans, spread, quality };
