// Karur Vysya Bank report, part 3: franchise and loan mix, spread and NIM, asset quality and credit cost.
const X = require('./KARURVYSYA.ctx');
const { fin, fi, n0, n1, n2, Q1, AK, SG } = X;
const Qs = SG.quarterly, keys = SG.keys, names = SG.names;
const QN = Qs.find(q => q.q === 'Q1FY27'), Q0 = Qs.find(q => q.q === 'Q1FY26');
const yoy = k => Math.round((QN[k] / Q0[k] - 1) * 1000) / 10;
const AKn = AK.filter(r => r.gnpa != null && r.nnpa != null);
const avgQ1 = (fin.aum[fi('FY26')] + Q1.netAdvances) / 2;
const nimQ1 = Q1.nii * 4 / avgQ1 * 100;
const RT = SG.retail.rows;

const franchise = {
  id: 'franchise', nav: 'Franchise & loan mix', kicker: 'Loans', title: 'Growth is broad: property loans +53%, gold +27%, agriculture +20%, MSME +13%',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Gross advances by vertical: +17% in a year', unit: '₹ \'000 crore', x: Qs.map(q => q.q), series: keys.map(k => ({ name: names[k], values: Qs.map(q => Math.round(q[k] / 100) / 10), fmt: 'n1' })), minLabel: 4, source: 'Q1FY27 presentation p15' },
      { type: 'hbar', title: 'Retail book: loans against property lead', unit: 'Retail loans, Jun-2026 (₹ crore)', x: RT.map(r => r[0]), series: [{ name: 'Jun-26', values: RT.map(r => r[3]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p16' },
    ] },
    { p: `Commercial loans (₹${n0(QN.commercial)} cr, ${n1(QN.commercial / QN.total * 100)}% of gross advances) grew ${yoy('commercial')}% YoY: average ticket ₹71.6 lakh, 66% of the book in loans below ₹5 cr, and 90% of small-business customers bank only with KVB. Retail grew ${yoy('retail')}%, driven by loans against property (+${Q1.lapGrowth}%) and non-agri gold (+47%), while housing (₹${n0(Q1.housing)} cr) shrank under public-sector-bank price competition. Agriculture grew ${yoy('agri')}%; ~92% of it is backed by gold. Corporate loans (${n1(QN.corporate / QN.total * 100)}%) are kept small and mostly rated BBB or better. Gold loans in total are ₹${n0(Q1.goldLoans)} cr (${Q1.goldShare}% of advances, +${Q1.goldGrowth}%), with an average LTV of ${n1(Q1.goldLtv)}% and SMA 30+ of only 0.06%.` },
    { callout: `**So what:** this is a secured book: gold, property and small-ticket working capital. The risk is concentration rather than credit: ~30% gold and most of the rest with MSMEs and households in the Tamil Nadu home market (492 of 888 branches at Mar-2025). Q1 growth (+${Q1.advancesQoQ}% QoQ) was front-loaded on purpose; we model {{F.aumGrowth.0|pct}} for FY27.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'NIM 4.26%: wider than ever, and guided 50bp lower for the year',
  blocks: [
    { pair: [
      { type: 'line', title: 'Our basis: yield on advances vs cost of funds', unit: 'Interest earned ÷ avg advances; interest expended ÷ avg (deposits + borrowings); NII ÷ avg advances (%)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Yield on advances', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 3, max: 14, source: 'Screener.in, company; GAM estimates' },
      { type: 'column', title: 'Company NIM: 3.72% (FY22) to 4.26% (Q1FY27)', unit: 'NIM on interest-earning assets (%), company basis, ex one-offs', x: [...AK.filter(r => r.nimCo).map(r => r.fy), 'Q1FY27'], series: [{ name: 'NIM', values: [...AK.filter(r => r.nimCo).map(r => r.nimCo), Q1.nimCo], fmt: 'n2' }], labels: 'all', highlight: 'Q1FY27', source: 'Q4FY23-Q4FY26 presentations; Q1FY27 presentation p5' },
    ] },
    { p: `KVB's reported NIM rose from 3.72% (FY22) to ~4.2% (FY23-FY24), dipped to 3.97% in FY26 and was ${Q1.nimCo}% in Q1FY27 (excluding a ₹${n1(Q1.oneOffInterest)} cr interest recovery on written-off loans), despite 125bp of repo cuts since Feb-2025. Management credits the asset mix: the fixed-rate book rose from 29% to ${Q1.fixedRateShare}% of loans in one quarter (at 10-11% yields) and MCLR-linked loans fell from 14% to 9%. It expects yields on advances (${Q1.yieldOnAdvances}% in Q1) to fall ~10bp in Q2 and deposit costs (${Q1.costOfDeposits}%) to rise 5-10bp, and keeps its FY27 guide at 3.7-3.8%, to be reviewed at the end of September; Q2 "may remain at the levels of 4% plus".` },
    { p: `On our basis (all interest income ÷ average net advances, because the engine has one asset line) NII was ${n2(fin.nim[fi('FY26')])}% of average advances in FY26 and ${n2(nimQ1)}% annualised in Q1FY27. We forecast {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}}: yield {{F.yieldOnAum.0|pct}} drifting to {{F.yieldOnAum.2|pct}}, cost of funds {{F.costOfFunds.0|pct}} (company basis 5.45% in Q1). That is between the Q1 run-rate and the guide; the bear case takes another 20bp off yields, the bull adds 10bp.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Net NPAs 0.19% and 96% provision cover: the cleanest book among mid-size banks',
  blocks: [
    { pair: [
      { type: 'line', title: 'GNPA 0.74%, NNPA 0.19% at Jun-2026', unit: 'Gross and net NPA (% of advances)', x: [...AKn.map(r => r.fy), 'Q1FY27'], series: [{ name: 'GNPA', values: [...AKn.map(r => r.gnpa), Q1.gnpa], fmt: 'n2' }, { name: 'NNPA', values: [...AKn.map(r => r.nnpa), Q1.nnpa], fmt: 'n2' }], labels: 'all', min: 0, max: 7, source: 'Q4FY23-Q4FY26 presentations; Q1FY27 presentation p22' },
      { type: 'column', title: 'Gross NPAs: ₹4,143 cr (FY21) to ₹772 cr (Jun-26)', unit: 'Gross NPAs at March (₹ crore); Q1FY27 at June', x: [...AK.filter(r => r.gnpaCr).map(r => r.fy), 'Q1FY27'], series: [{ name: 'Gross NPAs', values: [...AK.filter(r => r.gnpaCr).map(r => r.gnpaCr), Q1.gnpaCr], fmt: 'num' }], labels: 'all', source: 'NPA-movement tables, Q4FY23-Q1FY27 presentations' },
    ] },
    { p: `Gross NPAs were ₹${n0(Q1.gnpaCr)} cr (${Q1.gnpa}%) and net NPAs ₹${Q1.nnpaCr} cr (${Q1.nnpa}%) at Jun-2026. New bad loans were ₹${Q1.slippagesCr} cr in Q1 (${Q1.slippageAnn}% annualised), SMA 30+ ${Q1.sma30}% of advances (0.17% in Mar-26, 0.60% a year earlier), standard restructured loans ₹${Q1.restructuredCr} cr (${Q1.restructuredPct}%) and the whole stressed book ₹${Q1.stressedCr} cr (${Q1.stressedPctAssets}% of assets). Guidance: GNPA below 1.5%, NNPA and slippages below 1%. Total provisions, including floating and prudential buffers, are ~${Q1.totalProvToAdv}% of advances, which management says should cover the ECL transition in Apr-2027.` },
    { p: 'Two caveats. First, provisions ÷ average advances on our basis were 0.83% in FY26 (₹755 cr incl. the ₹163 cr West Asia buffer) but only 0.36% annualised in Q1; FY26 also had a ₹139 cr interest recovery on written-off loans (Q2) and large written-off recoveries that are not repeatable at that pace. Second, provision cover is 96% including technical write-offs but 74% on the "market" basis. We hold credit cost at {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} (ECL from FY28); the bear case adds 35bp.' },
    { exhibit: { type: 'table', title: 'Asset-quality markers', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Gross NPA (%)', '0.66', '0.75', '0.74'], ['Net NPA (%)', '0.19', '0.19', '0.19'], ['Slippages (₹ cr)', 'n.d.', '187', '138'],
      ['SMA 30+ (% of advances)', '0.60', '0.17', '0.22'], ['Standard restructured (₹ cr)', '506', '403', '387'],
      ['Provisions excl. tax (₹ cr)', '118', '258', '90'], ['PCR excl. / incl. technical write-offs (%)', 'n.d.', '74.6 / 96.5', '74.3 / 96.2'],
    ], source: 'Q1FY27 presentation p22-27 (20-Jul-2026); Q4FY26 presentation (SMA, slippages)' } },
  ],
};

module.exports = { franchise, spread, quality };
