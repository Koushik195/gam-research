// Sarda Energy & Minerals report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./SARDAEN.ctx');
const { C, D, SA, n0, n1, A26, F, segSep, price } = X;
const B = C.business, PR = B.production, SL = B.sales, RZ = B.realisationQ1FY27;
const kt = v => n0(v / 1000);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Three businesses on one balance sheet: power (two-thirds of profit), steel and ferro alloys, fed by its own coal and iron ore',
  blocks: [
    { p: `Sarda Energy & Minerals (SEML) is the flagship of the Sarda family of Raipur, Chhattisgarh. It reports three segments. **Power** (FY26 segment revenue ₹${n0(A26.powerGross)} cr including sales to its own plants; EBITDA ₹${n0(A26.powerEbitda)} cr): a 600 MW coal plant at Binjkot bought from SKS Power in 2024, 161.5 MW of captive thermal and waste-heat plants at Raipur and Vizag, and 167 MW of hydro in Sikkim, Chhattisgarh and Uttarakhand. **Steel** (₹${n0(A26.steelGross)} cr; EBITDA ₹${n0(A26.steelEbitda)} cr): iron-ore pellets, sponge iron, billets, wire rod and HB wire at Siltara, Raipur, with a captive iron-ore mine. **Ferro alloys** (₹${n0(A26.ferroGross)} cr; EBITDA ₹${n0(A26.ferroEbitda)} cr): manganese alloys from 147 MVA of furnaces at Siltara and Vizag, sold in India and to 60+ countries. Exports were ₹${n0(B.exports.FY26)} cr of FY26 revenue of ₹${n0(A26.consRev)} cr. One power customer was 31% of revenue.` },
    { exhibit: { type: 'table', title: 'The assets (Jun-2026)', head: ['Asset', 'Capacity', 'FY26 output / sales', 'Notes'], wide: [3], rows: [
      ['Binjkot IPP (ex-SKS Power), Chhattisgarh', '2 × 300 MW coal', `${n0(PR.FY26.ippMu)} MU generated, ${n0(SL.FY26.ippMu)} MU sold`, 'Commissioned 2018; bought Aug-2024; ~330 MW on PPAs at ₹5-6 a unit, the rest short-term; coal from Gare Palma IV/7 and linkages'],
      ['Captive thermal, Siltara and Vizag', '81.5 MW + 80 MW', `${n0(PR.FY26.captiveMu)} MU, nearly all used in-house`, 'Feeds the steel and ferro-alloy furnaces; one 30 MW unit replaced in FY27'],
      ['Hydro: Sikkim 113 MW (84.65%), Gullu 24 MW, Rehar 24.9 MW, Sarju 4.8 MW (51%)', '~167 MW', `${n0(PR.FY26.hydroMu)} MU; revenue ₹${n0(B.hydro.revenue.FY26)} cr`, 'Gullu and Rehar on 35-40 year PPAs (Rehar ₹7.42 a unit); Sikkim sells in the open market'],
      ['Gare Palma IV/7 coal mine and washery, Raigarh', '1.8 MTPA', `${n1(PR.FY26.coal / 1e6)} MT (the permitted limit)`, 'Captive coal for the power plants'],
      ['Iron-ore mine, Rajnandgaon', '1.5 MTPA', `${kt(PR.FY26.ironOre)} kt`, 'Meets 40-50% of iron-ore needs'],
      ['Pellets / sponge iron / billets / wire rod / HB wire, Siltara', '0.9 / 0.36 / 0.3 / 0.25 / 0.045 MTPA', `${kt(PR.FY26.pellet)} / ${kt(PR.FY26.sponge)} / ${kt(PR.FY26.billet)} / ${kt(PR.FY26.wireRod)} / ${kt(PR.FY26.hbWire)} kt produced`, `Q1FY27 prices: pellets ₹${n0(RZ.pellet)}, sponge iron ₹${n0(RZ.sponge)}, wire rod ₹${n0(RZ.wireRod)} a tonne`],
      ['Ferro alloys, Siltara (45 MVA) and Vizag (102 MVA, Sarda Metals & Alloys)', '147 MVA', `${kt(PR.FY26.ferro)} kt produced, ${kt(SL.FY26.ferro)} kt sold`, `Silico-manganese ₹${n0(RZ.siMn)} a tonne in Q1FY27`],
      ['PT Tigadaya Minergy, Indonesia (49% associate)', '0.9 MTPA coal', `${n1(PR.FY26.coalIndonesia / 1e6)} MT`, 'Sold in the market; share of profit ₹44 cr in FY26'],
    ], source: 'Q1FY27 presentation (3-Aug-2026) p.20-24; consolidated operating data (1-Aug-2026); AR FY26' } },
    { pair: [
      { type: 'column', title: 'Power sold: the IPP is 84% of units', unit: 'Million units sold, FY26', x: ['Thermal IPP', 'Hydro', 'Captive (external)'], series: [{ name: 'MU', values: [SL.FY26.ippMu, SL.FY26.hydroMu, SL.FY26.captiveMu], fmt: 'num' }], labels: 'all', source: 'Consolidated operating data (1-Aug-2026)' },
      { type: 'column', title: 'Segment EBITDA margins, FY26: power 48%, steel 19%, ferro alloys 18%', unit: 'Segment EBITDA ÷ segment revenue incl. inter-segment (%)', x: ['Power', 'Steel', 'Ferro alloys'], series: [{ name: 'Margin', values: [A26.powerMargin, A26.steelMargin, A26.ferroMargin], fmt: 'pct' }], labels: 'all', source: 'AR FY26 segment note; GAM' },
    ] },
    { callout: `**So what:** three-quarters of the value we find is the power segment (₹${n0(segSep.power)} cr of our ₹${n0(segSep.power + segSep.steel + segSep.ferro)} cr of Sep-28E segment EBITDA). It is a good asset: low purchase cost, own coal, a plant that runs at 86% of capacity. But it is one plant, and until FY27 most of its output was sold at prices set daily on the exchange. The metals businesses are small, integrated and well run, and take whatever price the market gives.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Fifty years of steel and alloys, then one bankruptcy purchase that changed the company',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1973-2007', C.history.name, 'A regional steel and ferro-alloy maker with captive power'],
      ['2021', 'Sikkim hydro plant (113 MW) and the Gare Palma IV/7 coal mine (1.2 MTPA, now 1.8) start', 'Power segment EBIT ₹59 cr (FY21) → ₹161 cr (FY22)'],
      ['FY22', 'Record steel and ferro-alloy prices', 'EBITDA ₹1,355 cr, EPS ₹22.31: a peak not passed until FY26'],
      ['FY23', 'Share buyback; golden-jubilee special dividend', 'Equity ₹36 cr → ₹35.24 cr'],
      ['Aug-2023', 'Each ₹10 share split into ten ₹1 shares', '35.24 cr shares; our price and EPS history is on this basis (Screener adjusts for the split)'],
      ['21-Aug-2024', D.events.sks.replace(/^21-Aug-2024: /, ''), 'Paid ₹1,784 cr; capital reserve +₹1,732 cr; borrowings ₹1,366 cr → ₹2,861 cr; power revenue ₹366 cr (FY24) → ₹2,377 cr (FY26)'],
      ['8-Jul-2025', 'Rehar hydro plant (24.9 MW) commissioned on a 40-year PPA at ₹7.42 a unit', 'Hydro revenue ₹330 cr → ₹386 cr in FY26'],
      ['Feb-2026', 'Supreme Court dismisses all appeals against the SKS resolution plan', 'Ownership of the 600 MW plant settled; expansion to 1,200 MW can be planned'],
      ['May-2026', 'Board approves a majority stake in a 66 MW Arunachal hydro project and a pellet expansion to 2.0 MTPA (~₹500 cr)', 'Part of "₹10,000+ cr" of growth capex to FY30'],
      ['Q1FY27', 'Regulator approves the Sikkim plant\'s final project cost', '₹163 cr of arrears in revenue, ₹18 cr of interest; +₹110 cr on profit, one-time'],
    ], source: 'AR FY22, FY24, FY25 (note 35), FY26; Q4FY26 call (25-May-2026); Q1FY27 results (1-Aug-2026); HDFC Securities (12-Apr-2026)' } },
    { callout: `**Pattern:** a careful, family-run metals company that kept debt low and waited for one large, cheap asset. The share price went from ₹44 (Apr-2021, split-adjusted) to ₹${n1(price)}: the 10x that the company's own presentation points to. The business that earned those returns is not the one you buy today: today's is mostly a single power plant plus a pipeline of projects to be built at full cost.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Power demand is strong but solar is reshaping prices; steel and alloys remain price-takers',
  blocks: [
    { p: `${D.industry.power} ${D.industry.coal}` },
    { exhibit: { type: 'table', title: 'What drives Sarda\'s prices and margins (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for Sarda'], wide: [1], rows: [
      ['Merchant power price', 'Exchange day-ahead ₹3.85 a unit in Q1FY27 (₹3.92 a year earlier); July ₹5 vs ₹4.19', 'Sets the price for the ~40% of contractable IPP capacity not on PPAs, and for Sikkim hydro'],
      ['PPAs', '~330 MW of the IPP tied up at ₹5-6 a unit (200 MW medium-term from FY27, 100 MW for 25 years from FY28)', 'Steadier, near the FY26 average of "₹5-plus"; little upside left in price'],
      ['Solar', 'Solar generation +45% YoY; daytime prices weak, evening peaks strong and longer', 'Coal plants earn more in fewer hours; a risk as storage is added'],
      ['Coal cost', 'Coal index +21% YoY (Jun-2026)', 'Helps: own mine; raises rivals\' costs and so exchange prices'],
      ['Monsoon', 'Late in Q1FY27 (small hydro output −30% nationally); good in July', 'Hydro is ~14% of units sold but high margin'],
      ['Steel and ferro-alloy prices', 'Steel range-bound with a mild negative bias; ferro alloys slightly up; imports again above exports', 'No help in our base'],
    ], source: 'Q1FY27 call (3-Aug-2026) and presentation; Q4FY26 call (25-May-2026); HDFC Securities (12-Apr-2026) for PPA terms' } },
    { p: `${D.industry.steel} ${D.competition}` },
    { callout: '**So what:** the power tailwind is real, and Sarda meets it with a plant that is already running flat out. More demand shows up as price, and price is being fixed by PPAs at ₹5-6. In steel and alloys Sarda is a low-cost, small producer in a market set by imports and larger mills.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s power and steel tailwinds reach Sarda\'s shareholders? In power, mostly already; the next leg waits for FY31',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Sarda', 'Verdict'], wide: [1], rows: [
      ['Power demand +9% (Q1FY27), thermal still ~70% of supply', `IPP sold ${n0(SL.FY26.ippMu)} MU in FY26 (FY25: ${n0(SL.FY25.ippMu)} MU for seven months); 86% PLF in Q1FY27; management aims at ~4,000 MU in FY27`, 'Reached: the plant is near full use'],
      ['Higher coal and merchant prices', 'Own coal (1.8 MTPA) next to the plant; July exchange price +19% YoY', 'Reaches it for the uncontracted ~40%; PPAs fix the rest'],
      ['Thermal capacity addition (National Electricity Plan)', 'Second 600 MW at Binjkot: terms of reference being filed; completion FY31', 'Not before FY31; cost and PPA unknown'],
      ['Renewables and hydro', '50 MW captive solar (FY27), 74 MW small hydro (3-4 years), 66 MW Arunachal (3-4 years)', 'Small and late'],
      ['Mining reform (commercial coal blocks)', 'Shahpur West 0.6 MTPA by end-FY27 (for own sponge iron and alloys); Bartunga 2.1 MTPA (67%) end-FY28; two more in approvals', 'Cost savings first; merchant coal sales later'],
      ['Steel demand, anti-dumping', 'Pellet, sponge-iron and HB-wire output at records in FY26, yet steel EBITDA fell to ₹362 cr from ₹686 cr in FY23', 'Volume yes, profit no'],
    ], source: 'Q4FY26 and Q1FY27 calls; consolidated operating data; AR FY24-FY26 segment notes; GAM' } },
    { callout: `**Verdict:** the tailwind that mattered reached Sarda in FY25-FY26 through one purchase. From here our forecast is ₹${n0(F.ebitda[1])}-${n0(F.ebitda[2])} cr of EBITDA in FY28-29E against ₹${n0(X.A.ebitda[X.b])} cr in FY26: the growth projects are real but sit in FY30-FY32, and they will be paid for at today's construction costs.` },
  ],
};

module.exports = { business, history, industry, tailwind };
