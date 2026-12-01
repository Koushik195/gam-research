// Ola Electric report, part 2: what the company does, history and corporate actions, industry (e-2W boom,
// PM E-DRIVE, fuel shock, commodities), the tailwind test and competition.
const X = require('./OLAELEC.ctx');
const { C, D, A26, A25, n0, n1, pc, rup } = X;
const I = D.industry, CP = D.competition, CAP = C.capacity, IPO = C.fy26.ipo, Q = C.q1fy27, OM = CP.olaMonthly;

const business = {
  id: 'business', nav: 'What Ola Electric does', kicker: 'The business', title: 'Two businesses under one roof: electric two-wheelers (99% of revenue) and a cell plant looking for customers',
  blocks: [
    { p: `Ola Electric designs and makes electric scooters (the S1 range, from mass-market to premium) and, since May-2025, the Roadster electric motorcycles. It builds them at the **Futurefactory** in Krishnagiri, Tamil Nadu, which has capacity for ~1 mn vehicles a year (management) and in FY26 made ${n0(A26.units)}, about a sixth of that. It makes more of the vehicle itself than any rival: electronics, motors, frames, paint, battery packs and wiring harnesses (Q1FY27 call). Until Aug-2026 it sold only through its own stores (~4,000 at the 2024 peak, ~700 by early 2026); it is now signing dealers. Revenue is booked when a vehicle is delivered after registration. The installed base is over 1 mn customers.` },
    { p: `Next door is the **Gigafactory** of Ola Cell Technologies, which makes 4680 "Bharat" cylindrical NMC cells (in ~3 of 9-10 vehicle models by Aug-2026) and a 46100 LFP cell (BIS-certified, "vehicle-ready"). Capacity is 6 GWh after an expansion that paused production for 2-3 months in Q1FY27; yields were "high-70s to ~80%" before the pause, against the 90%+ that makes cells commercially viable. The cell business also sells home and commercial batteries (Shakti) and, from Aug-2026, grid-scale storage (Mahashakti), with a non-binding MoU with Axis Energy for up to 20 GWh by 2032. In FY26 it had ₹${C.fy26.segments.cellRevenue} cr of revenue (mostly sold to the vehicle business), a segment EBITDA loss of ₹${-C.fy26.segments.cellEbitda} cr and ₹${n0(C.fy26.segments.cellAssets)} cr of assets.` },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Vehicle capacity', `~${n0(CAP.vehiclesPerYear)} a year at the Futurefactory; FY26 output was ${n0(A26.units)} (~17% utilisation); no material vehicle capex needed (management)`],
      ['Cell capacity', `${CAP.cellGwhInstalled} GWh installed (Sep-2026), 20 GWh PLI-ACC allocation; 6 → 20 GWh (prismatic) only with separate equity in the cell subsidiary`],
      ['Products', 'S1 scooters (Gen-3 platform since Jan-2025; 2-5.2 kWh), Roadster X / X+ motorcycles (up to 9.1 kWh, 500+ km certified range), Shakti and Mahashakti batteries'],
      ['Distribution', 'Company stores cut from ~4,000 to ~700 (Feb-2026); dealer-led sales and service from Sep-2026 (1,000+ dealer enquiries)'],
      ['Q1FY27', `Orders ${n0(Q.orders)}, deliveries ${n0(Q.deliveries)}, registrations ${n0(Q.registrations)}, market share ${Q.marketSharePct}% (${Q.marketSharePctQoQ}% in Q4FY26)`],
      ['Service', `Service revenue ~₹130 cr in FY26; target ₹400-500 cr by FY28 at ~65% gross margin as Gen-1 and Gen-2 scooters leave warranty`],
    ], source: 'Q1FY27 and Q4FY26 shareholders\' letters and calls; Q3FY26 letter; AR FY26' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From market leader to fifth place in two years',
  blocks: [
    { p: `Bhavish Aggarwal, co-founder of the Ola ride-hailing company (ANI Technologies), set up Ola Electric in 2017, built the Futurefactory and became India's largest e-scooter seller by FY24 with aggressive pricing and online sales. The IPO in Aug-2024 raised ₹${n0(IPO.freshCr)} cr of new money at ₹${IPO.price}; the stock peaked at ~₹131 a week later. Then the model broke: service backlogs and parts shortages, 10,644 complaints at the consumer regulator, state raids on stores without trade certificates, and a sales claim for Feb-2025 that did not match registrations. Deliveries fell from ${n0(A25.units)} (FY25) to ${n0(A26.units)} (FY26). FY26 became a "reset": costs halved, stores cut, staff laid off, and in Jun-2026 a QIP at ₹35.86, less than half the IPO price.` },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What', 'Impact on the numbers'], wide: [1, 2], rows: C.timeline.map(t => [t.date, rup(t.event), ({ '9-Aug-2024': `Net worth ₹5,143 cr at Mar-25 (preference shares converted, IPO cash); ₹${n0(IPO.unusedMar26)} cr of net proceeds unspent at Mar-2026`, '31-Jan-2025': 'Gross margin 18% (FY25) → 31% (FY26); warranty cost ₹500+ cr → ₹59 cr', 'Feb-Jul 2025': 'Deliveries 3.59 lakh (FY25) → 1.74 lakh (FY26); share 29% → 12%', 'May-2025': 'Motorcycles 15% of Apr-2026 orders; ~50% share of e-motorcycles (company)', 'Jan-Feb 2026': 'Opex ₹844 cr (Q4FY25) → ₹428 cr (Q4FY26) a quarter', '4-Jun-2026': '+4.9% shares; +₹745 cr net cash', 'Aug-2026': 'Lower opex and capex per sale; dealer margins come out of revenue', 'Sep-2026': 'Further dilution likely (rights issue terms not set by 30-Sep)' })[t.date] || '–']), source: 'Company filings; AR FY26; Autocar Pro, Business Today, Entrackr, Inc42, Rushlane, Storyboard18' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'E-scooters went mainstream in 2026: 70% growth, more than 10% of all two-wheelers',
  blocks: [
    { p: `India registered ~${n1(I.e2wFY26.units / 1e6)} mn electric two-wheelers in FY26 (+${I.e2wFY26.growthPct}%, ${I.e2wFY26.penetrationPct}% penetration). In 2026 demand jumped: ${n0(I.e2wFY27ytd.units)} in Apr-Aug 2026 (+${I.e2wFY27ytd.growthPct}%), with penetration above 10% for the first time in June. Three things changed at once: the West Asia conflict raised petrol prices and made buyers worry about petrol availability; EV running costs became far cheaper than petrol; and governments pushed harder (Delhi's pathway to all-electric two-wheeler registrations, Maharashtra's EV policy, Haryana's road-tax waiver, PM E-DRIVE extended to Mar-2028). Odisha went from 10% to 20%+ penetration between Feb and Jun-2026 (Ola Q1FY27 letter).` },
    { bullets: [
      `**Policy.** ${rup(I.policy)}`,
      `**Fuel.** ${rup(I.fuel)}`,
      `**Costs.** ${rup(I.commodities)}`,
      `**Outlook.** ${rup(I.outlook)}`,
      '**Who wins.** The incumbents with petrol dealer networks (TVS, Bajaj, Hero) and Ather took almost all of the 2026 growth; Ola\'s registrations fell 26% in Apr-Aug 2026 while the market rose 70%.',
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the EV boom reach Ola? Barely: the market grew 70%, Ola\'s registrations fell 26%',
  blocks: [
    { exhibit: { type: 'table', title: 'Four tailwinds, tested', head: ['Tailwind', 'Evidence it is real', 'Does it reach Ola?', 'Catch'], wide: [1, 3], rows: [
      ['E-2W adoption (fuel shock, running costs)', `Industry +${I.e2wFY27ytd.growthPct}% Apr-Aug 2026`, `Weakly: Ola ${n0(CP.rows[3][3])} registrations in Apr-Aug (${pc(CP.rows[3][4])}); share ${CP.apr26AugOlaSharePct}% vs ${CP.apr25AugOlaSharePct}% a year earlier`, 'Buyers chose brands with dealer and service networks they trust'],
      ['Policy (PM E-DRIVE, state policies, PLI)', 'E-2W subsidy extended to Mar-2028; PLI-Auto pays 13-18% on certified models', 'Yes: PLI was ₹390 cr in FY25 and ₹96 cr in FY26 (falls with volume); ACC-PLI deadlines eased', 'PLI and subsidy are tied to volumes Ola is not selling; ACC-PLI penalties if milestones slip'],
      ['Cheaper batteries and in-house cells', 'LFP and own 4680 cells; Shakti, Mahashakti', 'Potentially: Ola is the only two-wheeler maker with its own cell plant', 'Yields below 90%; no material storage revenue yet; expansion needs outside equity'],
      ['Motorcycles going electric', 'E-motorcycle market 2.5x from late 2025 (company)', 'Yes: ~50% share of a small segment (company); Roadster 15% of Apr-2026 orders', 'Motorcycles are a small minority of Ola\'s volume; supply limited by cell shortages in Q1FY27'],
    ], source: 'Vahan via Autocar Pro (1-Sep-2026); company letters and calls; AR FY26; GAM Research' } },
    { callout: '**Verdict:** the sector tailwind is strong but Ola is mostly missing it. Its 97% quarter-on-quarter rebound in Q1FY27 came from a very low base, and its share slipped again in July and August. The tailwind helps Ola only if dealers and service fix the trust problem; cells and storage are a second, unproven route.' },
  ],
};

const competition = {
  id: 'competition', nav: 'Competition', kicker: 'Competition', title: 'Five big players: TVS, Bajaj, Ather and Hero are all growing faster than Ola',
  blocks: [
    { p: 'The e-scooter market has consolidated around the petrol incumbents and Ather. TVS (iQube, Orbiter) and Bajaj (Chetak) sell through thousands of existing dealers and can price off profitable petrol businesses; Hero MotoCorp\'s Vida nearly tripled in FY26; Ather, the premium independent, grew 82%. Ola, the FY24-FY25 leader, was fifth in Apr-Aug 2026 with ~8% of registrations, against 29% in FY25. Its advantages (lowest cost structure among independents, in-house motors and cells, a 30%+ gross margin) have not translated into sales.' },
    { exhibit: { type: 'table', title: 'E-2W registrations: FY26 and Apr-Aug FY27', head: ['Company', 'FY26 units', 'FY26 growth', 'FY26 share', 'Apr-Aug FY27', 'Growth', 'Aug-26 share'], rows: CP.rows.map(r => { const k = r[0].split(' ')[0]; return [r[0], n0(r[1]), pc(r[2]), `${CP.fy26SharePct[k]}%`, n0(r[3]), pc(r[4]), `${CP.aug26Share[k]}%`]; }), source: 'Vahan via Autocar Pro (1-Apr-2026, 1-Sep-2026). Ola\'s own FY26 delivery count was 173,794.' } },
    { exhibit: { type: 'table', title: 'Ola\'s monthly registrations in 2026', head: ['Month', ...OM.map(m => m[0])], rows: [['Registrations', ...OM.map(m => n0(m[1]))], ['Share of e-2W', ...OM.map(m => `${m[2]}%`)]], source: rup(CP.olaMonthlySrc) } },
    { callout: '**Our read:** Ola has a cost and technology base that could compete, but it lost the customer\'s trust, and its rivals are using the 2026 boom to lock in dealer and service reach. We assume Ola holds ~8% of a fast-growing market (its Apr-Aug 2026 level); regaining 15-20%, as management aimed in May-2026, is our bull case, not our base.' },
  ],
};

module.exports = { business, history, industry, tailwind, competition };
