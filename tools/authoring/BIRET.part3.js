// Brookfield India REIT report, part B-3: industry, tailwind test, leasing and portfolio, moat.
const X = require('./BIRET.ctx');
const { C, SG, R, n0, n1, n2, price, trailYield } = X;
const IN = C.industry, L = C.leasing, T = C.tenants, Q1 = C.q1fy27, RC = X.RD0.close30Sep;
const ann = fy => SG.annual.find(a => a.fy === fy);
const PEERNAME = { EMBASSY: 'Embassy Office Parks REIT', MINDSPACE: 'Mindspace Business Parks REIT', NXST: 'Nexus Select Trust (malls)' };

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian office demand is at a record, led by global capability centres; listed REITs price that rent at a 5-7% yield',
  blocks: [
    { bullets: [
      `**Demand.** Office absorption in India reached a record 45 million sq ft or more in the first half of calendar 2026, about 10% more than a year earlier. Global capability centres (GCCs: the in-house technology, finance and research arms of multinationals) took about 20 million sq ft, roughly 43% of it (industry data quoted by BIRET's management, call of 11-Aug-2026).`,
      `**Quality.** Green-certified buildings took about 73% of leasing in the quarter (same source). Large, institutionally run campuses win share from strata (floor-by-floor) buildings.`,
      `**Supply.** Management says vacancy is in single digits in the micro-markets it operates in and that "India is a supply side problem, not a demand side problem". That is the landlord's view; we have no independent vacancy data for each micro-market at 30-Sep-2026.`,
      `**SEZs.** Much of India's older IT space sits in special economic zones (SEZs), whose processing areas could be let only to export units. Rules now allow floors to be converted to non-processing use, which widens the tenant base. ${n1(L.sez.npaMsf)} million of BIRET's ${n1(L.sez.totalMsf)} million SEZ sq ft is converted or applied for.`,
      `**Tax.** On 6-Aug-2026 the Lok Sabha passed a bill that would let REIT SPVs move to the lower corporate tax regime without losing the tax pass-through of dividends, and use their old MAT credits. It was not enacted when BIRET approved its results (10-Aug-2026), and we have not verified that it was by 30-Sep-2026. Management puts the saving at about 8 percentage points of tax for its larger SPVs. Not in our forecasts.`,
    ] },
    { exhibit: { type: 'table', title: 'Listed REITs on 30-Sep-2026', head: ['REIT', 'Type', 'Close (₹)', 'Trailing DPU yield', 'Own median yield', 'Used in the sector move?'], wide: [5], rows: [
      ...R.peers.map(p => [PEERNAME[p.sym], p.sym === 'NXST' ? 'Retail' : 'Office', n2(RC[p.sym]), `${n2(p.currentYield)}%`, `${n2(p.medianYield)}% (since ${X.qlab(p.from)})`, 'Yes']),
      { hl: true, cells: ['**Brookfield India REIT**', 'Office', `**${n2(price)}**`, `**${n2(R.self.currentYield)}%**`, `${n2(R.self.medianYield)}% (since Sep-21)`, 'No (subject)'] },
      ['Knowledge Realty Trust', 'Office', n2(RC.KRT), '–', '–', 'No: listed Aug-2025, too short a history'],
      ['Bagmane Prime Office REIT', 'Office', n2(RC.BAGMANE), '–', '–', 'No: listed May-2026'],
    ], source: 'BSE closes for 30-Sep-2026; distribution histories of each REIT (last four quarters, each counted 45 days after its quarter end); GAM Research' } },
    { callout: `**So what:** BIRET has the highest trailing yield of the listed office REITs (${n2(R.self.currentYield)}%, against ${n2(R.peers[0].currentYield)}% for Embassy and ${n2(R.peers[1].currentYield)}% for Mindspace). The market prices its Delhi-NCR and Kolkata-heavy, SEZ-heavy portfolio below the Bengaluru and Mumbai portfolios of its peers. Its own yield is ${n2(R.self.currentYield)}% against a ${n2(R.self.medianYield)}% median since 2021, so it has re-rated less than Mindspace.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach BIRET?', title: 'Mostly yes: occupancy and rents are rising, but its weaker parks lag the market',
  blocks: [
    { exhibit: { type: 'table', title: 'Sector tailwind against BIRET\'s numbers', head: ['Tailwind', 'Evidence at BIRET', 'Verdict'], wide: [1], rows: [
      ['GCC expansion', `39% of Q1FY27 gross leasing (Honeywell, KPMG Global Services); about half in FY26`, 'Reaching'],
      ['Rising rents', `Re-leasing spread ${Q1.releasingSpread}% in Q1FY27, ${ann('FY26').spread}% in FY26; in-place rent ₹${ann('FY24').rentPsf} (FY24) to ₹104 per sq ft (Jun-26), partly from buying pricier Mumbai and Bengaluru space`, 'Reaching'],
      ['Occupancy recovery', `${ann('FY24').occupancy}% (FY24) to ${Q1.occupancy}% (Jun-26); management expects about 96% by Mar-27`, 'Reaching'],
      ['Weaker parks', `G2 Gurugram ${L.g2Occ}% let, G1 ${L.g1Occ}%, Pavilion Mall 70%; Ecoworld Campus 3 (0.7 mn sq ft) being refurbished after its tenant left`, 'Lagging'],
      ['SEZ conversion', `Converted / applied floors are only ${L.sez.npaOcc}% let at ₹${L.sez.npaRent} per sq ft`, 'Not yet'],
      ['Cheaper money', 'Average cost of debt 7.3%; 86% of debt floating, mostly linked to the repo rate, so rate cuts pass through quickly (and rises too); AAA from CRISIL and ICRA', 'Reaching, both ways'],
    ], source: 'Q1FY27 presentation pages 4-7, 14, 21; call of 11-Aug-2026; Q4FY26 call' } },
    { callout: '**Verdict:** the demand tailwind reaches BIRET through lease-up, which is where its growth comes from: 93% let today against 82% two years ago. The test for the next two years is whether G1, G2 and Campus 3 fill at market rents; management says G1 and G2 should approach the portfolio average "over the next 3, 4 quarters".' },
  ],
};

const EXP = ['9MFY27E', 'FY28E', 'FY29E', 'FY30E'];
const portfolio = {
  id: 'portfolio', nav: 'Leasing & expiries', kicker: 'Leasing', title: `Leasing: ${n1(Q1.grossLeasingMsf)} million sq ft a quarter at a ${Q1.releasingSpread}% spread; a third of rent expires by FY30, mostly below market`,
  blocks: [
    { p: `In Q1FY27 BIRET leased ${n1(Q1.grossLeasingMsf)} million sq ft (${Q1.newLeasingKsf}k new, ${Q1.renewalsKsf}k renewals) at an average ₹100 per sq ft a month for 9.8 years, despite more than 1 million sq ft of expiries. It also renewed early 565k sq ft (80%) of Airtel Center, Gurugram, for nine years with a five-year lock-in, two years before expiry. Contracted escalations added ${L.escalationQ1}. Technology-services tenants made up 63% of renewals, with an average term of about 11 years.` },
    { exhibit: { type: 'table', title: 'Lease expiries and mark-to-market (MTM) headroom', head: ['Period', 'Cumulative share of rent expiring', 'In-place rent at expiry (₹/sq ft/month)', 'MTM spread to market rent'], rows: [
      ['Q1FY27 (actual)', '–', n0(L.rentAtExpiry.Q1FY27), `${L.mtm.Q1FY27}% achieved`],
      ...EXP.map(k => [k.replace('9MFY27E', '9M FY27E'), `${L.expiryCumPct[k]}%`, n0(L.rentAtExpiry[k]), `${L.mtm[k]}%`]),
    ], source: 'Q1FY27 presentation page 16. Market rent from the 31-Mar-2026 valuation report. 1.3 mn sq ft of future expiries already committed' } },
    { pair: [
      { type: 'hbar', title: 'Ten largest tenants: 31% of rent, none above 6%', unit: '% of gross contracted rent (Jun-26)', x: T.rows.map(r => r[0]), series: [{ name: 'Rent share', values: T.rows.map(r => r[3]), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation page 15' },
      { type: 'hbar', title: 'Tenants by industry: BFSI and technology services lead', unit: '% of gross contracted rent (Jun-26)', x: Object.keys(T.sectors), series: [{ name: 'Share', values: Object.values(T.sectors), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation page 15' },
    ] },
    { exhibit: { type: 'table', title: 'SEZ and non-SEZ space (Jun-26)', head: ['Space', 'Area (mn sq ft)', 'Committed occupancy', 'In-place rent (₹/sq ft/month)'], rows: [
      ['SEZ, processing area', n1(L.sez.processingMsf), `${L.sez.processingOcc}%`, n0(L.sez.processingRent)], ['SEZ, converted or applied (non-processing)', n1(L.sez.npaMsf), `${L.sez.npaOcc}%`, n0(L.sez.npaRent)],
      { hl: true, cells: ['**SEZ total**', `**${n1(L.sez.totalMsf)}**`, `**${L.sez.occ}%**`, `**${L.sez.rent}**`] }, ['Non-SEZ', n1(L.nonSez.msf), `${L.nonSez.occ}%`, n0(L.nonSez.rent)],
    ], source: 'Q1FY27 presentation page 14' } },
    { callout: `**So what:** the rent roll has room to rise. Leases expiring in FY28-30 pay ₹124-141 per sq ft and are 9-18% below the valuer's market rent, so renewals should add to DPU even without new tenants. Against that, 61% of the area is SEZ space, which lets at about 40% less than non-SEZ space and has been slower to fill.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive advantage', title: 'A narrow moat: large campuses and a cheap, patient sponsor, but rents follow the market',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Scale of campuses', 'Assets of 2.5-4 mn sq ft each; G2 is the only single-campus option of its size in a 30 mn sq ft micro-market (call of 11-Aug-2026)', 'Medium'],
      ['Location', 'Mumbai (Powai, BKC proposed), Bengaluru ORR and New Delhi earn ₹105-234; Noida, Gurugram and Kolkata ₹50-94', 'Mixed'],
      ['Tenant stickiness', 'WALE 6.7 years; Airtel renewed two years early; renewals average about 11 years', 'Medium'],
      ['Cost of capital', 'AAA; 7.3% average debt cost; LTV 25.9% (cap 49%)', 'Medium-high'],
      ['Sponsor pipeline', 'Brookfield holds about 19% and offers assets (Ecoworld bought; Waterstones and Bluegrass shown as pipeline)', 'Medium; also a conflict (see governance)'],
      ['Pricing power', 'Rents set by the market; SEZ space trades at a discount; Pavilion Mall 70% let', 'Low'],
    ], source: 'Q1FY27 presentation pages 9-16, 21; call of 11-Aug-2026; GAM Research' } },
    { callout: '**Honest verdict:** offices are not a monopoly business and BIRET has no pricing power: its in-place rent of ₹104 is set by the market and its SEZ and Noida space earns less than its peers\' Bengaluru parks. What it has is size, a strong balance sheet and a sponsor that can grow it. That is a narrow moat, enough to keep occupancy high, not enough to earn rent above the market.' },
  ],
};

module.exports = { industry, tailwind, portfolio, moat };
