// NLC India report, part 2: what the company is (mines, plants, how it sells) and its history. The industry and peers
// and how it earns are in part2b; growth, operations and the group in part2c. As of 30-Sep-2026.
const X = require('./NLCINDIA.ctx');
const { n0, n1, n2, rup, CAP, STN, GEN, MIN, C, seg, L26, PROF, OFS, NIRLF, price, mcap, chg5y } = X;
const lig = STN.filter(s => s.fuel === 'lignite'), ligMw = lig.reduce((s, x) => s + x.mw, 0), RM = C.revenueMix.FY26, P26 = seg('FY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'Business', title: `What NLC India is: India's largest lignite miner, burning most of it in its own pit-head power stations, plus Odisha coal, two coal-fired joint ventures and a ${n0(CAP.reMw.Mar26ar)} MW solar arm`,
  blocks: [
    { p: `NLC India is a Navratna central public sector company under the Ministry of Coal, incorporated in ${PROF.founded} to mine the lignite under Neyveli in Tamil Nadu. It produces close to half of India's lignite. It has four businesses. **Lignite mining** (${CAP.miningMtpa.lignite} MTPA: three mines at Neyveli and one at Barsingsar in Rajasthan) feeds **lignite power stations** built at the mine mouth (${n0(ligMw)} MW: TPS-I Expansion, TPS-II, TPS-II Expansion and NNTPS at Neyveli, and Barsingsar). **Coal mining** (${CAP.miningMtpa.coal} MTPA at Talabira II and III in Odisha, plus Pachwara South in Jharkhand from March 2026) supplies its coal-fired joint ventures and sells the rest on e-auction. **Coal-fired power** sits in two subsidiaries: NTPL (1,000 MW at Tuticorin, 89%, with the Tamil Nadu generation company) and NUPPL (1,980 MW at Ghatampur in Uttar Pradesh, 51%, with the UP generation company). **Renewables** (${n0(CAP.reMw.Mar26ar)} MW of solar and wind at Mar-2026) moved into a wholly owned subsidiary, NLC India Renewables (NIRL), from 1-Jan-2026, ahead of a planned listing.` },
    { p: `**Who pays.** Almost all the power is sold under long-term agreements to state distribution companies (DISCOMs): the southern states (Tamil Nadu above all, then Karnataka, Kerala, Andhra Pradesh, Telangana and Puducherry) for the Neyveli and Tuticorin plants, Rajasthan for Barsingsar and Uttar Pradesh for Ghatampur. Lignite mostly goes to NLC's own stations at a price CERC sets; ₹${n0(RM.lignite)} cr was sold outside in FY26 (mainly to TAQA's Neyveli plant). Coal earned ₹${n0(RM.coal)} cr, partly from sales to NTPL. In FY26 power was ₹${n0(RM.power)} cr of the ₹${n0(RM.total)} cr of revenue.` },
    { pair: [
      { type: 'hbar', title: `Power capacity: ${n0(CAP.thermalMw.groupJun26 + CAP.reMw.Mar26ar)} MW after Ghatampur unit 3 (Jun-2026)`, unit: 'MW', x: ['Lignite stations (NLCIL)', 'Ghatampur, coal (NUPPL, 51%)', 'Tuticorin, coal (NTPL, 89%)', 'Solar and wind (NIRL)'], series: [{ name: 'MW', values: [ligMw, 1980, 1000, CAP.reMw.Mar26ar], fmt: 'num' }], labels: 'all', source: 'FY26 presentation; AR FY26; Q1FY27 results' },
      { type: 'column', title: `Segment profit (FY26): mining ₹${n0(P26.pbit.mining)} cr, thermal ₹${n0(P26.pbit.thermal)} cr, renewables ₹${n0(P26.pbit.re)} cr`, unit: 'Segment profit before interest and tax (₹ crore)', x: ['Mining', 'Thermal', 'Renewables'], series: [{ name: 'FY26', values: [P26.pbit.mining, P26.pbit.thermal, P26.pbit.re], fmt: 'num' }], labels: 'all', source: 'Q1FY27 results (segment table); before regulatory-deferral income' },
    ] },
    { exhibit: { type: 'table', title: 'The businesses and how they earn', head: ['Business', 'How it earns', 'Size', 'What to watch'], wide: [1, 3], rows: [
      ['Lignite mining (Neyveli, Barsingsar)', 'CERC sets a cost-plus lignite price for the "integrated" mines (return on equity, depreciation, costs); some sold outside at negotiated or e-auction prices', `${CAP.miningMtpa.lignite} MTPA; ${n1(MIN.ligniteMt.FY26)} MT mined in FY26 (${n1(MIN.ligniteMt.FY25)} MT)`, 'Volumes fall when the power stations run less; CERC\'s 2024-29 lignite price'],
      ['Lignite power (NLCIL)', 'CERC cost-plus tariff: fixed charge paid at normative availability, fuel passed through', `${n0(ligMw)} MW; NLCIL thermal output ${GEN.nlcilThermalBu.FY26} BU (${GEN.nlcilThermalBu.FY25} BU)`, 'Old units below their availability norms; DISCOMs surrendering power'],
      ['Coal mining (Talabira, Pachwara)', 'Supplies NTPL and Ghatampur; surplus sold on e-auction at market prices (allowed up to 85% of Talabira\'s FY26 output)', `${CAP.miningMtpa.coal} MTPA + 9 MTPA; ${n1(MIN.coalMt.FY26)} MT mined in FY26`, 'E-auction prices, which fall when Coal India has surplus'],
      ['Coal power (NTPL, NUPPL)', 'CERC cost-plus tariff; NUPPL on an interim tariff (85% of the claimed fixed charge)', '2,980 MW; minorities take 11% / 49%', 'Ghatampur\'s final cost (₹23,267 cr claimed) and tariff'],
      ['Renewables (NIRL)', 'Fixed tariffs under 25-year agreements (₹2.34-2.45/kWh on recent bids)', `${n0(CAP.reMw.Mar26ar)} MW; ${n0(CAP.reMw.underConstruction)} MW under construction`, 'Commissioning pace; low returns on bid projects; the IPO'],
    ].map(r => r.map(rup)), source: 'AR FY26; FY26 presentation; Q1FY27 results; GAM Research' } },
    { callout: '**Why this matters for the valuation:** NLC is mostly a regulated utility: the regulator promises a return on the equity in its plants and mines, so the market values it on book, and the street on regulated equity. The parts that are not regulated (e-auction coal, renewables) are valued on earnings. What moves the stock is how fast new plants turn into earning book, how much of the old Neyveli fleet\'s cost CERC lets it recover, and the dividend.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: `History: seventy years of lignite at Neyveli; the last five brought coal, solar, Ghatampur and a ${n0(chg5y)}% rise in the share price`,
  blocks: [
    { p: `NLC was set up by the government in ${PROF.founded} to mine Neyveli's lignite and burn it next door, and for decades that was the whole business. Growth since then came in a few big steps: more lignite stations at Neyveli and Barsingsar, the Tuticorin coal plant with Tamil Nadu (NTPL), coal blocks in Odisha (Talabira II and III) that made NLC a coal miner, solar parks in Tamil Nadu, Rajasthan and the Andamans, and the 1,980 MW Ghatampur plant with Uttar Pradesh, whose three units entered commercial operation between Dec-2024 and Jun-2026. In 2025-26 the renewables moved into NIRL and the government sold 3% of the company. The stock rose ${n0(chg5y)}% over the five years to 30-Sep-2026 (₹${n2(price)}; market value ₹${n0(mcap)} cr), but it is ${Math.round((1 - price / PROF.allTimeHigh.price) * 100)}% below the ₹${n2(PROF.allTimeHigh.price)} high of 14-May-2026.` },
    { exhibit: { type: 'table', title: 'Recent milestones', head: ['Date', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['Jan-2024 / Nov-2024', 'Talabira TPP (2,400 MW, ₹27,213 cr) awarded to BHEL; notice to proceed 27-Nov-2024', 'First unit due 63 months later (~Feb-2030): NLC\'s biggest project'],
      ['12-Dec-2024', 'Ghatampur unit 1 (660 MW) in commercial operation', 'The first new thermal capacity in years'],
      ['29-Jul-2025', 'Cabinet allows NLC to put up to ₹7,000 cr of equity into NIRL', 'Funds the renewables build-out beyond Navratna limits'],
      ['31-Oct-2025 / 1-Jan-2026', 'Business transfer agreement: 1,430 MW of renewables moved to NIRL', 'Sets up the renewables listing; ₹419 cr deferred-tax gain in FY26'],
      ['9-Dec-2025', 'Ghatampur unit 2 in commercial operation', 'Full-year effect in FY27'],
      ['Mar-2026', 'Pachwara South coal mine (9 MTPA) starts production', 'Coal for Ghatampur; more coal to sell'],
      ['14-May-2026', `All-time high of ₹${n2(PROF.allTimeHigh.price)}`, 'The day after the FY26 results (13-May), before the government\'s share sale'],
      ['9-10 Jun 2026', `Government offer for sale of 3% at a floor of ₹${OFS.floor}`, 'Government stake 72.20% to 69.47%'],
      ['13-Jun-2026', 'Ghatampur unit 3 in commercial operation', 'The 1,980 MW plant complete'],
      ['7-Aug-2026', 'Q1FY27 results: interim tariff cut at Ghatampur', 'The stock fell ~10% the next week'],
    ].map(r => r.map(rup)), source: 'AR FY26; FY26 presentation; Q1FY27 results; Business Today (9-Jun-2026); Screener.in prices' } },
  ],
};

module.exports = { business, history };
