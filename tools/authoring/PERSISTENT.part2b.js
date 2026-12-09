// Persistent report, part 2b: units and markets, deals and clients, people and delivery (the operating chapters).
const X = require('./PERSISTENT.ctx2');
const { n0, n1, rup, SA, SQ, QL, SG, A26, A25, A24, Q1, SEGS, SN, UB, usd, usdGrowth } = X;
const last = SQ.at(-1), sg = v => `${v >= 0 ? '+' : ''}${v}%`;
const g26 = k => (A26[k + 'Usd'] / A25[k + 'Usd'] - 1) * 100, g25 = k => (A25[k + 'Usd'] / A24[k + 'Usd'] - 1) * 100;
const DRV = { bfsi: 'Banks, insurers, payments; data and core modernisation; the fastest-growing unit in FY25-26 (+18%, +28%)', hls: 'Payers, providers, pharma and med-tech; +54% in FY25 on large deals, +10% in FY26; flat QoQ in Q1FY27', sw: 'Software and technology companies (incl. the top client and the US$650 m+ deal), plus emerging industries; +7.7% QoQ in Q1FY27' };
const verticals = {
  id: 'verticals', nav: 'Units & markets', kicker: 'Units', title: 'Units: BFSI carried FY26, Hi-Tech carries FY27; healthcare is the swing factor',
  blocks: [
    { p: `In FY26 BFSI grew ${n1(g26('bfsi'))}% in dollars to US$${n0(A26.bfsiUsd)} m and became a third of revenue; Software/Hi-Tech grew ${n1(g26('sw'))}% (US$${n0(A26.swUsd)} m) and Healthcare ${n1(g26('hls'))}% (US$${n0(A26.hlsUsd)} m) after a ${n1(g25('hls'))}% jump in FY25. In Q1FY27 the order flipped: Hi-Tech +${last.swQoQ}% QoQ on the large-deal ramp, BFSI +${last.bfsiQoQ}%, HLS ${last.hlsQoQ}%. Geographically Persistent is a North American business (${last.na}% in Q1FY27); Europe is only ${last.eu}% and India ${last.in}% (partly captive-centre set-ups and resold software). Nagarro, if completed, would change the mix more than any organic trend: Europe to ~22% of the combined group and a new industrial/automotive unit.` },
    { exhibit: { type: 'table', title: 'Units: what they are, how they grew, what we model', head: ['Unit', 'FY26 share', 'FY26 USD growth', 'Q1FY27 YoY / QoQ', 'GAM USD growth FY27E / 28E / 29E', 'What drives it'], wide: [5], rows: SEGS.map(k => [SN[k], `${n1(A26[k])}%`, sg(n1(g26(k))), `${sg(last[k + 'YoY'])} / ${sg(last[k + 'QoQ'])}`, UB.growthPct[k].map(sg).join(' / '), DRV[k]]).concat([{ hl: true, cells: ['**Total**', '**100%**', `**+${n1((A26.usdRevM / A25.usdRevM - 1) * 100)}%**`, `**+${Q1.usdYoY}% / +${Q1.usdQoQ}%**`, `**${usdGrowth.map(g => '+' + n1(g) + '%').join(' / ')}**`, 'Organic; Nagarro excluded'] }]), source: 'Q4FY26 and Q1FY27 fact sheets; GAM Research' } },
    { pair: [
      { type: 'line', title: 'Mix: BFSI ~34%, Hi-Tech back above 40%', unit: 'Share of revenue (%)', x: SQ.filter(q => q.bfsi).map(q => q.q), series: SEGS.map(k => ({ name: SN[k], values: SQ.filter(q => q.bfsi).map(q => q[k]), fmt: 'pct' })), labels: 'last', min: 20, max: 45, source: 'Persistent fact sheets' },
      { type: 'column', title: 'USD revenue by unit, FY24-29E', unit: 'US$ m', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: SEGS.map(k => ({ name: SN[k], values: [A24[k + 'Usd'], A25[k + 'Usd'], A26[k + 'Usd'], ...usd.map(u => Math.round(u[k]))], fmt: 'num' })), labels: 'none', source: 'Persistent fact sheets; GAM estimates FY27-29E' },
    ] },
    { callout: `**So what:** our FY27E USD growth of ${n1(usdGrowth[0])}% leans on Hi-Tech (+21%, the large deal) while BFSI slows to +15% and HLS recovers only to +12%; management ranks HLS and BFSI first for FY27. If HLS stays flat for two more quarters, FY27 lands nearer +14-15%.` },
  ],
};

const deals = {
  id: 'deals', nav: 'Deals, clients & AI', kicker: 'Order book', title: 'Order book: a record quarter on one very large deal; underlying bookings ~US$500-600 m a quarter',
  blocks: [
    { p: `Persistent booked US$${n0(last.tcvM)} m of TCV in Q1FY27 (new business US$${n0(last.newTcvM)} m), against US$460-675 m a quarter over the previous eight quarters. Strip out the US$650 m+ deal and Q1 was ~US$500 m, in the normal range. Over twelve months TCV was US$3,031 m and ACV (first-year value) US$1,932 m, +16.8% YoY, which matches the ~16-17% growth we model. The large deal is net new, with an existing US technology client (the top client is in Hi-Tech), and runs 6.5 years (~US$100 m a year on average); it contributed from Q1, reaches 75-80% of run-rate in Q2 and full run-rate in Q3FY27.` },
    { pair: [
      { type: 'column', title: 'TCV: US$520-675 m a quarter, then US$1,146 m', unit: 'Total contract value (US$ m)', x: QL.slice(1), series: [{ name: 'TCV', values: SQ.slice(1).map(q => q.tcvM), fmt: 'num' }], labels: 'all', source: 'Persistent fact sheets' },
      { type: 'column', title: 'Clients over US$1 m a year: 178 to 214', unit: 'Number of clients (TTM revenue > US$1 m)', x: ['FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Clients', values: [A24.clients1m, A25.clients1m, A26.clients1m, last.clients1m], fmt: 'num' }], labels: 'all', source: 'Persistent fact sheets' },
    ] },
    { exhibit: { type: 'table', title: 'Recent deals, acquisitions and AI moves', head: ['When', 'What', 'Why it matters'], wide: [1, 2], rows: [
      ['FY22-FY23', 'Six acquisitions (Salesforce, data, healthcare and contact-centre capabilities), ~₹1,050 cr', 'Built HLS and BFSI capability; earn-outs later reversed as targets were missed'],
      ['FY26', 'TCV US$2.4 bn; HLS large deals in FY25 annualised', 'BFSI +28% in USD'],
      ['Jun-2026', 'US$650 m+ strategic services deal, 6.5 years, US technology leader', 'Record bookings; margin accretive per management'],
      ['26-Jun-2026', 'Offer for Nagarro SE at EUR81 a share (EV ~EUR1.27 bn)', 'Doubles revenue to ~US$2.9 bn pro forma; adds Europe and industrials; leverage ~2x'],
      ['FY26-27', 'SASVA platform releases (Storyboard, Incognito Mode); partnerships with Anthropic, OpenAI, NVIDIA, DigitalOcean', 'AI positioning; ~US$8-9 m a year capitalised'],
    ].map(r => r.map(rup)), source: 'Fact sheets and calls; AR FY26; Nagarro deal call (28-Jun-2026)' } },
    { callout: '**So what:** the order book supports FY27. The test is FY28: once the large deal is at full run-rate, Persistent needs another US$2 bn+ of new bookings a year just to keep growing ~15%, while AI makes each renewal smaller.' },
  ],
};

const rpe = SQ.slice(1).map((q, i) => ({ q: q.q, v: q.usdRevM * 4 / ((q.headcount + SQ[i].headcount) / 2) * 1000 }));
const people = {
  id: 'people', nav: 'People & delivery', kicker: 'Workforce', title: 'People: 28,640 staff, utilisation off its peak as Persistent hires ahead of the big deal',
  blocks: [
    { p: `Headcount was ${n0(last.headcount)} at Jun-2026, +${n0(last.headcount - SQ.at(-2).headcount)} in the quarter and +${n0(last.headcount - SQ[4].headcount)} in a year (+${n1((last.headcount / SQ[4].headcount - 1) * 100)}%), slower than USD revenue (+${Q1.usdYoY}%), so revenue per employee keeps rising. Utilisation (incl. trainees) rose from 82% in Q1FY25 to ~88% in FY26, the main source of FY25-26 margin gains, and slipped to ${last.utilPct}% in Q1FY27 with hiring for the deal ramp. Attrition is ${last.attritionPct}% (TTM), inside the 12-15% comfort band. 85% of effort is delivered from India (24,856 of the staff are in India). FY26 bonuses were paid at 103%; the FY27 wage hike took effect on 1-Jul-2026.` },
    { pair: [
      { type: 'column', title: 'Headcount: 23,500 to 28,600 in two years', unit: 'Closing headcount', x: QL, series: [{ name: 'Headcount', values: SQ.map(q => q.headcount), fmt: 'num' }], labels: 'ends', source: 'Persistent fact sheets' },
      { type: 'line', title: 'Utilisation and attrition', unit: '%', x: QL, series: [{ name: 'Utilisation (incl. trainees)', values: SQ.map(q => q.utilPct), fmt: 'pct' }, { name: 'Attrition (TTM)', values: SQ.map(q => q.attritionPct), fmt: 'pct' }], labels: 'last', source: 'Persistent fact sheets' },
    ] },
    { exhibit: { type: 'table', title: 'Revenue per employee (annualised US$ thousand, average headcount)', head: ['', ...rpe.map(r => r.q)], rows: [['Revenue per employee', ...rpe.map(r => n1(r.v))]], source: 'Persistent fact sheets; GAM calculation' } },
    { callout: '**So what:** revenue per head (~US$64-65k annualised) is high for an Indian IT firm, reflecting engineering work and resold software. The FY25-26 margin gain came largely from utilisation, which is near its ceiling; from here margin needs pricing, pyramid and offshore mix, all harder in an AI-deflation market.' },
  ],
};
module.exports = { verticals, deals, people };
