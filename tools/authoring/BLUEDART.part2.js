// Blue Dart Express report, part 2: what the company does, history and corporate actions, industry and the tailwind test.
const X = require('./BLUEDART.ctx');
const { C, D, F, BL, build, n0, n1, n2, sa, P, CAGR, shortName, FY26 } = X;
const B = C.business, I = D.industry;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');

const business = {
  id: 'business', nav: 'What Blue Dart does', kicker: 'The business', title: 'A premium express network with its own airline: air is 60% of revenue on a quarter of the weight',
  blocks: [
    { p: rs(`${B.what} The parent, Deutsche Post DHL, owns 75% through DHL Express (Singapore); international shipments go through DHL's network (₹${n0(C.relatedParties.FY26.internationalServicingToDhlIndia)} cr of "international servicing" cost paid to DHL Express India in FY26).`) },
    { p: rs(`**The airline.** ${B.fleet} Blue Dart Express buys the airline's capacity under an aircraft, crew, maintenance and insurance (ACMI) agreement (₹1,240 cr in FY26, renewed on 1-Apr-2025 to 31-Mar-2030; the AR says "The Company is only a customer of BDAL"). That charge is a cost in the standalone accounts and is eliminated on consolidation, so in the consolidated accounts the airline's costs (fuel ₹${n0(FY26.aircraftFuel)} cr, aircraft depreciation and leases) sit inside Blue Dart's cost base. "Air" is a product defined by transit time, not only by mode: first and last mile are by road, and the middle mile flies on Blue Dart's freighters or in airline bellies (commercial airlift ₹${n0(FY26.commercialAirlift)} cr in FY26).`) },
    { p: rs(`**The ground network.** ${B.network} Most vehicles are hired; leased hubs and one leased aircraft sit on the balance sheet as right-of-use assets under Ind AS 116 (₹${n0(C.balanceMar26.rouNet)} cr net at Mar-2026).`) },
    { p: rs(`**Mix.** ${B.mix}`) },
    { exhibit: { type: 'table', title: 'From tonnage to revenue: our build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ["Tonnage handled ('000 t)", n1(BL.base.tonnes / 1000), ...build.map(r => n1(r.t / 1000)), `+${BL.tonnageGrowth.join('% / +')}%: Q1FY27 +7% (ground +9%, air +2.6%); FY26 +7.1%`],
      ['Revenue per kg (₹)', n2(BL.base.revPerKg), ...build.map(r => n2(r.r)), `+${BL.revPerKgGrowth.join('% / +')}%: GPI and fuel surcharges less the mix shift to ground`],
      { hl: true, cells: ['**Revenue (₹ crore, = model)**', `**${n0(sa('FY26').revenue)}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'AR FY26 (tonnage); Screener.in consolidated revenue; GAM estimates (assumptions.json "build", checked against the model in BLUEDART.ctx.js)' } },
    { callout: '**So what:** Blue Dart sells speed and reliability. The freighter network is a large fixed cost (fuel, crew, maintenance, leases) that pays off only when the planes are full of high-yield air express. Every extra tonne on a full network is very profitable; every empty pallet is pure cost. That operating leverage explains both the FY22 peak and the FY23-25 squeeze.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a 1983 courier partnership to a DHL subsidiary with its own airline',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h.year, rs(h.event), h.src.replace(/q1ppt/g, 'Jul-2026 presentation').replace(/ar25/g, 'AR FY25').replace(/ar26/g, 'AR FY26').replace(/q4call/g, 'Q4FY26 call')]), source: 'Company filings and presentations as cited' } },
    { callout: `**Impact on the numbers:** (1) Ind AS 116 from FY20 moved aircraft and hub rents out of operating costs into depreciation and interest: EBITDA margins before and after FY20 are not comparable, and "borrowings" now include ₹${n0(C.balanceMar26.leaseTotal)} cr of leases. (2) Exceptional charges (FY20-22 standalone items of ₹${n0(C.exceptionals.FY20)} / ${n0(C.exceptionals.FY21)} / ${n0(C.exceptionals.FY22)} cr; FY26 Labour Codes ₹${n0(FY26.exceptional)} cr) sit in Screener's "other income", so Screener's other income is negative in those years. (3) Equity capital is unchanged at ₹24 cr since FY15 (Screener), so per-share figures are comparable across years.` },
  ],
};

const IND = ['BLUEDART', 'CONCOR', 'TCI', 'VRLLOG', 'TCIEXP', 'DELHIVERY', 'MAHLOG'];
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Express logistics: a ~USD 9 bn market where air is concentrated and ground is a price war',
  blocks: [
    { p: rs(`${I.size} ${I.structure}`) },
    { p: rs(`**Demand drivers.** ${I.drivers}`) },
    { exhibit: { type: 'table', title: 'Listed logistics companies: growth and profitability', head: ['Company', 'FY26 revenue (₹ cr)', 'Revenue CAGR FY23-26', 'EBITDA margin', 'Trailing P/E (30-Sep-2026)', 'EV/EBITDA'], rows: IND.map(s => [s === 'BLUEDART' ? '**Blue Dart**' : shortName(s), n0(P[s].revenue), CAGR[s] != null ? n1(CAGR[s]) + '%' : '–', P[s].ebitdaMargin != null ? P[s].ebitdaMargin + '%' : '–', P[s].pe != null && P[s].pe > 0 ? n1(P[s].pe) + 'x' : '–', P[s].evEbitda != null ? n1(P[s].evEbitda) + 'x' : '–']), source: 'Screener.in (consolidated; VRL Logistics standalone); multiples at the NSE close on 30-Sep-2026 (Screener trailing basis)' } },
    { callout: 'Blue Dart\'s revenue growth (FY23-26) sits in the middle of the listed group, behind Delhivery, but its business is different from most "logistics" peers: CONCOR moves containers by rail, TCI does freight, supply chain and coastal shipping, VRL mainly domestic road transport of goods, and TCI Express is an express cargo network (Screener company descriptions). None flies its own aircraft. That is why the valuation leans on Blue Dart\'s own history first and uses the peers only for the sector\'s move.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: e-commerce and manufacturing reach Blue Dart, but mostly through lower-yield ground volume',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Blue Dart?', 'Evidence'], wide: [2], rows: [
      ['E-commerce growth', 'Partly', 'B2C (e-commerce) is 29.7% of FY26 revenue and >50 mn of 96 mn Q1FY27 shipments; e-com revenue +10%+ in Q1FY27; share of outsourced e-com ~12-13%.'],
      ['Manufacturing and auto (Make in India)', 'Yes', 'Auto spare parts and other surface B2B growing in the high teens (management); ground B2B revenue +14% in Q1FY27.'],
      ['Premium, time-critical demand (pharma, electronics, BFSI)', 'Mixed', 'Air volume only +2.6% in Q1FY27; documents and cards (BFSI 10-15% of revenue) have stopped growing.'],
      ['Infrastructure and GST (National Logistics Policy, PM Gati Shakti, GST rationalisation)', 'Slowly', 'Cited as a tailwind in the Jul-2026 presentation; no quantified effect disclosed.'],
      ['Fuel prices', 'Neutral to positive', 'Fuel surcharges reset monthly (ATF for air, local diesel for ground); in Q1FY27 rising fuel lifted revenue per kg.'],
      ['Labour Codes (Nov-2025)', 'Negative', '₹44 cr one-off retiral cost in FY26; employee cost ₹1,043 cr in FY26 (+8%).'],
    ], source: 'Q1FY27, Q4FY26 and Q3FY26 calls; AR FY26; Jul-2026 investor presentation' } },
    { callout: '**Verdict:** the growth tailwinds are real, but they arrive mostly as ground tonnage at a fraction of air yields. Blue Dart\'s earnings growth therefore depends on pricing discipline and on filling the air network, not on the e-commerce boom.' },
  ],
};

module.exports = { business, history, industry, tailwind };
