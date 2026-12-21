// GMR Airports report, part 3: Delhi, Hyderabad (CP4 tariff), Goa / new airports / platform (with the segment build), moat.
const X = require('./GMRAIRPORT.ctx');
const { C, F, AS, SA, QS, Q1, n0, n1, yr, MULT, shares, SEGK, ebSep } = X;
const Q = C.q1fy27, y25 = yr('FY25'), y26 = yr('FY26'), q26 = QS.find(q => q.q === 'Q1FY26');
const segName = Object.fromEntries(AS.segments.map(s => [s.key, s.name]));
const sg = Object.fromEntries(AS.segments.map(s => [s.key, s]));
const hk = { del: ['delRev', 'delEbitda'], hyd: ['hydRev', 'hydEbitda'], goa: ['goaRev', 'goaEbitda'], oth: ['othRev', 'othEbitda'] };
const mg = (e, r) => n1(e / r * 100) + '%';
const gr = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 100))}%`;
const perK = v => n1(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const segTable = {
  exhibit: { type: 'table', title: 'Segment build (₹ crore; checked against the model)', head: ['Segment', '', 'FY25', 'FY26', 'Q1FY27', ...F.years], rows: SEGK.flatMap(k => [
    [`**${segName[k]}**`, 'Revenue', n0(y25[hk[k][0]]), n0(y26[hk[k][0]]), n0(Q1[hk[k][0]]), ...F.seg[k].revenue.map(n0)],
    ['', 'EBITDA', n0(y25[hk[k][1]]), n0(y26[hk[k][1]]), n0(Q1[hk[k][1]]), ...F.seg[k].adjEbitda.map(n0)],
    ['', 'Margin', mg(y25[hk[k][1]], y25[hk[k][0]]), mg(y26[hk[k][1]], y26[hk[k][0]]), mg(Q1[hk[k][1]], Q1[hk[k][0]]), ...F.seg[k].adjEbitda.map((e, i) => mg(e, F.seg[k].revenue[i]))],
  ]).concat([{ hl: true, cells: ['**Group**', '**EBITDA**', `**${n0(y25.coEbitda)}**`, `**${n0(y26.coEbitda)}**`, `**${n0(Q1.coEbitda)}**`, ...F.ebitda.map(v => `**${n0(v)}**`)] }]),
  source: 'Company segment disclosure (airport EBITDA after revenue share, less the airport\'s other income, so the segments sum to Screener\'s operating profit); "platform" is the balancing item. GAM estimates FY27-29E; our reasons for each driver are in the Excel Assumptions sheet.' },
};

const delhi = {
  id: 'delhi', nav: 'Delhi airport', kicker: 'The core asset', title: `Delhi: ${n1(y26.delPax)} mn passengers, a new tariff that more than doubled aero revenue, and India's busiest duty free`,
  blocks: [
    { p: `Delhi International Airport (DIAL; GAL 74%, the Airports Authority 26%) earned ₹${n0(y26.delRev)} cr of revenue in FY26 (+${Math.round((y26.delRev / y25.delRev - 1) * 100)}%) and ₹${n0(y26.delEbitda)} cr of EBITDA after the 45.99% revenue share (${mg(y26.delEbitda, y26.delRev)}). The jump came from aero: AERA's fourth control period (CP4, Apr-2024 to Mar-2029) was applied from 16-Apr-2025, taking aero revenue from ₹${n0(y25.delAero)} cr to ₹${n0(y26.delAero)} cr. ${C.delTariff.split('. ').slice(-1)[0]} Non-aero revenue grew ${gr(y26.delNonAero, y25.delNonAero)} to ₹${n0(y26.delNonAero)} cr and land (CPD) earned ₹${n0(y26.delCpd)} cr. Passengers were flat in FY26 (${n1(y26.delPax)} mn: runway works, airspace closures) and +${Q.delPaxGrowth}% in Q1FY27 (${n1(Q1.delPax)} mn); ${Q.delShare}.` },
    { pair: [
      { type: 'stacked', title: 'Delhi revenue by quarter: aero stepped up from Q1FY26', unit: '₹ crore a quarter', x: QS.map(q => q.q), series: [{ name: 'Aero', values: QS.map(q => q.delAero), fmt: 'num' }, { name: 'Non-aero', values: QS.map(q => q.delNonAero), fmt: 'num' }, { name: 'Land (CPD)', values: QS.map(q => q.delCpd), fmt: 'num' }], labels: 'none', source: 'Company presentations; Q2FY26 derived from the half-year.' },
      { type: 'line', title: 'Delhi EBITDA margin: 27% (FY25) to 37% (FY26) after the revenue share', unit: 'EBITDA ÷ revenue (%)', x: QS.map(q => q.q), series: [{ name: 'Delhi margin', values: QS.map(q => Math.round(q.delEbitda / q.delRev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 50, source: 'Company presentations (EBITDA less Delhi\'s other income)' },
    ] },
    { callout: `**Our view:** we forecast Delhi revenue +${sg.del.growth.join('% / +')}% in FY27-29E (traffic 4-7%, aero on the CP4 path, non-aero per passenger rising) at a ${sg.del.marginPct.join(' / ')}% margin: EBITDA ₹${F.seg.del.adjEbitda.map(n0).join(' / ')} cr. Upside: Air India's hub, duty-free spend, Aerocity One leasing. Downside: Noida airport (cargo first) and the outcome of DIAL's appeal against the CP4 order at TDSAT. At ${MULT.base}x, each ₹100 cr of Sep-28E EBITDA is worth ~₹${perK(100)} a share.` },
  ],
};

const hyderabad = {
  id: 'hyderabad', nav: 'Hyderabad airport', kicker: 'The second asset', title: 'Hyderabad: the most profitable airport, now with falling traffic and a flat tariff for its fourth control period',
  blocks: [
    { p: `Hyderabad (GHIAL; GAL 74%, AAI 13%, Telangana 13%) pays only 4% of revenue to the grantor and earned a ${mg(y26.hydEbitda, y26.hydRev)} EBITDA margin in FY26 (₹${n0(y26.hydEbitda)} cr on ₹${n0(y26.hydRev)} cr) on ${n1(y26.hydPax)} mn passengers. Then traffic turned: −${Math.abs(C.q1fy27.hydPaxGrowth)}% in Q1FY27 (${n1(Q1.hydPax)} mn), −9.6% in July and −11.5% in August 2026 (West Asia routes, airline capacity moved elsewhere). ${C.hydTariff.what} The order also counts an under-recovery of ₹710 cr from the previous period, and ${C.business.tills}` },
    { exhibit: { type: 'table', title: 'Hyderabad CP4 (FY27-FY31): what AERA allows (₹ crore)', head: ['', 'FY27', 'FY28', 'FY29', 'FY30', 'FY31'], rows: [
      ['Average regulatory asset base', '6,510', '6,560', '6,300', '7,060', '7,770'],
      ['Return on the asset base (WACC 12.56%)', '820', '820', '790', '890', '980'],
      ['Depreciation', '460', '490', '500', '580', '660'],
      ['Operating costs incl. concession fee', '840', '900', '960', '1,160', '1,340'],
      ['Aeronautical tax', '0', '0', '310', '200', '60'],
      ['Less: 30% of non-aero revenue', '−270', '−310', '−360', '−400', '−460'],
      { hl: true, cells: ['**Aggregate revenue requirement**', '**1,850**', '**1,900**', '**2,210**', '**2,430**', '**2,580**'] },
    ], source: 'AERA CP4 order for Hyderabad as tabled by ICICI Securities (27-Aug-2026), ₹ bn converted to ₹ crore. A ₹710 cr under-recovery from CP3 is added in FY27; yield ₹426 a passenger on 218 mn passengers over five years.' } },
    { pair: [
      { type: 'column', title: 'Hyderabad revenue by quarter: flat at ₹560-630 cr', unit: '₹ crore a quarter', x: QS.map(q => q.q), series: [{ name: 'Revenue', values: QS.map(q => q.hydRev), fmt: 'num' }, { name: 'EBITDA', values: QS.map(q => q.hydEbitda), fmt: 'num' }], labels: 'none', source: 'Company presentations' },
      { type: 'column', title: 'Hyderabad passengers fell 12% in Q1FY27', unit: 'Passengers (mn a quarter)', x: QS.filter(q => q.hydPax).map(q => q.q), series: [{ name: 'Passengers', values: QS.filter(q => q.hydPax).map(q => q.hydPax), fmt: 'n1' }], labels: 'all', source: 'Company presentations (quarters where published)' },
    ] },
    { callout: `**Our view:** FY27 is a reset year: revenue ${sg.hyd.growth[0]}% (traffic down, the flat yield from September), then +${sg.hyd.growth[1]}% and +${sg.hyd.growth[2]}% as traffic recovers and the CP4 revenue requirement rises (it climbs 40% from FY27 to FY31 in the order); margin ${sg.hyd.marginPct.join(' / ')}%. Extra yield of ~₹65 a passenger comes only once ₹10,000 cr of new assets is commissioned: we do not count it. ICICI Securities calls the order "disappointing"; Jefferies says the mechanism is intact and only the timing changes.` },
  ],
};

const others = {
  id: 'others', nav: 'Goa, new airports, platform', kicker: 'Beyond Delhi and Hyderabad', title: 'Goa, Nagpur, Bhogapuram and the platform businesses: 30% of revenue, growing fastest, earning least',
  blocks: [
    { p: `**Mopa-Goa** (100%, opened 2022) handled ${n1(y26.goaPax)} mn passengers in FY26; revenue fell to ₹${n0(y26.goaRev)} cr (an airline incentive programme cut aero yield) and rose ${gr(Q1.goaRev, q26.goaRev)} in Q1FY27 to ₹${n0(Q1.goaRev)} cr as tariffs normalised. It pays the state 36.99% of revenue. **Nagpur** (100%) was taken over on 25-Jun-2026 and **Bhogapuram** (Visakhapatnam, 100%) was inaugurated on 1-Aug-2026, with commercial operations "to commence shortly" and aero charges under an ad-hoc tariff until AERA's first order. Overseas, GAL holds 49% of the Medan JV (${n1(C.business.pax.medan)} mn passengers in 2025) and 21.6% of Crete (under construction).` },
    { p: `**The platform** is what GAL sells inside its airports: duty free at Delhi (from 28-Jul-2025) and Hyderabad (from 10-Sep-2025), Delhi's cargo terminal (from May-2025), car parks, the Hyderabad MRO and hotel, and services to the airports. With Nagpur, Bhogapuram, the holding company and eliminations it is our fourth segment: revenue ₹${n0(y25.othRev)} cr (FY25) → ₹${n0(y26.othRev)} cr (FY26) → ₹${n0(Q1.othRev)} cr in Q1FY27 (${gr(Q1.othRev, q26.othRev)}), at ~30-36% margins. Delhi duty free sold ₹580 cr in Q1FY27 at a spend per passenger of ₹1,116.` },
    segTable,
    { callout: `**Our view:** the platform turns non-aero spend that the airports used to share with concessionaires into GAL's own revenue, at lower margins because it includes the cost of goods. We forecast it +${sg.oth.growth.join('% / +')}% at ${sg.oth.marginPct.join(' / ')}% margins. Bhogapuram and Nagpur add passengers (management: ~5 mn from the two together) but little EBITDA before FY29; the platform segment carries their start-up losses.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'The moat: a local monopoly with a regulated return; the upside lives outside the regulated till',
  blocks: [
    { verdicts: [
      ['Local monopoly', 'Wide', "Delhi and Hyderabad are their cities' main airports (Noida will be Delhi's second); concessions run for decades.", 'Traffic cannot go elsewhere easily.'],
      ['Regulated return', 'Capped', 'AERA sets aero tariffs to earn a fair return on the asset base (Hyderabad CP4: 12.56% WACC).', 'Limits upside and downside on aero.'],
      ['Non-aero and duty free', 'Strong', `Delhi non-aero ₹${n0(y26.delNonAero)} cr in FY26; GAL now runs duty free itself.`, 'The growth lever the regulator shares only 30% of.'],
      ['Land', 'Strong, slow', '~3,010 acres around the airports for commercial use.', 'Long-dated value; the street adds it separately.'],
      ['Scale and know-how', 'Moderate', 'Partner ADP; airports in India, Indonesia and Greece; bids for new concessions.', 'Helps win and run new airports.'],
    ], head: ['Source', 'Strength', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'Company presentations; AR FY26; ICICI Securities (27-Aug-2026)' },
    { callout: `**So what:** ${X.D.moat} Valuing all segments at one ${MULT.base}x on Sep-28E EBITDA of ₹${n0(ebSep)} cr gives land no separate value; JM Financial adds ~₹11 a share for it (28-May-2026).` },
  ],
};

module.exports = { delhi, hyderabad, others, moat };
