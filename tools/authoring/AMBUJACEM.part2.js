// Ambuja report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./AMBUJACEM.ctx');
const { C, D, SA, Q1, n0, n1, bld, EPT } = X;
const CAP = C.capacity, CQ = C.q1fy27;
const yr = f => SA.find(a => a.fy === f);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s second-largest cement group: 109 MTPA across Ambuja, ACC and Orient, ~15% of the market, mostly sold in bags',
  blocks: [
    { p: `Ambuja Cements is the Adani group's cement company. It owns 50.05% of ACC and 72.66% of Orient Cement, both listed, and has absorbed Sanghi Industries (Mar-2026) and Penna Cement (Apr-2026); ACC and Orient are next. Together they have ${CAP.now}: ${C.business.footprint}. In FY26 the group sold ${n1(yr('FY26').salesMt)} MT of cement (net of what group companies sell to each other), ~15% of India's ~491 MT, for revenue of ₹${n0(yr('FY26').sales)} cr. About 78% of Q1FY27 volume was "trade" (bags through dealers to home-builders), up from 74% a year earlier; premium brands were 34% of trade sales and blended cements 85% of output (Q1FY27 presentation).` },
    { exhibit: { type: 'table', title: 'The parts of the group', head: ['Part', 'What it is', 'Size'], wide: [1, 2], rows: C.business.parts, source: 'Q1FY27 presentation (28-Jul-2026, pp.4, 8, 24-25); Q1FY27 call; AR FY26' } },
    { pair: [
      { type: 'column', title: 'Sales volume: 59 MT (FY24) → 73.7 MT (FY26); FY27E 76.5 MT', unit: 'Consolidated cement sales (MT)', x: [...SA.map(a => a.fy), 'FY27E'], series: [{ name: 'Sales volume', values: [...SA.map(a => a.salesMt), bld[0].vol], fmt: 'n1' }], labels: 'all', source: 'Q4FY25 (FY24, clinker + cement) and Q4FY26 presentations; GAM estimate FY27E' },
      { type: 'column', title: 'Capacity: ~68 MTPA at the takeover, 109 today, 119 by Mar-2027', unit: 'Cement capacity (MTPA, consolidated)', x: CAP.path.map(p => p[0]), series: [{ name: 'MTPA', values: CAP.path.map(p => p[1]), fmt: 'n1' }], labels: 'all', source: CAP.pathSrc },
    ] },
    { p: `**Costs decide the margin.** In FY26 power and fuel (₹10,024 cr) and freight (₹9,497 cr) were each about a quarter of revenue, raw materials ₹6,743 cr, staff ₹1,603 cr and other costs ₹6,251 cr (Q4FY26 presentation). Per tonne, total cost was ₹4,241 in Q1FY27 (staff ₹222; primary lead distance cut by 20 km YoY to 249 km), against ~₹5,000 when the Adani group took over in 2022 (CEO, Q1FY27 call). Green power (973 MW of renewables, 228 MW of waste-heat recovery) supplied 34% of power. Revenue per tonne was ₹${n0(Q1.revPerT)}, with the cement price at ₹261 a bag.` },
    { callout: '**So what:** Ambuja is a scale player built by acquisition, now trying to turn scale into cost leadership. Its revenue depends on regional cement prices it does not control; its margin story depends on the group (cheap green power, coal, ports and logistics) delivering ₹4,000 a tonne. That is the whole thesis.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From Holcim\'s Indian arm to the Adani roll-up: five deals in four years, two more pending',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.history, source: 'AR FY26 (notes 15, 61, 68 and the investment schedule); Q1FY27, Q4FY26, Q4FY25 and Q4FY24 presentations; Adani media release (22-Dec-2025); exchange filings reported 28-30 Sep-2026' } },
    { exhibit: { type: 'table', title: 'Capacity roadmap: what was promised, and when', head: ['Date', 'Plan'], wide: [1], rows: CAP.roadmap.concat([['29-Jul-2026', 'Emkay reports that management recalibrated the FY28 goal to ~130 MTPA (Emkay result update)']]), source: 'Company presentations and calls as dated; Adani media release (22-Dec-2025); Emkay (29-Jul-2026)' } },
    { callout: `**Pattern:** buy capacity (Sanghi, Penna, Orient, Tuticorin and Rajpura grinding units), merge it into one platform and promise cost synergies. The numbers moved in steps: shares rose from 198.6 cr to 248.5 cr (warrants, Adani Cementation, Sanghi); cash went from ₹24,338 cr (incl. April-2024 warrant money) to ₹1,770 cr; EBITDA per tonne fell from ₹1,081 (FY24) to ₹${n0(EPT.FY26)} (FY26). The ACC and Orient mergers add ~${n1(X.MERGE.newShares)} cr shares and remove ₹${n0(X.NCI)} cr of minorities; we do not assume them before the tribunal approves.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian cement: demand +6-8% a year, capacity growing as fast, and a top-two that sells close to half the market',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.capacity}` },
    { exhibit: { type: 'table', title: 'What drives cement earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for Ambuja'], wide: [1], rows: D.industry.drivers, source: D.industry.src } },
    { p: D.competition },
    { callout: '**So what:** demand is good, but capacity is being added as fast, so prices rise only when costs force them. In that market the low-cost producer wins; Ambuja is trying to become one, but its acquired plants (Penna, parts of ACC and Sanghi) still carry higher costs.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s construction tailwinds reach Ambuja\'s shareholders? Volume only partly; price not at all',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Ambuja', 'Verdict'], wide: [1], rows: [
      ['Housing (~55% of cement demand)', `Trade share 78% in Q1FY27, but trade volume −2% YoY (CEO); July trade +8%`, 'Partly'],
      ['Infrastructure (~30%)', 'Non-trade volume −21% YoY in Q1FY27 as low-margin bulk sales were cut', 'Deliberately not chased'],
      ['Demand growth 6-8% a year', `Group volume +16% in FY26 (acquisitions) but −7% in Q1FY27 vs industry ~+10%`, 'Not in FY27 so far'],
      ['Consolidation', 'Ambuja and UltraTech bought most stressed capacity in 2022-25', 'Partly: prices still follow costs'],
      ['GST cut (28% → 18%, Sep-2025)', 'Lower price to the buyer; kept as volume, not price', 'Neutral for margin'],
      ['Group synergies (power, coal, ports, logistics)', `Cost/t ~₹5,000 (2022) → ₹${n0(CQ.costPerT)} (Q1FY27); green power 34%`, 'Reaching it, slowly'],
    ], source: 'Q1FY27 call (28-Jul-2026) and presentation; Q4FY26 presentation; ICRA (30-Sep-2026)' } },
    { callout: `**Verdict:** the industry's volume tailwind is reaching Ambuja less than its peers this year by choice (value over volume), and the price tailwind does not exist. The one tailwind that is its own is cost: if ₹4,000 a tonne arrives and stays in margin, EBITDA per tonne could exceed ₹1,000; our forecasts take ₹${bld.map(r => n0(r.ept)).join(' / ')}.` },
  ],
};

module.exports = { business, history, industry, tailwind };
