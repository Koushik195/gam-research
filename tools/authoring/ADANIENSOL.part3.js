// Adani Energy Solutions report, part 3: segment economics (transmission, distribution, smart metering, ESP), the growth
// pipeline (order book, capex, funding, execution so far) and the moat.
const X = require('./ADANIENSOL.ctx');
const { C, F, SA, QS, Q1, AS, n0, n1, segE, segR } = X;
const yr = f => SA.find(a => a.fy === f), A25 = yr('FY25'), A26 = yr('FY26'), Q0 = QS[0];
const T = AS.segBuild.trans, SMB = AS.segBuild.sm, G = C.growth;
const y3 = F.years;

const segments = {
  id: 'segments', nav: 'Segment economics', kicker: 'Operations', title: `Transmission tariffs earn ~91% margins and should roughly double by FY29E; Mumbai compounds at ~8-10%; the ESP is the swing factor`,
  blocks: [
    { h: 'Transmission' },
    { p: `Tariff revenue was ₹${n0(A26.transOpRev)} cr in FY26 (+9%) and ₹${n0(Q1.transOpRev)} cr in Q1FY27 (+36%), as the Mumbai HVDC link, Khavda Phase II-A, KPS-1, Sangod and NKTL came on line. Operating EBITDA margins are ~91-93% because a line, once built, needs little more than maintenance. Availability was ${C.business.transmission.match(/Availability ([\d.]+%)/)[1]} in Q1FY27. On top sits SCA construction revenue (₹${n0(A26.transScaRev)} cr in FY26) with a 5-12% margin. Our build: tariff revenue ₹${T.opRev.map(n0).join(' / ')} cr in FY27-29E (FY26 ₹${n0(A26.transOpRev)} cr plus ~₹1,600 cr of run-rate from FY26 commissioning, incl. the Mumbai HVDC; then FY27-28 capitalisation at a ~13% tariff yield, back-ended, with a ~10% haircut for right-of-way delays), SCA revenue ₹${T.scaRev.map(n0).join(' / ')} cr.` },
    { exhibit: { type: 'table', title: 'Transmission build (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27', ...y3], rows: [
      ['Tariff (operating) revenue', n0(A25.transOpRev), n0(A26.transOpRev), n0(Q0.transOpRev), n0(Q1.transOpRev), ...T.opRev.map(n0)],
      ['Operating EBITDA', n0(A25.transOpEbitda), n0(A26.transOpEbitda), n0(Q0.transOpEbitda), n0(Q1.transOpEbitda), ...T.opRev.map(v => n0(v * T.opMarginPct / 100))],
      ['SCA construction revenue', n0(A25.transScaRev), n0(A26.transScaRev), n0(Q0.transScaRev), n0(Q1.transScaRev), ...T.scaRev.map(n0)],
      { hl: true, cells: ['**Segment EBITDA (incl. SCA margin, less CSR)**', `**${n0(A25.transEbitda)}**`, `**${n0(A26.transEbitda)}**`, `**${n0(Q0.transEbitda)}**`, `**${n0(Q1.transEbitda)}**`, ...segE('trans').map(v => `**${n0(v)}**`)] },
    ], source: 'Q4FY26 and Q1FY27 presentations; GAM estimates (segBuild in assumptions.json)' } },
    { h: 'Distribution: Mumbai (AEML) and Mundra (MUL)' },
    { p: `AEML sold ${n0(A26.aemlMu)} MU in FY26 with a distribution loss of ${A26.aemlLoss}% (${A25.aemlLoss}% in FY25); in Q1FY27 ${n0(Q1.aemlMu)} MU (+11%) with losses up to ${Q1.aemlLoss}% in a heatwave (limit 5.31%). The regulator sets tariffs to earn 15.5% on regulated equity; the regulated asset base was ₹${n0(A26.aemlRab)} cr at Mar-26, up ~10% in FY26, with ₹1,883 cr of distribution capex in FY26 and ~₹2,350 cr guided for FY27. Segment EBITDA fell from ₹${n0(A25.distEbitda)} cr (FY25, incl. ₹134 cr of prior-period true-ups) to ₹${n0(A26.distEbitda)} cr in FY26 and rose 18% in Q1FY27. We forecast ₹${segE('dist').map(n0).join(' / ')} cr for FY27-29E. QIA owns 25.1% of AEML, so a quarter of this profit goes to minorities.` },
    { h: 'Smart metering' },
    { p: `${C.business.smartMeters} Revenue under SCA accounting is mostly construction while meters go in (₹${n0(A26.smRev - A26.smOpRev)} cr of FY26's ₹${n0(A26.smRev)} cr), with operating revenue of only ₹${n0(Q1.smOpRev)} cr in Q1FY27. As installation ends, construction revenue falls and operating revenue builds: our segment revenue goes ₹${segR('sm').map(n0).join(' / ')} cr and EBITDA ₹${segE('sm').map(n0).join(' / ')} cr in FY27-29E, with no new orders and no IntelliSmart (both upside). ${SMB._opWhy}` },
    { h: 'Energy Solutions Platform: a trading book, valued as one' },
    { p: `${C.business.esp} Jefferies (10-Sep-2026) expects the contracted share of ESP volume to rise from ~20% at end-Q1 to 57% by FY28E and notes that Q2 merchant prices to date were ~₹5.8/unit, up 14% on Q1; Adani Power's 2.5 GW round-the-clock contract with MSEDCL will route supply through AESL. We forecast ESP EBITDA of ₹${segE('esp').map(n0).join(' / ')} cr for FY27-29E: Q1's run-rate does not last a full year, and contracting more volume lowers the spread.` },
    { pair: [
      { type: 'column', title: 'Segment EBITDA, Q1FY26 vs Q1FY27 (₹ crore)', unit: '₹ crore', x: ['Transmission', 'Distribution', 'Smart metering', 'ESP', 'Others'], series: [{ name: 'Q1FY26', values: [Q0.transEbitda, Q0.distEbitda, Q0.smEbitda, Q0.espEbitda, Q0.othEbitda], fmt: 'num' }, { name: 'Q1FY27', values: [Q1.transEbitda, Q1.distEbitda, Q1.smEbitda, Q1.espEbitda, Q1.othEbitda], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation' },
      { type: 'column', title: 'Smart meters installed (mn): 3.1 → 11.4 → 13.4', unit: 'Million meters (cumulative)', x: ['Mar-25', 'Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Installed', values: [3.13, 5.5, 11.4, 13.4], fmt: 'n1' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { callout: '**So what:** value the parts differently. Transmission and Mumbai are long-life contracted or regulated assets; smart meters are contracted but carry discom credit risk; the ESP earns a spread on power bought largely from a group company. In our SOTP the first three get the stock\'s own grid multiple, the ESP a trader\'s.' },
  ],
};

const growth = {
  id: 'growth', nav: 'Growth & execution', kicker: 'Growth', title: 'The pipeline: ₹71,779 cr of lines under construction, two HVDC links in FY29-FY30, ₹21,000-25,000 cr of capex a year',
  blocks: [
    { p: `**Capex.** ${G.capex} **Capitalisation.** ${G.capitalisation}` },
    { exhibit: { type: 'table', title: 'Large projects under construction (Jun-2026)', head: ['Project', 'Size', 'Levelised tariff (₹ cr a year)', 'Expected'], rows: [
      ['Bhadla-Fatehpur HVDC (Rajasthan-UP)', '2,400 ckm', '3,557', '"Beginning of 2029" (q1call)'],
      ['KPS-III HVDC (Khavda-South Olpad)', '1,200 ckm', '2,392', '~Dec-2029 (q1call)'],
      ['Eleven other TBCB and regulated projects (Pune-III, Khavda IV-A, Jamnagar, Mahan, WRNES Talegaon, South Kalamb and others)', '~4,300 ckm', '3,561', 'FY27-FY29'],
      { hl: true, cells: ['**Total under construction**', '**7,926 ckm**', '**9,510**', '**Order book ₹71,779 cr**'] },
    ], source: 'Q1FY27 presentation; Q1FY27 call' } },
    { p: `**Funding.** ${G.funding} **Bidding.** ${G.bidding} **Smart meters.** ${G.smartMeters} ${G.rightOfWay}` },
    { exhibit: { type: 'table', title: 'Execution so far: what was promised and what happened', head: ['Item', 'Plan', 'Outcome by 30-Sep-2026'], wide: [1, 2], rows: [
      ['FY26 capitalisation', 'Large FY26 commissioning slate incl. Mumbai HVDC', '~₹15,300 cr capitalised (transmission ₹10,260 cr); Mumbai HVDC fully commissioned in March 2026'],
      ['Smart-meter installation', '~1 crore meters in FY27 (q4call)', '~2.0 mn in Q1FY27 (11.4 → 13.4 mn): ~0.7 mn a month vs ~0.83 mn needed'],
      ['Transmission wins', '25-30% of bids', '29% TBCB share in FY26; ₹4,700 cr Maharashtra win reported in Aug-2026 (Morgan Stanley)'],
      ['Leverage', '4.5-4.7x net debt/EBITDA', '4.5x at Mar-26 (company basis); QIP of ₹3,500 cr in Jul-2026'],
      ['Parallel distribution licences', 'Navi Mumbai and other applications', 'No progress; Maharashtra asked the regulator to wait for the tariff-policy amendment'],
      ['IntelliSmart', 'Close after approvals', 'Pending CCI at 30-Sep-2026'],
    ], source: 'Q4FY26 and Q1FY27 calls and presentations; Morgan Stanley via Outlook Business (27-Aug-2026)' } },
    { callout: `**Our view:** the order book makes FY27-FY29 transmission growth visible; we haircut the guided capitalisation by ~10% for right-of-way delays and do not put any value on parallel licences, IntelliSmart or new meter orders. Capex in our model is ₹${AS.capexGuided.map(n0).join(' / ')} cr in FY27-29E (guidance for FY27-28; our estimate for FY29E), funded mostly with debt.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: scale and access to capital in an auction market; a regulated monopoly in Mumbai',
  blocks: [
    { p: C.business.transmission.split('. ').slice(-1)[0] + ' ' + X.D.moat },
    { verdicts: [
      ['Contracted cash flows', 'Strong', '35-year TSAs; regulated returns in Mumbai; 10-year meter contracts', 'Little demand risk once built'],
      ['Winning bids', 'Moderate', '29% TBCB share; competes on price with Power Grid and private bidders', 'Growth depends on bidding discipline'],
      ['Execution', 'Good', 'Availability 99.6%+; large HVDC delivered in Mumbai', 'Right of way remains an industry-wide risk'],
      ['Cost of capital', 'Moderate', 'AA+ / AAA ratings; dollar bonds; but group headlines can widen spreads', 'The key input to returns in an auction business'],
      ['ESP', 'Weak', 'Spread trading on group-sourced power; no structural edge shown yet', 'Earnings can reverse'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM Research; company documents' },
  ],
};

module.exports = { segments, growth, moat };
