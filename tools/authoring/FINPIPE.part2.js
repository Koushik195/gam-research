// Finolex Industries report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./FINPIPE.ctx');
const { C, D, SA, n0, n1 } = X;
const PR = C.profile;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A PVC pipe maker that makes its own PVC: farm pipes first, plumbing second',
  blocks: [
    { p: `Finolex Industries makes PVC pipes and fittings (agricultural, plumbing and sewage, CPVC hot-water pipe, borewell casing, fittings, solvents) at Ratnagiri, Urse and Masar in Maharashtra: ${n0(332736)} tonnes and ₹4,113 cr of revenue in FY26. ${PR.capacity}. ${PR.resinRoutes}. Most of the resin goes into its own pipes (~1% of revenue is external resin sales), so it captures the resin maker's spread on top of the pipe maker's. ${PR.mix}. ${PR.marketShare}. Since 1-Apr-2025 it reports one segment. It also owns 46.35% of Finolex Plasson (drip and sprinkler irrigation, equity-accounted), 49.99% of Pawas Port (dormant) and 14.51% of Finolex Cables (fair value through OCI). Finolex Cables and Orbit Electricals, both Chhabria-family vehicles, own 32.39% and 18.80% of Finolex Industries.` },
    { exhibit: { type: 'table', title: 'Finolex at a glance (FY26 unless stated)', head: ['Item', 'Figure', 'Comment'], wide: [2], rows: [
      ['Pipes & fittings sold', '332,736 t', 'FY25 347,982 t; Q1FY27 67,699 t (−26.5%)'],
      ['Capacity: pipes / resin', '520,000 t / 272,000 t', '64% of pipe capacity used in FY26'],
      ['Agri share of volume', '63% (Q1FY27 69%)', '67% in FY25; aim 50:50 "over 4-5 years"'],
      ['Fittings / CPVC share of volume', '11% / ~7%', 'CPVC ~7-8% of the PVC pipe market'],
      ['Revenue per kg', '₹123.6', 'Q1FY27 ₹130.6 after PVC rose'],
      ['EBITDA / margin', '₹679 cr / 16.5%', 'Incl. ₹35-40 cr Q4 inventory gain (CFO)'],
      ['Employees', '1,325', 'Permanent employees and workers, Mar-2026'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 investor presentations and calls; Anand Rathi (27-May-2026)' } },
    { callout: '**So what:** this is two businesses in one P&L. The pipe business is a branded, dealer-led, farm-heavy converter; the resin business is a commodity spread on imported EDC and VCM. When the spread is wide (FY21-22) the company earns far more than any pipe peer; when it closes (FY23) it earns less. Since FY26 the split is no longer disclosed.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Forty-five years of pipes and resin; two land deals and a family dispute in the last five',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.year, h.event, h.impact]), source: 'Annual reports FY21-FY26; investor presentations; Screener.in' } },
    { callout: '**Corporate actions:** shares split 1:5 (face value ₹10 to ₹2) with effect from 16-Apr-2021 (AR FY21); 62,04,76,905 shares since, with 21,63,000 held by the ESOP trust. No bonus or buyback in the period we cover. Dividends: ₹3.60 a share for FY25 (incl. ₹1.60 special) and ₹2.75 for FY26 (incl. ₹0.75 special). Land: leasehold rights on ~34.88 acres transferred in FY22 (₹376 cr gain) and ~25.27 acres at Chinchwad in FY25 (₹417 cr gain).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: farm and housing demand, priced off imported PVC',
  blocks: [
    { p: D.industry.demand + ' ' + D.industry.structure },
    { p: D.industry.pvc + ' ' + D.industry.cpvc + '.' },
    { exhibit: { type: 'table', title: 'Pipe volume growth: Finolex vs peers', head: ['Period', 'Finolex', 'Peers / industry', 'Source'], wide: [2], rows: [
      ['FY26', `${n1((SA.at(-1).vol / SA.at(-2).vol - 1) * 100)}%`, 'Supreme piping +14% while the industry fell ~9%', 'AR FY26; GAM SUPREMEIND report'],
      ['Q4FY26', '−0.5%', 'Astral +24.2%, Supreme +18.3%, Prince +23.2%', 'Anand Rathi (27-May-2026)'],
      ['Q1FY27', '−26.5%', 'Industry ~−8-10%; Supreme ~−14-15%; peers\' non-agri ~−18-20%', 'Q1FY27 call (7-Aug-2026); Motilal Oswal (28-Jul-2026) via the SUPREMEIND report'],
    ], source: 'Company calls and broker notes as cited' } },
    { p: D.industry.q1fy27 },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Finolex? Less than it reaches its peers',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Irrigation and farm incomes', 'Yes', 'Yes', 'Agri is 63-69% of volume; but it is also the most price-sensitive and destocks hardest when PVC falls (Q1FY27 agri −27%)'],
      ['Housing and plumbing', 'Partly', 'Partly', 'Non-agri ~31-37% of volume; Q1FY27 −24%; CPVC ~7% and fittings 11%, smaller than at Astral or Supreme'],
      ['Jal Jeevan Mission 2.0', 'Weakly', 'Weakly', 'Finolex sells only through dealers, not on government tenders (MD)'],
      ['PVC import protection (MIP, duty)', 'Yes (price)', 'Yes, more than peers', 'A higher PVC price lifts both the resin spread and inventory values; it lapses after six months unless extended'],
      ['Consolidation away from small extruders', 'Yes', 'Some', 'But Finolex lost share to Astral, Supreme and Prince in FY26-Q1FY27'],
    ], source: 'Company filings and calls; broker notes; GAM Research' } },
    { callout: '**Verdict:** the structural tailwinds (plastic replacing metal, housing, water) reach the pipe industry; Finolex gets less of them than its peers because it is farm-heavy and has under-built its plumbing range. The tailwind that helps Finolex most is the cyclical one: a firm PVC price behind import protection.' },
  ],
};

module.exports = { business, history, industry, tailwind };
