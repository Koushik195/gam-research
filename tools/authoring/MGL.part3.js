// Mahanagar Gas report, part 3: CNG, piped gas (homes and I&C), gas sourcing and unit margins, new businesses, moat.
const X = require('./MGL.ctx');
const { C, D, SG, AS, n0, n1, perScm, perScmQ, eps26adj } = X;
const Q = C.q1fy27, SRC = C.sourcing, Gd = C.guidance, PC = SG.perScmCompany.rows;
const qv = SG.quarterly;

const cng = {
  id: 'cng', nav: 'CNG', kicker: 'Segment: CNG', title: 'CNG: three-quarters of volume, growing 7-10% a year; the EV threat is slow in Mumbai',
  blocks: [
    { p: `CNG sales were ${C.volumes.fy26.cng} mmscmd in FY26 (+${n1(C.volumes.fy26.cngGrowth)}%) and ${Q.cng} mmscmd in Q1FY27 (+9.7% y/y), from ${C.business.network.cngStations} stations. Growth comes from the cumulative fleet (1.31 mn vehicles, +1.19 lakh in FY26) rather than any one quarter's sales: cars and taxis, commercial vehicles and buses. Thane (GA2, >2.1 mmscmd in total sales) and Raigad (0.40 mmscmd, +21% y/y) grow faster than Mumbai (~1.95 mmscmd, +3%); the ex-Unison GAs grew 30-35%.` },
    { exhibit: { type: 'table', title: 'CNG economics and the EV question', head: ['Item', 'Evidence', 'So what'], wide: [1, 2], rows: [
      ['Price gap to petrol / diesel', 'Jul-2026: CNG 46.9% cheaper than petrol and 12.1% cheaper than diesel (company); management keeps ~40-45% and ~12%', 'Room against petrol; little against diesel, so commercial-vehicle conversions are price-sensitive'],
      ['Price hikes', '+₹5/kg from Feb to Jul-2026; +₹1 on 22-Apr-2026; "not fully passed on"', 'A direct lever on ~74% of volume, used slowly to keep drivers converting'],
      ['Buses', '~6,000 CNG buses; BEST ~90,000 kg/day and MSRTC 34-35,000 kg/day; buses 4-5% of CNG', 'State buses may go electric (funding available); private operators less so'],
      ['EVs in taxis and three-wheelers', 'No Delhi-style registration ban in Mumbai by 30-Sep-2026; management watches taxis, cars and 3Ws', 'A long-run threat; we see no volume hit in FY27-29E beyond slower growth'],
      ['Fleet programme', 'MoUs with fleet operators; MGL TEZ app at 10 BEST depots', 'Replaces lost BEST volume with private fleets'],
    ], source: 'Q1FY27 presentation (fuel economics, Jul-2026) and call (31-Jul-2026); Q4FY26 call; AR FY25-26' } },
    { pair: [
      { type: 'column', title: 'CNG volume: 2.11 mmscmd (FY22) to 3.27 (FY26)', unit: 'CNG sales (mmscmd)', x: SG.annual.map(a => a.fy), series: [{ name: 'CNG', values: SG.annual.map(a => a.cng), fmt: 'n2' }], labels: 'all', source: 'AR FY23, FY25, FY26; FY24 excludes UEPL\'s 0.13 mmscmd (not split)' },
      { type: 'column', title: 'Quarterly CNG: +9.7% y/y in Q1FY27', unit: 'CNG sales (mmscmd)', x: qv.filter(q => q.cng).map(q => q.q), series: [{ name: 'CNG', values: qv.filter(q => q.cng).map(q => q.cng), fmt: 'n2' }], labels: 'all', source: 'Company presentations' },
    ] },
  ],
};

const png = {
  id: 'png', nav: 'Piped gas', kicker: 'Segment: PNG', title: 'Piped gas: homes are the policy-backed growth; industry and shops are the Brent-linked swing',
  blocks: [
    { p: `**Homes.** Domestic PNG was ${C.volumes.fy26.dpng} mmscmd in FY26 (+5.4%) and ${Q.dpng} in Q1FY27 (+9.1%). MGL has connected ~3.24 mn homes, of which ~2.2 mn use gas; it estimates the potential at 3.8-4.0 mn. PNG Drive 2.0 and the threat of LPG refills being stopped for connected buildings pushed a record 97,461 conversions in Q1FY27 (management: 8-10 lakh possible in FY27 if plumbers, meters and pipe are available). New homes use little gas (~0.3 scm/day), so even 5 lakh connections add only ~0.06-0.07 mmscmd on average in the year (management). Homes get 100% APM gas, the cheapest source, but the price is capped by the LPG cylinder it replaces.` },
    { p: `**Industrial and commercial (I&C).** ${C.volumes.fy26.ic} mmscmd in FY26 (+15.9%, the fastest-growing line), but ${Q.ic} in Q1FY27 (−7.2%) because the Government cut I&C supply to ~80% during the crisis. I&C is priced off the fuel it replaces (bulk LPG for shops and hotels; fuel oil and LDO for factories), so realisations rose ₹27-32/scm q/q in Q1FY27 (+70-80% y/y) with Brent at $95-100, while new Raigad customers get a 10% discount for three years. Management says demand far exceeds what it can supply; it is the segment with the most upside once LNG flows normally, and the most margin risk if Brent falls while LNG stays dear.` },
    { exhibit: { type: 'table', title: 'Volume by segment (mmscmd)', head: ['Segment', 'FY22', 'FY23', 'FY24*', 'FY25', 'FY26', 'Q1FY27', 'y/y'], rows: [
      ['CNG', ...SG.annual.map(a => a.cng), Q.cng, '+9.7%'],
      ['Domestic PNG', ...SG.annual.map(a => a.dpng), Q.dpng, '+9.1%'],
      ['Industrial & commercial', ...SG.annual.map(a => a.ic), Q.ic, '−7.2%'],
      { hl: true, cells: ['**Total**', ...SG.annual.map(a => `**${a.mmscmd}**`), `**${Q.mmscmd}**`, '**+7.0%**'] },
    ], source: 'AR FY23, FY25, FY26; Q4FY26 and Q1FY27 presentations. *FY24 total includes UEPL 0.13 mmscmd not split by segment; FY22-23 exclude UEPL.' } },
    { callout: '**So what:** homes are the cheapest gas and the clearest policy tailwind, but each new home adds little volume. I&C is where the margin swings: a natural hedge when Brent is high (Q1FY27), a drag when Brent is low and LNG dear (Q4FY26). Our FY28E volume growth of 9% assumes I&C supply is restored.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Gas sourcing & margins', kicker: 'Unit economics', title: `EBITDA per scm: ₹13.5 in FY24, ₹${n1(perScm[4].v)} in FY26, ₹${n1(perScmQ[perScmQ.length - 1].v)} in Q1FY27; we assume ₹${AS.build.ebitdaPerScm.join(' / ₹')}`,
  blocks: [
    { p: `${SRC.q1fy27} ${SRC.apm}` },
    { p: SRC.q2outlook },
    { pair: [
      { type: 'column', title: 'EBITDA per scm by year: FY24 was the peak', unit: 'EBITDA ÷ volume (₹ per scm)', x: [...perScm.map(x => x.fy), ...X.F.years], series: [{ name: '₹/scm', values: [...perScm.map(x => Math.round(x.v * 10) / 10), ...AS.build.ebitdaPerScm], fmt: 'n1' }], labels: 'all', source: 'Screener.in (consolidated EBITDA); company volumes; GAM estimates FY27-29E' },
      { type: 'column', title: 'By quarter: ₹6.1 in Q4FY26, ₹7.9 in Q1FY27', unit: '₹ per scm', x: perScmQ.map(x => x.q), series: [{ name: '₹/scm', values: perScmQ.map(x => Math.round(x.v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; company presentations. Q1FY26 includes the one-off OMC trade-margin reversal (~₹9.6 without it); Q1FY25 volume derived.' },
    ] },
    { exhibit: { type: 'table', title: 'Unit economics as the company reports them (₹ per scm, standalone)', head: ['Period', 'Net realisation', 'Gas cost', 'Gross margin', 'Operating cost', 'EBITDA'], rows: PC.map(r => [r.p, n1(r.realisation), n1(r.gasCost), n1(r.gross), n1(r.gross - r.ebitda), n1(r.ebitda)]), source: SG.perScmCompany.src } },
    { callout: `**Our assumption:** FY27E ₹${AS.build.ebitdaPerScm[0]} per scm (Q1 ₹7.9; Q2 worse after the pool was withdrawn and Henry Hub cargoes stayed under force majeure; H2 ~₹8), FY28E ₹${AS.build.ebitdaPerScm[1]} and FY29E ₹${AS.build.ebitdaPerScm[2]}, inside management's ₹8-9 "endeavour" but below the ₹9.7 Motilal Oswal uses for FY28E. FY26 was ₹${n1(perScm[4].v)} (₹${n1(eps26adj)} without the one-off). Each ₹1 per scm is ~₹${n0(X.bld[1].vol / 10)} cr of FY28E EBITDA. ${Gd.ebitdaPerScm}` },
  ],
};

const newbiz = {
  id: 'newbiz', nav: 'New businesses', kicker: 'Diversification', title: 'New businesses: small bets, mostly loss-making or on hold; not in our valuation separately',
  blocks: [
    { exhibit: { type: 'table', title: 'Beyond city gas', head: ['Venture', 'What it does', 'Status (Jul-2026)', 'Our view'], wide: [1, 2], rows: [
      ['Mahanagar LNG (subsidiary)', 'LNG for long-haul trucks', '2 stations (Savroli, Seoni), ~5 t/day, around breakeven; 761.7 t in FY26; 3-4 more planned in FY27', 'Option on LNG trucking; tiny today'],
      ['3EV Industries (associate)', 'L5 electric cargo three-wheelers and logistics', 'Not yet breaking even; "some amount of setback"', 'A hedge against EVs, not a profit source'],
      ['International Battery Company India (JV)', 'Li-ion cells, Bengaluru', 'On hold; being restructured (cell prices fell from $100+ to $70-75/kWh; partner capital constraint)', 'Likely write-down risk; small'],
      ['Compressed biogas', '350 TPD municipal-waste plant with MCGM (Mankhurd); 150 TPD at Davanagere', 'Agreement signed, land allotted (Mumbai)', 'Capex with long payback; inside our capex'],
      ['Green hydrogen pilot', 'Blending trial at MIDC Rasayani', 'Pilot', 'Immaterial'],
    ], source: 'Q1FY27 call (31-Jul-2026); AR FY26' } },
    { callout: '**So what:** management says these are "smaller investments" to learn markets that may matter in 12-15 years, and will not take much time or money for 3-5 years. The share of associates\' loss was only ₹5 cr in FY26. We value them inside the consolidated P/E; the risk is that a PSU-led company keeps adding such bets while its core margin is under pressure.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a licence moat in a dense city; no control over the cost of gas',
  blocks: [
    { verdicts: [
      ['Licences (network exclusivity)', 'Strong', D.moat.licences, 'Nobody else can lay a city network in its GAs.'],
      ['Density and scale', 'Strong', '8,477 km of pipe and 519 stations in one of India\'s densest metros; Mumbai CNG and home gas since the 1990s', 'Low cost to add a customer; high returns on the old network.'],
      ['Pricing power', 'Weak', 'CNG must stay ~40-45% below petrol and ~12% below diesel; home gas priced against LPG; I&C against fuel oil and LPG', 'Margins are set by alternatives, not by MGL.'],
      ['Cost of gas', 'Weak', D.moat.cost + '; but no upstream gas and a shrinking APM share', 'A buyer, not a producer.'],
      ['Substitutes and competition', 'Weakening slowly', D.moat.threats, 'EVs are the structural threat to CNG; slower in Mumbai than Delhi.'],
    ], head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; GAM Research' },
    { callout: `**Honest verdict:** ${D.moat.verdict}` },
  ],
};

module.exports = { cng, png, margins, newbiz, moat };
