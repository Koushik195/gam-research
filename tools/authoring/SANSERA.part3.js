// Sansera Engineering report, part 3: the three businesses (Auto-ICE, tech-agnostic & xEV, ADS) with quarterly history and
// our build, and the competitive-advantage scorecard. Sansera reports one segment, so there is no segment profit here.
const X = require('./SANSERA.ctx');
const { C, D, SA, SQ, QL, n0, n1, BL, bld, yr } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const q = k => SQ.map(r => Math.round(r[k]));
const lineTable = (key, name) => ({ exhibit: { type: 'table', title: `${name}: history and our build (₹ crore)`, head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
  ['Revenue', n0(yr('FY24')[key + 'Rev']), n0(yr('FY25')[key + 'Rev']), n0(yr('FY26')[key + 'Rev']), ...bld.map(r => n0(r[key]))],
  ['growth', ...['FY24', 'FY25', 'FY26'].map((f, i) => `${n1((yr(f)[key + 'Rev'] / yr(['FY23', 'FY24', 'FY25'][i])[key + 'Rev'] - 1) * 100)}%`), ...BL[key + 'Growth'].map(g => `${g}%`)],
  { hl: true, cells: ['**Share of revenue**', ...['FY24', 'FY25', 'FY26'].map(f => `**${n1(yr(f)[key + 'Rev'] / yr(f).consRev * 100)}%**`), ...bld.map(r => `**${n1(r[key] / r.rev * 100)}%**`)] },
], source: 'Q1FY27 presentation slide 29 (mix x revenue); GAM estimates (assumptions.json build, checked against model revenue in SANSERA.ctx.js)' } });

const ice = {
  id: 'ice', nav: 'Auto-ICE', kicker: 'Business 1', title: 'Auto-ICE: two-thirds of revenue, still growing double digits, and the electrification risk',
  blocks: [
    { p: 'Auto-ICE is Sansera\'s original business: connecting rods, crankshafts, rocker arms, gear-shift forks and stem parts for motorcycle, scooter, car and truck engines and gearboxes. It is a niche where Sansera is a leader: an integrated forge-to-finished-part process, decades of approvals and in-house machine building. Revenue grew from ₹1,301 cr (FY21) to ₹2,452 cr (FY26), 13% a year, and 20.8% in Q1FY27 (PV +38%, CV +18.5%, 2W +14.6%) on a large base. Management is adding crankshaft forging and machining at Pantnagar (Plant 6) and Manesar (Plant 4), mainly for south-India two-wheeler makers that are outsourcing crankshafts, and says it has not lost share with any customer.' },
    { pair: [
      { type: 'column', title: 'Quarterly Auto-ICE revenue: ₹534 cr (Q1FY25) to ₹668 cr (Q1FY27)', unit: '₹ crore', x: QL, series: [{ name: 'Auto-ICE', values: q('iceRev'), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation slide 29 (mix x revenue)' },
      { type: 'stacked', title: 'ICE by vehicle: two-wheelers the biggest, PVs next', unit: 'Revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Two-wheelers', values: SA.map(a => Math.round(a.twRev)), fmt: 'num' }, { name: 'Passenger vehicles', values: SA.map(a => Math.round(a.pvRev)), fmt: 'num' }, { name: 'Commercial vehicles', values: SA.map(a => Math.round(a.cvRev)), fmt: 'num' }], source: 'Q1FY27 presentation slide 29; PV = ICE less 2W, 3W and CV' },
    ] },
    lineTable('ice', 'Auto-ICE'),
    { callout: `**So what:** ICE is a good business today (it funds everything else) and a shrinking share tomorrow. We model +${BL.iceGrowth.join('% / +')}% for FY27-29E, so ICE falls from ${n1(yr('FY26').icePct)}% of revenue to ~${Math.round(bld[2].ice / bld[2].rev * 100)}% by FY29E. The real risk is Indian two-wheeler electrification: motorcycles and scooters were ~35% of Q1FY27 revenue, and an electric scooter needs no connecting rod or crankshaft.` },
  ],
};

const agnostic = {
  id: 'agnostic', nav: 'Tech-agnostic & xEV', kicker: 'Business 2', title: 'Tech-agnostic & xEV: parts any vehicle needs, 13-14% of revenue',
  blocks: [
    { p: 'This line makes parts that do not depend on the engine: suspension, braking and steering parts, mirror housings and footrests (tech-agnostic, 8.6% of Q1FY27 revenue), and drivetrain gears, rotor shafts and motor housings for electric and hybrid vehicles (xEV, 5.1%). Customers include European premium two-wheeler makers, a leading European car maker, global Tier-1s and Indian EV makers. Revenue grew from ₹78 cr (FY21) to ₹472 cr (FY26) but only 6% in FY26, then 22% in Q1FY27 with xEV growing at twice the pace. The 60:40 JV with Nichidai (cold and warm forged precision parts) and new machining capacity at Bengaluru Plant 2 are aimed here; the ex-ADS order book includes ₹320 cr of peak annual revenue for this line.' },
    { pair: [
      { type: 'column', title: 'Quarterly tech-agnostic & xEV revenue', unit: '₹ crore', x: QL, series: [{ name: 'Tech-agnostic & xEV', values: q('taxRev'), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation slide 29 (mix x revenue)' },
      { type: 'column', title: 'xEV revenue: ₹8 cr (FY22) to ₹168 cr (FY26)', unit: '₹ crore', x: SA.map(a => a.fy), series: [{ name: 'xEV', values: SA.map(a => Math.round(a.xevRev)), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation slide 29 (mix x revenue)' },
    ] },
    lineTable('tax', 'Tech-agnostic & xEV'),
    { callout: '**So what:** this is the hedge against electrification, and it works on paper, but it is more price-competitive than engine parts and has grown unevenly (+100% in FY23, +42% FY24, +29% FY25, +6% FY26). We model +18% / 18% / 16%, in line with Q1 and the new capacity.' },
  ],
};

const ads = {
  id: 'ads', nav: 'Aerospace, defence & semiconductor', kicker: 'Business 3', title: 'ADS: from 4% to 14% of revenue in a year, a ~₹5,750 cr backlog, and the whole valuation debate',
  blocks: [
    { p: rup(`ADS started as an aerospace machining shop (AS9100-certified, dedicated Bengaluru plant) and now has three parts: aerospace (aero-engine and aerostructure parts for global primes), semiconductor equipment (ultra-high-precision machined parts for wafer-fab equipment makers) and defence (machined parts in small batches for ISRO, HAL and Israeli customers). Reported ADS revenue (including scrap and tooling) was ₹336 cr in FY26 and ₹145 cr in Q1FY27 (more than 3x). ${C.orderBook.adsNote} Management guides ₹550-600 cr for FY27 and says ADS runs at 25-30% EBITDA, against 17-18% for the rest of the company. ${C.guidance.ads}`) },
    { pair: [
      { type: 'column', title: 'Quarterly ADS revenue (₹ crore)', unit: '₹ crore', x: QL, series: [{ name: 'ADS', values: q('adsRev'), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation slides 7 and 29' },
      { type: 'column', title: `ADS share of revenue: 3.8% (FY21) → 9.6% (FY26) → ~${Math.round(bld[2].adsShare)}% (FY29E)`, unit: '% of revenue', x: [...SA.map(a => a.fy), 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'ADS share', values: [...SA.map(a => a.adsPct), ...bld.map(r => Math.round(r.adsShare * 10) / 10)], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation slide 29; GAM estimates' },
    ] },
    lineTable('ads', 'ADS'),
    { callout: `**So what:** ADS is a genuine second business: long qualification cycles, high precision, high margins and order visibility to FY31. Our build (₹${n0(bld[0].ads)} / ${n0(bld[1].ads)} / ${n0(bld[2].ads)} cr) is near the guidance for FY27 and assumes the new semiconductor order adds from CY27. But ₹5,750 cr over five years is ~₹1,150 cr a year at peak, a customer forecast rather than firm deliveries, concentrated in semiconductor equipment, an industry that has cut orders hard before. The stock price assumes this business keeps compounding at 40-70% a year; our base case already assumes most of that.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real but narrow moat in precision forging and machining',
  blocks: [
    { verdicts: [
      ...D.moat.map(([dim, v, ev]) => [dim, v, ev, { 'Precision forging plus machining, in-house': 'Lowers cost and protects quality; hard to copy quickly', 'Qualification and customer stickiness': 'Revenue sticky per programme; ADS approvals are a real barrier', 'Pricing power': 'Margins follow utilisation and cost pass-through', 'Scale': 'Strong in niches, not a scale player', 'Diversification': 'Lower risk from any one customer or vehicle type' }[dim] || '']),
      ['Disclosure', 'Moderate', 'Detailed mix, order book and customer concentration; no segment profit, ADS margin or MMRFIC financials', 'The ADS margin claim cannot be checked from outside'],
    ], head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (annual report FY26, presentations and calls to Aug-2026)' },
    { callout: '**Honest verdict:** Sansera has a narrow but real moat: integrated precision forging and machining, decades of approvals and a growing list of hard-to-qualify aerospace and semiconductor customers. It does not have pricing power (cost pass-through lags, OEMs dual-source), and in ADS it competes with long-established global machinists. Competitive position: GREEN for the franchise, but a moat is not the same as a growth rate, and the price is paying for growth.' },
  ],
};

module.exports = { ice, agnostic, ads, moat };
