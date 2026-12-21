// GMR Airports report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./GMRAIRPORT.ctx');
const { C, D, SA, Q1, n0, n1, yr } = X;
const B = C.business, F26 = C.fy26, Q = C.q1fy27;
const y26 = yr('FY26'), y25 = yr('FY25');
const mix = [['Delhi aero', y26.delAero], ['Delhi non-aero', y26.delNonAero], ['Delhi land (CPD)', y26.delCpd], ['Hyderabad', y26.hydRev], ['Mopa-Goa', y26.goaRev], ['Platform, new airports, others', y26.othRev]];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest private airport operator: Delhi and Hyderabad, three new airports, and the shops, cargo and land around them',
  blocks: [
    { p: `${B.what} An airport earns three kinds of income. **Aero** (landing, parking and passenger charges) is regulated: AERA sets it every five years so that the airport earns a fixed return on its regulatory asset base. **Non-aero** (duty free, retail, food, car parks, advertising, cargo) is commercial, though 30% of it is counted to lower aero charges at Delhi and Hyderabad. **Land** around the airport (Aerocity in Delhi, the SEZ in Hyderabad) is leased to developers and hotels. In FY26 GAL's airports handled ${n1(B.pax.fy26)} mn passengers; consolidated revenue was ₹${n0(F26.revenue)} cr.` },
    { exhibit: { type: 'table', title: 'The airports (at Jun-2026)', head: ['Airport', 'GAL stake', 'Since', 'FY26 passengers (mn)', 'Capacity, mn passengers (master plan)', 'Paid to the grantor', 'Land for development (acres)'], wide: [5], rows: B.airports, source: B.airportsSrc + '; revenue shares from the AR FY26 and the concession terms as presented by the company.' } },
    { pair: [
      { type: 'hbar', title: 'FY26 passengers: Delhi is two-thirds', unit: 'Passengers (mn, FY26)', x: ['Delhi', 'Hyderabad', 'Medan (JV)', 'Mopa-Goa'], series: [{ name: 'Passengers', values: [B.pax.del, B.pax.hyd, B.pax.medan, B.pax.goa], fmt: 'n1' }], labels: 'all', source: 'Company presentations (FY26)' },
      { type: 'hbar', title: 'FY26 revenue mix: Delhi is 51%, the platform businesses 30%', unit: 'Revenue (₹ crore, FY26)', x: mix.map(m => m[0]), series: [{ name: 'Revenue', values: mix.map(m => Math.round(m[1])), fmt: 'num' }], labels: 'all', source: 'Company segment disclosure; "platform" = consolidated less the three airports (duty free, cargo, services, Nagpur, Bhogapuram, holding company, eliminations)' },
    ] },
    { callout: `**So what:** the value is concentrated. Delhi alone produced ₹${n0(y26.delEbitda)} cr of the group's ₹${n0(y26.coEbitda)} cr of EBITDA in FY26 (Screener basis); Hyderabad ₹${n0(y26.hydEbitda)} cr. GAL owns 74% of both, and pays the Airports Authority 45.99% of Delhi's gross revenue: the revenue share is a cost, and AERA counts it when setting the tariff. Growth beyond these two comes from new airports that will earn little for years, and from the duty-free and cargo businesses GAL now runs itself.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From an infrastructure conglomerate to an airports company with a French co-promoter: four restructurings in five years',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.corporateActions, source: C.corporateSrc } },
    { p: `**Groupe ADP** (Aéroports de Paris) was the minority shareholder of the airports subsidiary, GMR Airports Ltd; the 2024 merger swapped that stake for ${n1(341.06)} cr listed shares (32.3%) and ${n1(C.shares.ocrps.issued)} cr OCRPS. The OCRPS convert into ${n1(C.shares.ocrps.issued * 40)} cr shares "subject to conditions specified in Investor Agreement" (AR FY26); ADP converted the first 25.5 lakh into 10.2 cr shares on 29-Sep-2026, the day before our as-of date. GAL raised its Delhi stake from 64% to 74% by buying Fraport's 10% for US$126 mn (7-Mar-2025, AR FY26). ADP also holds €${n1(330.8)} mn of FCCBs convertible at ₹43.67 a share from Mar-2028. ${C.shares.kia}` },
    { callout: `**Pattern:** each restructuring simplified the group and moved value between the GMR family, ADP and minority holders. The result is a cleaner company (airports only, one listed entity), but with a capital structure that still has ~${n0(X.DIL)} cr potential shares on top of ${n1(C.shares.asOf)} cr outstanding (about ${n0(X.DIL / C.shares.asOf * 100)}% more). FY15-FY21 numbers include businesses that left in 2022, so our charts and our valuation window start at FY22 / Feb-2022.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian air traffic stalled in FY26 and Q1FY27 after a decade of fast growth; tariffs, not traffic, drove the numbers',
  blocks: [
    { p: `${D.industry.structure} ${D.industry.traffic}` },
    { exhibit: { type: 'table', title: 'What drives airport earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for GAL'], wide: [1], rows: [
      ['Passenger traffic', `GAL's airports +1% in FY26 and Q1FY27; August 2026 ${C.traffic.aug26.replace('August 2026: ', '')}`, 'Delhi growing, Hyderabad falling'],
      ['Aero tariffs (AERA)', 'Delhi CP4 (to Mar-2029) applied from 16-Apr-2025; Hyderabad CP4 from 1-Sep-2026 at a flat yield (₹426 vs ₹445)', 'Delhi done; Hyderabad flat until new capex is commissioned'],
      ['Non-aero spend per passenger', `Delhi duty-free spend ₹1,116 in Q1FY27 (₹1,038 in Q4FY26); non-aero income per passenger ₹${Q.nonAeroIpp} at the group`, 'Positive: GAL now runs the shops itself'],
      ['Airline capacity and fares', 'IndiGo cancellations (Dec-2025), West Asia closures (from Mar-2026), aircraft delivery delays', 'Negative near term'],
      ['Jet fuel tax', 'Delhi cut VAT on aviation fuel from 25% to 7% from 16-May-2026 (Q1FY27 presentation)', 'Positive for Delhi\'s hub role'],
      ['New airports nearby', D.industry.competition, 'Watch: Noida for cargo'],
    ], source: 'Q1FY27 presentation (12-Aug-2026); company monthly traffic (as reported 15-Sep-2026); JM Financial (28-May-2026); ICICI Securities (27-Aug-2026)' } },
    { callout: '**So what:** India\'s airlines are capacity-constrained and exposed to fuel and geopolitics, so airport traffic can stall for a year or two even in a fast-growing market. Airport earnings ride through such periods better than airline earnings, because the regulated tariff is set to deliver a return on assets over five years: lower traffic now is partly recovered in the next control period. Non-aero and land income do not have that cushion.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does India\'s aviation growth reach GAL\'s shareholders? Through tariffs and shops, yes; through traffic, not in the last 18 months',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches GAL', 'Verdict'], wide: [1], rows: [
      ['Air traffic growth (long run)', `GAL passengers ${n1(y25.galPax)} mn (FY25) → ${n1(y26.galPax)} mn (FY26), ${n1(Q1.galPax)} mn in Q1FY27 (+1%)`, 'Stalled for now'],
      ['Regulated return on new terminals', `Delhi aero revenue ₹${n0(y25.delAero)} cr → ₹${n0(y26.delAero)} cr after CP4`, 'Reaches it, with a lag'],
      ['Consumer spend at airports', `Delhi non-aero ₹${n0(y25.delNonAero)} cr → ₹${n0(y26.delNonAero)} cr (+${Math.round((y26.delNonAero / y25.delNonAero - 1) * 100)}%); platform revenue ₹${n0(y25.othRev)} cr → ₹${n0(y26.othRev)} cr`, 'Reaches it: the strongest lever'],
      ['Hub traffic (Air India at Delhi)', 'Delhi 29% of India\'s international passengers in Q1FY27; "Easy Connect" transfers', 'Reaches Delhi'],
      ['Airport-city real estate', `Delhi land revenue ₹${n0(y26.delCpd)} cr in FY26; Aerocity One (~1 mn sq ft) handover expected Q3FY27`, 'Reaches it, slowly'],
      ['New airports (privatisation)', 'Nagpur (Jun-2026) and Bhogapuram (Aug-2026) added', 'Long-dated: little EBITDA before FY29'],
    ], source: 'Company presentations (Q4FY26 27-May-2026, Q1FY27 12-Aug-2026); GAM' } },
    { callout: '**Verdict:** the tailwind reaches GAL mainly through regulated tariffs (which follow investment) and non-aero spend (which follows passengers and how well the shops are run). We forecast group revenue growth of ~10-12% a year in FY27-29E with traffic of 4-7%; EBITDA a little below the street\'s FY27E on Hyderabad, similar after.' },
  ],
};

module.exports = { business, history, industry, tailwind };
