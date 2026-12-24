// IEX report, part 3: the two drivers: volume by market and revenue per unit (the "segment" chapter), and market coupling.
const X = require('./IEX.ctx');
const { C, D, F, AS, n0, n1, n2, SA, SQ, YRS, vol, paise, epsSep28, pem, VAR3, price } = X;
const RB = AS.revenueBuild;
const noCoupleSales = F.sales[1] * 1.12 * 0.99, noCoupleEps = F.eps[2] + (noCoupleSales * AS.ebitdaMargin[1] / 100 - F.ebitda[2]) * X.t / X.sh;

const markets = {
  id: 'markets', nav: 'Volume and price per unit', kicker: 'Segments', title: 'Revenue = units traded × ~4 paise: volume grows 15-20%, the paise drift down',
  blocks: [
    { p: `IEX reports one business segment, so we model the two things that make up revenue. **Volume**: electricity traded rose from 121 BU in FY25 to 141.1 BU in FY26 (+17%) and 37.5 BU in Q1FY27 (+16%); August 2026 was a record 13.94 BU (+20.2%), with a hot summer and strong real-time trade. The Real-Time Market is now as big as the Day-Ahead Market (management expects it to grow at least 25-30% a year and overtake DAM). **Revenue per unit**: ${SA.at(-2).paise} paise in FY25, ${SA.at(-1).paise} in FY26 and ${SQ.at(-1).paise} in Q1FY27 (${SQ[0].paise} a year earlier), because certificate revenue fell away: REC sell bids collapsed (RECs -81% in Q1FY27, -86.6% in August). The fee itself (2 paise a side) did not change.` },
    { exhibit: { type: 'table', title: 'Our revenue build', head: ['', 'FY25', 'FY26', ...YRS], rows: [
      ['Electricity traded (BU)', n1(SA.at(-2).total), n1(SA.at(-1).total), ...vol.map(n1)],
      ['  growth', '+19%', '+17%', ...RB.volumeGrowthPct.map(g => `+${g}%`)],
      ['Revenue per unit (paise)', n2(SA.at(-2).paise), n2(SA.at(-1).paise), ...paise.map(n2)],
      ['  change', '–', `${n1((SA.at(-1).paise / SA.at(-2).paise - 1) * 100)}%`, ...RB.paiseGrowthPct.map(g => `${g}%`)],
      ['Revenue from operations (₹ cr)', n0(SA.at(-2).revenue), n0(SA.at(-1).revenue), ...F.sales.map(n0)],
    ], source: 'AR FY26 p.44; Screener.in; GAM estimates (IEX.ctx1.js checks the build against the model)' } },
    { p: `**Why FY29E is flat.** We assume the Day-Ahead Market is coupled from FY29 (PL's base case is FY28-29; JM's "not before Dec-2027") and that IEX loses about a fifth of its DAM volume, so total volume grows ${RB.volumeGrowthPct[2]}% instead of ~13%, and we take ${-RB.paiseGrowthPct[2]}% off revenue per unit for fee competition once the order book is shared. Without coupling (FY28E's +12% volume and -1% per unit repeated, margin held at ${AS.ebitdaMargin[1]}%) FY29E revenue would be ~₹${n0(noCoupleSales)} cr and EPS ~₹${n2(noCoupleEps)} instead of ₹${n2(F.eps[2])} (our arithmetic).` },
    { pair: [
      { type: 'column', title: 'Volume keeps growing even in our coupled FY29E', unit: 'Electricity traded on IEX (BU); FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'BU', values: [SA.at(-2).total, SA.at(-1).total, ...vol.map(v => Math.round(v * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'AR FY26; GAM estimates' },
      { type: 'line', title: 'Revenue per unit drifts down', unit: 'Operating revenue ÷ electricity units (paise)', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Paise', values: [SA.at(-2).paise, SA.at(-1).paise, ...paise.map(p => Math.round(p * 100) / 100)], fmt: 'n2' }], labels: 'all', min: 3.5, max: 4.6, source: 'Screener.in; AR FY26; GAM estimates' },
    ] },
  ],
};

const coupling = {
  id: 'coupling', nav: 'Market coupling', kicker: 'The key debate', title: 'Market coupling: the regulator proposes to share IEX\'s order book; the question is when and how much share moves',
  blocks: [
    { p: 'Today each exchange runs its own auction, and buyers and sellers crowd onto the one with the most bids because that is where they get the best price and the surest fill: IEX holds almost all of the Day-Ahead Market. **Market coupling** pools the bids from all three exchanges into one national auction run by a coupling operator (Grid India in the April-2026 draft), which sets one price and hands the matched trades back to each exchange to settle. After that a bid on PXIL or HPX clears exactly like a bid on IEX, so the reason to concentrate on IEX goes; members, settlement and the fee stay with each exchange, which is why management argues share will hold.' },
    { exhibit: { type: 'table', title: 'The two sides, in their own words', head: ['Who', 'Says', 'Source'], wide: [1], rows: [
      ['CERC (order, 23-Jul-2025)', 'Initiate the process of coupling the Day-Ahead Market in January 2026', 'Analyst-meet deck p.24'],
      ['IEX (appeal)', 'Gains "insignificant" (0.3% of welfare in the regulator\'s own simulations), process not followed, order "only sought to re-distribute market share of IEX"', 'Deck p.24'],
      ['Grid India (comments on the draft)', 'Scope unclear; a sole operator is a "single point of failure"; exchanges should be a fall-back; inter-exchange settlement needs rules', 'Deck p.25'],
      ['IEX CMD (24-Jul-2026)', 'Even if DAM is coupled the impact "may be about 20, 30, 40%" of DAM volume; RTM coupling harder still', 'Meet transcript pp.4-5'],
      ['JM Financial (6-Jan-2026)', 'Coupling not before Dec-2027; IEX share ~75% in FY28E falling to ~60% by FY30E; bear 50% share and a 25% fee cut', 'JM p.1-2'],
      ['PL (25-Jul-2026)', 'Timeline materially longer; FY28-29 "now looks like the base case"; bidding stays on-exchange so IEX\'s API edge survives', 'PL p.2'],
    ], source: 'As listed; all dated on or before 30-Sep-2026' } },
    { exhibit: { type: 'table', title: 'What coupling and a fee cut would do to Sep-28E EPS (our arithmetic)', head: ['Case', 'Sep-28E EPS (₹)', `Value at ${pem.base}x (₹)`, 'vs base'], rows: [
      ['Base (DAM coupled from FY29, ~20% of DAM lost, revenue per unit -4%)', n2(epsSep28), n0(pem.base * epsSep28), '–'],
      ['DAM coupled from FY28, 40% of DAM volume lost', n2(epsSep28 - X.coupleCut), n0(VAR3[2].tp), `−${n0(X.coupleCut / epsSep28 * 100)}%`],
      ['Fee cap cut from 2 to 1.5 paise a side from FY28', n2(epsSep28 - X.feeCut), n0(VAR3[1].tp), `−${n0(X.feeCut / epsSep28 * 100)}%`],
      ['Both', n2(epsSep28 - X.feeCut - X.coupleCut * 0.75), n0(Math.round(pem.base * (epsSep28 - X.feeCut - X.coupleCut * 0.75) / 5) * 5), `−${n0((X.feeCut + X.coupleCut * 0.75) / epsSep28 * 100)}%`],
    ], source: `GAM Research. Lost revenue drops ~95% to profit (costs are fixed); DAM = ${n1(X.damShare * 100)}% of FY26 volume (AR FY26 p.44). Both = fee cut plus coupling on the lower fee. These are earnings cases; the market multiple would also fall` } },
    { callout: `**Our view.** Coupling is a question of when, not whether: the order, the draft, CERC's reported statement to the Supreme Court and the draft's naming of Grid India as operator all point one way, even if the timetable slips. The fixed cost base turns any lost revenue almost one-for-one into lost profit. But the damage is bounded: DAM is ~${n1(X.damShare * 100)}% of volume, IEX keeps its members, settlement and the faster-growing Real-Time Market, and the stock at ₹${price} already trades at ~16x Sep-28E EPS. We assume DAM coupling in FY29 with a fifth of DAM lost; the bear case brings it forward a year and doubles the loss.` },
  ],
};

module.exports = { markets, coupling };
