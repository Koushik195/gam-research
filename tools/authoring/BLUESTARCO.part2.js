// Blue Star report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./BLUESTARCO.ctx');
const { C, D, SA, n0, n1, A, b, FY26, Q1, G } = X;
const B = C.business, ms = B.marketShare, rup = s => String(s).replace(/Rs ?/g, '₹');
const f26 = SA[SA.length - 1];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A contractor and a room-AC brand under one roof: 55% projects, 43% products',
  blocks: [
    { p: `Blue Star, founded in 1943 by Mohan T Advani, designs, makes, installs and services cooling equipment. It is three businesses in one company. The largest builds and services central air-conditioning and full MEP (mechanical, electrical, plumbing, fire-fighting) systems for buildings, factories, data centres and metro lines, and sells commercial AC equipment (ducted units, VRF, chillers) at home and abroad. The second sells room air conditioners and commercial refrigeration (deep freezers, cold rooms, water coolers) through dealers and retail chains. The third distributes medical, testing and industrial equipment for foreign makers. FY26 revenue was ₹${n0(A.sales[b])} cr, of which ₹${n0(B.exportsFy26)} cr (9%) outside India.` },
    { exhibit: { type: 'table', title: 'What it sells', head: ['Segment', 'FY26 revenue (₹ cr)', 'Share', 'FY26 EBIT margin', 'Products and position'], wide: [4], rows: [
      ['Electro-Mechanical Projects & Commercial AC Systems', n0(f26.empRev), `${n1(f26.empRev / f26.rev * 100)}%`, `${n1(f26.empEbitMargin)}%`, rup(`${B.segments.emp}. About ${ms.dataCentreMep} of data-centre MEP; leader in ducted systems and scroll chillers; top three in VRF and screw chillers`)],
      ['Unitary Products', n0(f26.upRev), `${n1(f26.upRev / f26.rev * 100)}%`, `${n1(f26.upEbitMargin)}%`, `${B.segments.up}. Room-AC share ${n1(ms.racValueFy26)}% by value and ${n1(ms.racVolumeFy26)}% by volume in FY26 (No. 3-4); goal 15%`],
      ['Professional Electronics & Industrial Systems', n0(f26.peRev), `${n1(f26.peRev / f26.rev * 100)}%`, `${n1(f26.peEbitMargin)}%`, B.segments.pe],
    ], source: 'AR FY26 note 40; Q2FY26, Q4FY26 and Q1FY27 calls' } },
    { pair: [
      { type: 'donut', title: 'Projects and commercial AC are the larger half', unit: '% of FY26 revenue', x: ['EMP & Commercial AC', 'Unitary Products', 'Prof. Electronics'], series: [{ name: 'Share', values: [f26.empRev, f26.upRev, f26.peRev].map(v => Math.round(v / f26.rev * 1000) / 10), fmt: 'pct' }], source: 'AR FY26 note 40' },
      { type: 'column', title: 'Both big segments roughly tripled over FY21-FY26', unit: 'Segment revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'EMP & Commercial AC', values: SA.map(a => Math.round(a.empRev)), fmt: 'num' }, { name: 'Unitary Products', values: SA.map(a => Math.round(a.upRev)), fmt: 'num' }], labels: 'none', source: 'Annual reports FY22, FY24, FY26 (segment notes)' },
    ] },
    { exhibit: { type: 'table', title: 'The engine room', head: ['', 'What Blue Star has'], wide: [1], rows: [
      ['Factories', B.plants],
      ['Room-AC capacity', rup(B.racCapacity)],
      ['Exports', `₹${n0(B.exportsFy26)} cr of revenue outside India in FY26 (₹${n0(B.exportsFy25)} cr in FY25); ${B.exportsAim}`],
      ['Order book', `₹${n0(Q1.orderBook)} cr at Jun-2026, of which Electro-Mechanical Projects ₹${n0(FY26.empOrderBookMar26)} cr at Mar-2026`],
      ['Subsidiaries', rup(`${C.subsidiaries.climatech}; ${C.subsidiaries.international}`)],
    ], source: 'AR FY26; Q1FY27 presentation; Q4FY26 and Q1FY27 calls' } },
    { callout: '**How it makes money:** the projects business wins contracts, buys equipment and labour, and earns a thin but steady margin on a large order book, with cash tied up in receivables until milestones are billed. The products business makes room ACs and freezers in its own plants, with ~40% of the bill of materials imported (Emkay), and sells them through dealers in a few hot months. One is a contractor, the other a consumer brand in a crowded category: neither earns high margins, and the brand has less pricing power than the market assumed in 2024-25.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Eight decades, one family, and a 2023 bonus and QIP that changed the share count',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate history and what it did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1943-1969', 'Founded by Mohan T Advani in Bombay; listed in 1969', 'The Advani family still holds 36.5% and the Chairman & MD is Vir S Advani'],
      ['FY23', 'Sale of freehold land held for sale: exceptional gain ₹170.81 cr', 'Net profit ₹401 cr includes ~₹139 cr after tax; EPS ₹20.8 reported, ~₹13.6 before the gain. Our multiple uses EPS before it'],
      ['Jun-2023', '1:1 bonus issue (9.63 cr shares allotted 21-Jun-2023)', 'Share count doubled to 19.26 cr; Screener restates earlier EPS'],
      ['Sep-2023', 'QIP: 1.30 cr shares at ₹770, ₹1,000 cr raised', 'Shares 19.26 cr to 20.56 cr (+6.7%); net worth ₹1,330 cr (Mar-23) to ₹2,610 cr (Mar-24); cash funded Sri City and working capital'],
      ['2023', 'Sri City (Andhra Pradesh) room-AC plant starts through Blue Star Climatech', 'Capacity now 10.5 lakh split ACs; Climatech FY26 revenue ₹1,509 cr, profit ₹67 cr'],
      ['FY25', 'Heatwave summer; Unitary revenue +22%, group +24%', 'Record EPS ₹28.75; forward P/E above 70x'],
      ['Sep-2025', 'GST on room ACs cut from 28% to 18% (announced 15-Aug, effective 22-Sep)', 'Buyers waited: Unitary revenue −9.5% in Q2FY26'],
      ['Jan-2026', 'New BEE energy labels', 'Channel cleared old stock in Q3FY26; new range launched for summer 2026'],
      ['FY26', 'Labour Codes notified', 'Exceptional charge ₹38.8 cr (gratuity and leave); excluded from our EPS history'],
      ['May-2026', 'Board approves in principle buying the 51% of Blue Star Qatar it does not own', 'Consideration up to ₹0.5 cr; Qatar lost ₹7.3 cr in FY26'],
    ], source: 'AR FY24 (bonus, QIP, note 35); AR FY26; Q2FY26-Q4FY26 calls; Q1FY27 presentation' } },
    { callout: '**So what for the numbers:** comparisons across FY23-FY24 need two corrections: the land gain flatters FY23 profit by about a third, and the QIP added 6.7% to the share count from September 2023. Screener\'s per-share history is already on today\'s post-bonus basis, and minorities are negligible (₹2.45 cr), so no share-count patch is needed.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Room ACs: a fast-growing market with weather-driven years and too many brands',
  blocks: [
    { p: `${rup(D.industry.size)} The drivers: ${D.industry.drivers.charAt(0).toLowerCase()}${D.industry.drivers.slice(1)}` },
    { exhibit: { type: 'table', title: 'What moves the industry', head: ['Factor', 'What we know'], wide: [1], rows: [
      ['Weather', rup(D.industry.cyclicality)],
      ['Policy', rup(D.industry.policy)],
      ['Competition', rup(D.industry.competition)],
      ['Costs', 'Copper, aluminium, steel, compressors and electronics, much of it imported; a ~13% cost increase in early 2026 (commodities, rupee, West Asia freight) could be priced in only by ~5% (Q1FY27 call)'],
      ['Margins', rup(G.margin)],
    ], source: 'Q2FY26-Q1FY27 calls; Emkay (7-Aug-2026)' } },
    { callout: '**So what:** volume growth is close to certain over five years; profit growth is not. The MD\'s own history of the industry\'s margin, from 12% to 7.5-8% "at best", is the clearest statement that growth has been competed away. Blue Star\'s answer is the projects business, where data centres are the fastest-growing customer.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Blue Star?', title: 'Tailwind test: data centres reach Blue Star fully; the room-AC boom reaches its revenue but not its margin',
  blocks: [
    { exhibit: { type: 'table', title: 'Does each sector tailwind reach Blue Star?', head: ['Tailwind', 'Does it reach Blue Star?', 'Evidence', 'Verdict'], wide: [2], rows: [
      ['Data-centre build-out', 'Yes', `~30% of data-centre MEP; ~₹1,500 cr of such orders in Q1FY27 alone; guided revenue ~₹1,350-1,400 cr in FY27 and ~₹2,100 cr in FY28; 10-12% of data-centre chillers`, 'Strong'],
      ['Room-AC penetration', 'Revenue yes, margin no', 'Room-AC revenue +21% in Q1FY27 (industry +25%); Unitary EBIT 2.9% as price rises failed', 'Mixed'],
      ['GST cut (Sep-2025)', 'Yes, one-off', 'Lower prices for buyers from 22-Sep-2025, but it first deferred Q2FY26 demand', 'Neutral'],
      ['Make in India / PLI', 'Partly', 'Seven Indian plants; but the MD says PLI money is being passed into prices across the industry', 'Weak'],
      ['Factories and infrastructure capex', 'Slowing', 'Non-data-centre MEP orders deferred in Q1FY27 as West Asia costs rose; infrastructure projects carry lower margins', 'Weak near term'],
      ['Exports (US, Europe)', 'Early', `₹${n0(C.business.exportsFy26)} cr outside India in FY26; aim USD100 mn a year more from FY28, subject to US tariffs`, 'Unproven'],
    ], source: 'Q2FY26-Q1FY27 calls; PL Capital (8-Aug-2026); GAM Research' } },
    { callout: '**Verdict:** the data-centre tailwind is real and Blue Star is the best-placed listed MEP contractor to catch it, but at a contractor\'s margin (6.5-7% EBIT). The room-AC tailwind lifts volumes for everyone; with a dozen brands and component subsidies passed into prices, it has not lifted margins.' },
  ],
};

module.exports = { business, history, industry, tailwind };
