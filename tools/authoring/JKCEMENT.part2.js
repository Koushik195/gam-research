// JK Cement report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./JKCEMENT.ctx');
const { C, D, SA, Q1, n0, n1, bld, EPT, yr } = X;
const CAP = C.capacity;
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const A26 = yr('FY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A North and Central India grey cement maker (32.3 MTPA) with India\'s No. 2 white cement and the leading wall-putty brand',
  blocks: [
    { p: `JK Cement is controlled by the Singhania family (45.7%). Three-quarters of its revenue is grey cement: it mines limestone, makes clinker and grinds it into cement at integrated plants in Rajasthan (Nimbahera, Mangrol), Karnataka (Muddapur), Madhya Pradesh (Panna) and Odisha (Ampavalli) and at split grinding units near its markets (Haryana, Uttar Pradesh, Gujarat, Madhya Pradesh, Bihar, Odisha, and Saifco in Jammu & Kashmir). The rest is white cement and wall putty from Gotan (Rajasthan) and Katni (Madhya Pradesh) and a white cement plant in Fujairah (UAE), plus paints, tile adhesives and ready-mix concrete. FY26 consolidated revenue was ₹${n0(A26.sales)} cr on ${n1(A26.greyMt)} MT of grey and ${n1(A26.whiteMt)} MT of white cement and putty; grey net sales ₹10,175 cr, white (incl. putty, the UAE and paints) ₹3,216 cr. Capacity: ${CAP.now}. About 69% of grey sales are trade (bags to individual builders) and 18% of trade sales are premium products (Q1FY27 presentation).` },
    { exhibit: { type: 'table', title: 'Where the revenue comes from', head: ['Part', 'What it is', 'Size'], wide: [1, 2], rows: C.business.parts, source: 'AR FY26; Q4FY26 call (25-May-2026); Q1FY27 presentation and call (18 and 20-Jul-2026)' } },
    { pair: [
      { type: 'column', title: 'Sales volume, grey + white: 11.1 MT (FY21) → 23.4 MT (FY26)', unit: 'Sales volume (MT)', x: [...yrs, 'FY27E'], series: [{ name: 'Sales volume', values: [...yrs.map(f => yr(f).salesMt), Math.round(bld[0].vol * 100) / 100], fmt: 'n1' }], labels: 'all', source: 'AR FY22, FY24 (standalone, FY21-24); Q4FY26 presentation (consolidated, FY25-26); GAM estimate FY27E' },
      { type: 'column', title: 'Grey capacity: 14.7 MTPA (Mar-21) → 40 MTPA (FY28) → 50 MTPA (FY30 plan)', unit: 'Grey cement capacity (MTPA)', x: CAP.path.map(p => p[0]), series: [{ name: 'MTPA', values: CAP.path.map(p => p[1]), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation p.9 (capacity at 31-Mar and targets)' },
    ] },
    { p: `**Costs decide the margin.** Grey standalone per tonne in Q1FY27: fuel ₹778 (₹1.53 per kcal; 40% petcoke, 45% Indian coal, the rest alternative fuels), logistics ₹1,315 (lead distance 418 km; 95% by road), employee ₹395 and other expenses ₹1,025 (maintenance and packing) (Q1FY27 presentation and call). Green power was 53.5% of the mix (target 75% by FY30). Central India plants burn only domestic coal; the North and South plants use petcoke and imported coal, which is where the West Asia shock hit. State incentives (₹230 cr in FY26, ~₹250 cr guided for FY27) are booked in operating income.` },
    { callout: '**So what:** JK Cement is a mid-sized regional grey player that has grown faster than the market by building in Central and East India, with a premium white cement and putty franchise on top. Its margin moves with fuel, regional prices and incentives it does not control; the white business adds stability but is under more competition than a decade ago.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Built mostly by building: from 14.7 MTPA (2021) to 32.3 MTPA (2026), with two small acquisitions',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.history, source: 'Q1FY27 presentation; AR FY24 (subsidiaries); AR FY26 (directors\' report, note 47, plant list); Screener.in' } },
    { callout: `**Pattern:** unlike UltraTech, JK grows by greenfield and brownfield projects and small tuck-ins (Toshali in Odisha, 60% of Saifco in Kashmir for ₹150 cr). Neither acquisition moves the numbers much: Saifco adds 0.42 MTPA and makes small losses (minorities ₹53 cr at book); Toshali was merged under pooling of interests with FY25 restated. The share count (7.73 cr) has not changed since 2019, so growth has been funded by debt and cash flow, not equity.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian cement: demand +6-8% a year, capacity growing as fast, and JK\'s two growth regions are getting crowded',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.capacity}` },
    { exhibit: { type: 'table', title: 'What drives cement earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for JK Cement'], wide: [1], rows: D.industry.drivers, source: D.industry.src } },
    { p: D.competition },
    { callout: '**So what:** demand is good, but capacity is being added at about the same pace, and two of JK\'s markets get new supply just as its own plants start: Central India (Dalmia\'s ex-Jaypee plants from Q3FY27) and Rajasthan (several plants in FY28, including JK\'s Jaisalmer). Management expects its Rajasthan utilisation to fall 4-5 points (Q4FY26 call). Prices rise when costs force them, not for long.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s construction tailwinds reach JK Cement\'s shareholders? Volumes yes; margins not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches JK Cement', 'Verdict'], wide: [1], rows: [
      ['Housing (57% of cement demand, company)', 'Trade mix 69% of grey sales; putty and white cement sold to the same home-builders and painters', 'Reaches it'],
      ['Infrastructure (30%)', 'Key-account sales drive Central India growth; RMC from 5 plants (Mar-26) to 17 (Jul-26), 50 planned by FY27-end', 'Reaches it, at lower prices than trade'],
      ['Demand growth 6-8% a year', `Grey volume +19% in Q1FY27; FY27 guide 22.5-23 MT (+8-10%)`, 'Reaches it through new capacity, not through North/South share gains (capacity-capped)'],
      ['GST cut on cement (28% to 18%, Sep-2025)', 'Lower price to the buyer; industry kept it as volume, not price', 'Helps volume, neutral for margin'],
      ['State incentives for new plants', '₹230 cr in FY26 (~₹100/t), ~₹250 cr in FY27, ~₹300 cr from FY29 (calls)', 'Reaches it: ~10% of EBITDA'],
      ['Lower energy costs and green power', 'Green power 53.5%; but petcoke-dependent North and South plants hit by the West Asia shock', 'Reaches it with a lag'],
    ], source: 'Q4FY26 call (25-May-2026); Q1FY27 presentation and call (18 and 20-Jul-2026); AR FY26' } },
    { callout: `**Verdict:** the volume tailwind reaches JK Cement in full. The margin tailwind does not yet: EBITDA per tonne was ₹${n0(EPT.FY25)} in FY25 and ₹${n0(EPT.FY26)} in FY26 (Screener basis), ₹${n0(Q1.ebitdaPerT)} in Q1FY27, and about a tenth of EBITDA is state incentives tied to new plants. Our forecasts take the volume and only part of the street's margin recovery.` },
  ],
};

module.exports = { business, history, industry, tailwind };
