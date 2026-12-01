// SAIL report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./SAIL.ctx');
const { C, D, SA, Q1, n0, n1, bld } = X;
const EV = D.events, CALL = C.q1fy27.call;
const yrs = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest state-owned steelmaker: ~21 MTPA from five integrated plants, fed by its own iron ore',
  blocks: [
    { p: `Steel Authority of India (SAIL) is a Maharatna public-sector company, 65% owned by the Government of India through the Ministry of Steel. It makes flat steel (hot-rolled coil and sheet, plates, cold-rolled, galvanised), long steel (TMT bars, wire rod, structurals, rails) and semi-finished steel at five integrated blast-furnace plants: **Bhilai** (Chhattisgarh; rails and longs), **Bokaro** (Jharkhand; flats), **Rourkela** (Odisha; flats and plates), **Durgapur** (West Bengal; longs and wheels) and **IISCO Burnpur** (West Bengal; longs and structurals), plus three small special-steel plants (Alloy Steels, Salem stainless and Visvesvaraya), which lose money. Crude capacity is ~21 MTPA; it made a record 19.43 MT in FY26 and sold 19.93 MT, of which ~1.1 MT was NMDC Steel's product sold through SAIL's network (that arrangement ended in Q4FY26; RINL's semis replaced part of it from Feb-2026). Revenue was ₹1,10,810 cr.` },
    { exhibit: { type: 'table', title: 'Where the steel is made', head: ['Plant', 'What it makes', 'Next step'], wide: [1, 2], rows: [
      ['Bhilai Steel Plant (BSP), Chhattisgarh', 'Rails (sole supplier to Indian Railways), plates, structurals, TMT, wire rod', '+3.5 MTPA expansion (~₹30,000 cr), under consideration'],
      ['Bokaro Steel Limited (BSL), Jharkhand', 'Hot-rolled and cold-rolled coil, galvanised sheet', '+3 MTPA (~₹18,000 cr), Stage-I approved, tendering'],
      ['Rourkela Steel Plant (RSP), Odisha', 'Plates, HR coil, pipes, special plates', 'Brownfield expansion in planning'],
      ['Durgapur Steel Plant (DSP), West Bengal', 'Wheels and axles, structurals, semis (>1 MTPA of semis)', 'TMT bar mill 0.8-0.9 MTPA Sep-Dec 2027; capacity augmentation (6 packages awarded)'],
      ['IISCO Steel Plant (ISP), Burnpur, West Bengal', 'TMT, wire rod, structurals', '+4.5 MTPA (~₹35,000-36,000 cr), all 14 technology packages awarded; first units FY29-FY31'],
      ['Special steel: ASP, SSP (Salem), VISP', 'Alloy and stainless steel', 'Loss-making; disinvestment attempts failed (see history)'],
    ], source: 'AR FY26 board\'s report; Q4FY26 call (16-May-2026); Q1FY27 call (28-Jul-2026)' } },
    { pair: [
      { type: 'column', title: 'Steel sales: 14.2 → 19.9 MT in six years', unit: 'Sales (MT)', x: [...yrs, 'FY27E'], series: [{ name: 'Sales volume', values: [...yrs.map(f => SA.find(a => a.fy === f).salesMt), bld[0].vol], fmt: 'n1' }], labels: 'all', source: 'Company presentations; AR FY26; GAM estimate FY27E (guidance 22-22.5 MT)' },
      { type: 'column', title: 'Q1FY27 production mix: about half flats', unit: '% of saleable steel production, Q1FY27', x: ['Flats', 'Longs', 'Semis'], series: [{ name: 'Share', values: [52.7, 34.8, 12.5], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p.14; call (28-Jul-2026)' },
    ] },
    { p: `**Raw materials decide the margin.** SAIL's captive mines in Odisha, Jharkhand and Chhattisgarh supplied 100% of its iron ore in FY26 (38 MT mined; a target of 56 MT for FY27 and ~100 MTPA by 2031, partly for sale). Coking coal is the opposite: ~85% imported (62% hard, 23% soft), ~15% Indian, of which only ~5% from its own Sitanala and Tasra mines; Tasra starts in Dec-2026 at ~₹6,000/t against ₹21,200/t imported (Q1FY27 call). Employees cost ₹11,392 cr in FY26, ~₹5,700 per tonne sold, far more than private peers; headcount falls ~3,400 a year (49,752 at 1-Apr-2026).` },
    { callout: '**So what:** SAIL is a large, ore-secure, high-fixed-cost steelmaker. Its volume grows slowly until the expansions arrive (FY30-31), its coal is bought at world prices and its wage bill is set by government pay rounds. Profit therefore swings with the steel price far more than with anything management controls.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Fifty years as a state company: losses in FY16-18, deleveraging in FY21-22, now a second expansion',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1973', 'SAIL incorporated as the holding company for the state steel plants (CIN L27109DL1973GOI006454)', 'Government-owned; 65% today'],
      ['FY16-FY18', 'Steel downturn and Chinese imports after a decade of modernisation and expansion', 'Net losses of ₹4,176 cr, ₹2,756 cr and ₹281 cr (Screener); borrowings rose to ₹54,127 cr by Mar-20'],
      ['Oct-2016 → Jan-2026', 'Cabinet approved strategic disinvestment of three special-steel units (VISP, Salem, ASP); bids failed; EOIs for VISP and Salem annulled; in Jan-2026 the board asked to withdraw VISP and ASP from disinvestment', 'Loss-making units stay; no sale proceeds'],
      ['FY21-FY22', 'Boom: EBITDA ₹12,776 cr then ₹21,363 cr; inventory released', 'Borrowings cut from ₹54,127 cr to ₹17,284 cr'],
      ['Jan-Jun 2024', 'Ministry of Steel suspended two directors and some officials after a vigilance enquiry into pricing decisions; revoked in Jun-2024', 'No financial impact disclosed (AR note 49.14)'],
      ['FY25', 'Indian Railways rail-price revision for two earlier years booked', '₹1,800 cr of arrears in FY25 EBITDA (none in FY26)'],
      ['Apr-2025', 'Safeguard duty on flat-steel imports (12%, stepping down to 11% by Apr-2028)', 'Supports flat prices; India a net exporter in FY26'],
      ['FY26', 'Record crude (19.43 MT) and sales (19.93 MT); ~0.9 MT of inventory sold; marketing of NMDC Steel ended, RINL from Feb-2026', 'Company debt down ₹8,150 cr to ₹21,663 cr; audit report free of qualifications'],
      ['May-2026', 'FY27 capex guided at ₹15,000 cr; IISCO, Bokaro and Bhilai expansions to ~35 MTPA by FY31', 'Capex 1.6x FY26; debt to rise'],
      ['10-Aug-2026', 'Report that SAIL sought DIPAM approval for a 5% FPO in FY27; SAIL said it is exploring an FPO or QIP', 'Up to ~20.7 cr new shares if done; not launched by 30-Sep'],
      ['2-Sep-2026', 'India Ratings upgraded SAIL to IND AA+/Stable', 'Expects leverage of 3.5-4x in the FY28-30 capex peak'],
    ], source: 'AR FY26 (board\'s report, notes 49.13-49.14); Screener.in; Q4FY26 and Q1FY27 calls; Kotak Neo (10-Aug-2026); Business Today (4-Sep-2026)' } },
    { callout: '**Pattern:** SAIL\'s balance sheet is repaired in booms and stretched by expansion and downturns. The FY21-22 boom paid down two-thirds of its debt; the 35 MTPA plan will add most of it back by FY30 on most estimates (Emkay: net debt ₹43,971 cr by FY29E, excluding leases).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian steel: demand +7-9% a year, flats protected by a safeguard duty to Apr-2028, longs set by secondary mills',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.trade}` },
    { exhibit: { type: 'table', title: 'What drives Indian steel prices and spreads (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for SAIL'], wide: [1], rows: [
      ['Demand', 'FY26 ~164 MT (100 MT in FY20); ~+8% in Q1FY27; 7-9% expected for FY27', 'Supportive; SAIL\'s own volume is capacity-bound until FY30'],
      ['Safeguard duty on flat imports', EV.safeguard, 'Supportive for ~half of SAIL\'s volume; ends Apr-2028'],
      ['Long products', 'Set at the margin by secondary (induction-furnace) mills; rebar fell ~20% in Jun-Jul 2026; primary-secondary TMT gap ~₹5,000/t', 'SAIL is ~35% longs plus 12% semis: more exposed than JSW or Tata'],
      ['Steel prices', D.industry.prices, 'Flats strong into Sep-2026; longs volatile'],
      ['Coking coal', D.industry.costs, 'Negative in Q1, easing in Q2FY27'],
      ['Capacity', D.industry.capacity, 'Risk of oversupply in flats from FY28'],
    ], source: 'SAIL Q1FY27 presentation and call (28-Jul-2026); Emkay (25-Jul-2026); Business Today (31-Dec-2025); prices as cited in our JSW Steel report (Nomura 18-Aug, IDBI Capital 7-Sep-2026)' } },
    { p: D.competition },
    { callout: '**So what:** the backdrop on 30-Sep-2026 was good for flats (safeguard duty, HRC at a multi-year high) and soft for longs. SAIL gets the flat benefit on about half its volume. The duty steps down in Apr-2027 and Apr-2028 while new capacity arrives; we assume spreads ease from FY28.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s steel tailwinds reach SAIL\'s shareholders? Prices yes, for now; volumes only after FY30',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches SAIL', 'Verdict'], wide: [1], rows: [
      ['Infrastructure, railways, defence', 'Sole rail supplier; structurals and plates for metros, bridges, high-speed rail and naval ships (AR FY26)', 'Reaches it, but rail prices are set by the buyer and lag costs'],
      ['Demand growth 7-9% a year', `Sales 19.93 MT in FY26 (+11%, incl. NMDC Steel); Q1FY27 −8.5%; capacity ~21 MTPA crude until FY30`, 'Mostly misses it until the expansions'],
      ['Import protection', `Safeguard since Apr-2025: EBITDA/t ₹5,972 (FY25) → ₹6,081 (FY26) → ₹${n0(Q1.ebitdaPerT)} (Q1FY27)`, 'Reaches it, while it lasts (to Apr-2028)'],
      ['Iron-ore prices', 'Captive ore: higher market ore prices raise rivals\' costs, not SAIL\'s; iron-ore sales 1.1 MT in Q1 (₹574 cr)', 'Reaches it (cost edge and a small sales business)'],
      ['Capacity growth', '35 MTPA by FY31: ~₹1 lakh cr, 55-65% debt-funded', 'Reaches it only if executed on time and spreads hold'],
      ['Cost cuts and decarbonisation', '₹2,000-3,000/t savings targeted in FY27; IISCO to cut variable cost ₹3,000-4,000/t (net ~₹2,000/t) from FY29; hydrogen pilots', 'Partly; offset by the pay revision'],
    ], source: 'Q1FY27 and Q4FY26 calls; AR FY26; GAM' } },
    { callout: `**Verdict:** the margin tailwind is real but borrowed from trade policy and the price cycle; the volume tailwind reaches SAIL late (FY30-31) and at a high capital cost. In Q1FY27 SAIL earned ₹${n0(Q1.ebitdaPerT)} a tonne; over FY23-26 it averaged ~₹5,900. We do not capitalise Q1.` },
  ],
};

module.exports = { business, history, industry, tailwind };
