// Axis Bank report, part 3: loan franchise, spread and NIM, asset quality, deposits and funding.
const X = require('./AXISBANK.ctx');
const { SG, F, AK, QK, Q1, n0, n1, n2, fin, fi } = X;
const AKs = ['FY23', 'FY24', 'FY25', 'FY26'].map(k => AK[k]);
const NW = SG.npaWalk;

const franchise = {
  id: 'franchise', nav: 'Loan book', kicker: 'Franchise', title: 'The loan book: corporate and SME now drive growth; retail, the higher-margin book, grew 8%',
  blocks: [
    { p: `Advances rose from ₹${n0(AK.FY23.aum)} cr at Mar-23 to ₹${n0(AK.FY26.aum)} cr at Mar-26 (+13% a year) and ₹${n0(Q1.advances)} cr at Jun-26 (+19% YoY). In the last year the mix moved away from retail: corporate +38% (mid-corporate +27%), SME +25%, retail +8% (cards +5%, personal loans +7%). Management targets a roughly 70:30 retail-plus-SME to wholesale mix (ICICI Securities) and says retail disbursements are picking up. Small-business, SME and mid-corporate loans together are ₹3.06 lakh cr, 24% of loans, up ~9 percentage points in five years.` },
    { pair: [
      { type: 'column', title: 'Retail share of loans fell from 59% to 54% in a year', unit: 'Share of net advances (%), June', x: SG.quarterly.map(q => q.q), series: [{ name: 'Retail', values: SG.quarterly.map(q => Math.round(q.retail / q.total * 1000) / 10), fmt: 'pct' }, { name: 'Corporate', values: SG.quarterly.map(q => Math.round(q.corporate / q.total * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 70, source: 'Q1FY27 press release p8' },
      { type: 'column', title: 'Growth by book, YoY to Jun-2026', unit: '%', x: ['Corporate', 'Mid-corporate', 'SME', 'SBB', 'Rural', 'LAP', 'Retail', 'PL', 'Cards'], series: [{ name: 'YoY growth', values: [SG.growth.corporate, SG.growth.midCorporate, SG.growth.sme, SG.growth.sbb, SG.growth.rural, SG.growth.lap, SG.growth.retail, SG.growth.pl, SG.growth.cards], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 press release p2-p4' },
    ] },
    { callout: `**Our view:** we forecast advances +{{F.aumGrowth.0|pct}} / +{{F.aumGrowth.1|pct}} / +{{F.aumGrowth.2|pct}} for FY27-29E, below the 19% of Q1, because deposits (the loan-to-deposit ratio is already ~92%) and the push for margin should slow corporate lending. The corporate book is high quality (~91% rated A− or better) but earns thin spreads.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: NIM from 3.80% to 3.46% in a year; the 3.8% target needs the mix to reverse',
  blocks: [
    { p: `The bank's reported NIM fell from ${QK[0].nim}% in Q1FY26 to ${Q1.nim}% in Q1FY27. Management attributes the 34bp fall to the repo cuts (19bp: floating-rate loans repriced before deposits) and the mix shift toward corporate loans (16bp); the 16bp fall in Q1 alone came from pricing (9bp), mix (4bp) and seasonal agri interest reversals (3bp) (PL Capital). Cost of funds fell 35bp YoY. Management called Q1 the bottom and kept its 3.8% "structural" NIM target over 12-15 months, but did not give the bridge.` },
    { pair: [
      { type: 'line', title: 'Our ratios: yield and NII on advances flatten from FY27E', unit: 'Interest earned ÷ avg advances, interest expended ÷ avg funding, NII ÷ avg advances (%)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Yield (all interest ÷ advances)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 3, max: 13, source: 'Screener.in (standalone); GAM estimates' },
      { type: 'column', title: 'Reported NIM by quarter', unit: 'NIM (%)', x: QK.map(q => q.q), series: [{ name: 'NIM', values: QK.map(q => q.nim), fmt: 'pct' }], labels: 'all', min: 3, max: 4, source: 'Q1FY27 presentation p9' },
    ] },
    { callout: `**Our view:** we assume interest earned ÷ average advances of ${n2(F.yieldOnAum[0])}% / ${n2(F.yieldOnAum[1])}% / ${n2(F.yieldOnAum[2])}% (11.17% FY26) and cost of funds of ${n2(F.costOfFunds[0])}% / ${n2(F.costOfFunds[1])}% / ${n2(F.costOfFunds[2])}%: NII ÷ advances of {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}} ({{fin.nim.11|pct}} FY26). That is a reported NIM of roughly 3.4-3.5%, short of the 3.8% target, as Motilal Oswal (3.3% / 3.4%) and PL (3.4%) also assume.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: low NPAs, high buffers; retail slippages the thing to watch',
  blocks: [
    { p: `Gross NPAs were ₹${n0(NW.rows[4][5])} cr (${Q1.gnpa}%) and net NPAs ₹${n0(NW.rows[5][5])} cr (${Q1.nnpa}%) at Jun-2026, with 70% coverage (92% including written-off loans). Fresh slippages fell from ₹8,200 cr in Q1FY26 to ₹4,675-6,007 cr a quarter; net slippages in Q1FY27 were ₹2,479 cr after write-off recoveries, of which retail ₹2,614 cr and wholesale negative. On top of NPA provisions, the bank holds ₹15,608 cr of standard and other provisions (1.24% of loans), including the ₹2,001 cr "West Asia" provision taken in Q4FY26 and not used.` },
    { exhibit: { type: 'table', title: 'NPA movement (₹ crore)', head: NW.head, rows: NW.rows.map(r => [r[0], ...r.slice(1).map(n0)]), source: 'Q1FY27 presentation p45' } },
    { pair: [
      { type: 'column', title: 'Net NPAs ₹4,800-5,200 cr for five quarters', unit: 'Net NPA (₹ crore), quarter-end', x: QK.map(q => q.q), series: [{ name: 'Net NPA', values: QK.map(q => q.nnpaCr), fmt: 'num' }], labels: 'all', min: 0, source: 'Q1FY27 presentation p45' },
      { type: 'column', title: 'GNPA ratio down from 2.2% (FY23) to 1.2-1.3%', unit: 'Gross NPA (%), March / Jun-26', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'GNPA', values: [...AKs.map(a => a.gnpa), Q1.gnpa || 1.28], fmt: 'pct' }], labels: 'all', min: 0, max: 2.5, source: 'Motilal Oswal (18-Jul-2026) p11; Q1FY27 press release' },
    ] },
    { callout: `**Our view:** credit cost of ${X.AS.creditCost.map(v => v + '%').join(' / ')} of average advances in FY27-29E (0.71% annualised in Q1FY27, 1.17% in FY26 with one-offs); FY28E is higher for the first year of ECL provisioning. Adjusted book (book less net NPA) is ~2.5% below book, so P/ABV and P/B differ little for Axis.` },
  ],
};

const funding = {
  id: 'funding', nav: 'Deposits & funding', kicker: 'Funding', title: 'Deposits: growing 18%, but the cheap part (CASA) is shrinking as a share',
  blocks: [
    { p: `Deposits were ₹${n0(Q1.deposits)} cr at Jun-2026 (+18% YoY): savings +14%, current +6%, term +23%. The CASA ratio fell to 38% (40% a year earlier, ~47% at Mar-23 per Motilal Oswal); on daily averages it was 37%. FCNR (foreign-currency NRI) deposits are "attracting strong interest" (call). Borrowings rose to ₹${n0(Q1.borrowings || 237317)} cr. The loan-to-deposit ratio is ~92% (PL), the liquidity coverage ratio ~119% on average, and excess SLR bonds ₹1.42 lakh cr.` },
    { exhibit: { type: 'table', title: 'Funding (₹ crore, standalone)', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'Jun-26'], rows: [
      ['Deposits', ...AKs.map(a => n0(a.deposits)), n0(Q1.deposits)],
      ['Borrowings', ...AKs.map(a => n0(a.borrowings)), n0(237317)],
      ['CASA ratio (%)', ...AKs.map(a => n1(a.casaRatio)), '38'],
      ['Loans ÷ deposits (%)', ...AKs.map(a => n1(a.aum / a.deposits * 100)), n1(Q1.advances / Q1.deposits * 100)],
    ], source: 'Motilal Oswal standalone tables (18-Jul-2026) p11-12; Q1FY27 press release p7-p8' } },
    { callout: `**Our view:** the engine treats deposits and borrowings as one funding line at ${n2(F.costOfFunds[0])}% falling to ${n2(F.costOfFunds[2])}% (4.85% FY26). Slower CASA growth than loans is the main reason we do not reach management's NIM target; a CASA recovery is the upside case.` },
  ],
};

module.exports = { franchise, spread, quality, funding };
