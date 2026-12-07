// Voltas report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./VOLTAS.ctx');
const { C, D, SA, n0, n1, A, b, FY26 } = X;
const B = C.business, MX = B.fy26Mix, VB = B.voltbek, rup = s => String(s).replace(/Rs ?/g, '₹');
const sh = v => n1(v / MX.revenue * 100);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Room ACs are two-thirds of revenue; projects a quarter; appliances sit in a loss-making JV',
  blocks: [
    { p: `Voltas was set up in 1954 by Tata Sons and Volkart Brothers and is 30.3% owned by the Tata group today. It reports three segments. **Unitary Cooling Products (UCP)** makes and sells room air conditioners (split ACs from its own plants at Pantnagar and Chennai, window ACs from contract makers), air coolers, commercial air conditioning (VRF, chillers, ducted units) and commercial refrigeration (freezers, water coolers), and services them. **Electro-Mechanical Projects & Services (EMPS)** designs and installs mechanical, electrical and plumbing (MEP) systems, water treatment and electrical projects in India and the Middle East. **Engineering Products & Services** sells and maintains mining and construction equipment (India and Mozambique) and textile machinery. Home appliances (refrigerators, washing machines, dishwashers, microwaves) are sold under the Voltas Beko brand by **Voltbek**, a joint venture in which Voltas holds 49% and Arçelik of Turkey 51%; it is equity-accounted, so only Voltas's share of its loss reaches the P&L.` },
    { exhibit: { type: 'table', title: 'What it sells (FY26)', head: ['Segment', 'Revenue (₹ cr)', 'Share', 'Segment EBIT (₹ cr)', 'Margin', 'What it is'], wide: [5], rows: [
      ['Unitary Cooling Products', n0(MX.ucp), `${sh(MX.ucp)}%`, n0(X.sa('FY26').ucpEbit), `${n1(X.sa('FY26').ucpMargin)}%`, `Room ACs (No. 1 by volume: ${n1(B.racShare.fy26)}% retail share in FY26, ${n1(B.racShare.q1fy27Ytd)}% in Apr-Jun 2026), air coolers, commercial AC and refrigeration, after-sales service`],
      ['Electro-Mechanical Projects & Services', n0(MX.emps), `${sh(MX.emps)}%`, n0(X.sa('FY26').empsEbit), `${n1(X.sa('FY26').empsMargin)}%`, `MEP, HVAC, water and electrical projects; order book ₹${n0(B.orderBookEmps.jun26)} cr at Jun-2026, domestic and international`],
      ['Engineering Products & Services', n0(MX.eps), `${sh(MX.eps)}%`, n0(X.sa('FY26').epsEbit), `${n1(X.sa('FY26').epsMargin)}%`, 'Mining and construction equipment (dealer and O&M contracts), textile machinery and spares'],
      ['Other operating income less inter-segment', n0(MX.otherOpLessInterseg), `${sh(MX.otherOpLessInterseg)}%`, '–', '–', 'Scrap, incentives and other operating income'],
      ['Voltbek (49%, equity-accounted)', `(${n0(VB.revFy26)})`, '–', `share ${n0(VB.shareFy26)}`, '–', `Refrigerators, washing machines; ~${VB.units} mn units in FY26; revenue and loss shown at 100% (loss ₹${n0(-VB.lossFy26)} cr)`],
    ], source: 'AR FY26 notes 37, 49 and 56; Q1FY27 press release (14-Aug-2026)' } },
    { pair: [
      { type: 'donut', title: 'Two-thirds cooling products, a quarter projects', unit: '% of FY26 revenue', x: ['Unitary Cooling Products', 'Projects (EMPS)', 'Engineering products', 'Other'], series: [{ name: 'Share', values: [+sh(MX.ucp), +sh(MX.emps), +sh(MX.eps), +sh(MX.otherOpLessInterseg)], fmt: 'pct' }], source: 'AR FY26 note 49' },
      { type: 'column', title: 'Cooling products grew 2.3x over FY21-FY26; projects 1.4x', unit: 'Segment revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Unitary Cooling Products', values: SA.map(a => a.ucpRev), fmt: 'num' }, { name: 'Projects (EMPS)', values: SA.map(a => a.empsRev), fmt: 'num' }, { name: 'Engineering products', values: SA.map(a => a.epsRev), fmt: 'num', color: '#7a6a9a' }], labels: 'none', source: 'Annual reports FY22, FY24, FY26' },
    ] },
    { callout: `**How it makes money:** Voltas earns most of its profit in a few hot months, selling ACs through dealers, chains and online. About 90% of its room ACs are split units, three-quarters made in its own plants; the compressor and electronics are largely imported, so commodity prices, the rupee and import rules move costs quickly. Projects earn a thin fee on large contracts and carry the risk of fixed prices, delayed payments and, in the Gulf, terminated contracts. Engineering products is small but earns 25%+ margins. Voltbek is a call on appliances that so far costs about ₹3 of EPS a year.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Seventy years old, AC leader for a decade, and repeatedly burnt by overseas projects',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate history and what it did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: C.history.map(r => r.map(rup)) , source: 'Annual reports FY22-FY26 (segment notes, note 44 exceptional items, note 56 joint ventures); Q4FY26 and Q1FY27 releases and calls' } },
    { callout: `**What history says:** the AC business has been well run for share and badly paid for it, and the projects business has twice wiped out a year's growth. The FY23 provision (₹${n0(-C.exceptionalHistory[0].amount)} cr, no tax credit) and the FY24 segment loss (₹328 cr) came from a few fixed-price Middle East contracts. Management has since shrunk the international book towards shorter, private-sector jobs. A Tata parent means no governance worries, but also no pressure for a sharper capital allocation: ₹2,762 cr of investments sit on a balance sheet that earns a 6% ROE.` },
  ],
};

const I = D.industry;
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Room ACs: low penetration, fast growth, many brands, and a business cycle set by the weather',
  blocks: [
    { p: `${rup(I.size)} ${rup(I.penetration)} ${rup(I.cyclicality)}` },
    { exhibit: { type: 'table', title: 'What moves the industry', head: ['Factor', 'What we know'], wide: [1], rows: [
      ['Weather', rup(I.cyclicality)], ['Policy', rup(I.policy)], ['Competition', rup(I.competition)], ['Costs', rup(I.costs)],
    ], source: rup(I.src) } },
    { callout: '**So what:** the volume case for room ACs is as strong as any in Indian consumer durables, and every listed AC maker is priced for it. The problem is that the industry is crowded: new contract-manufactured brands and well-funded multinationals compete on price every season, and nobody owns the compressor. Growth goes to whoever has capacity and distribution in a hot year; margin goes to almost nobody.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Voltas?', title: 'Tailwind test: volume growth reaches Voltas in full; pricing power does not',
  blocks: [
    { exhibit: { type: 'table', title: 'Does each sector tailwind reach Voltas?', head: ['Tailwind', 'Does it reach Voltas?', 'Evidence', 'Verdict'], wide: [2], rows: [
      ['AC penetration and hotter summers', 'Yes', 'RAC volume +45% in Q1FY27 vs industry +20-22%; 1 mn units in 81 days; FY25 UCP revenue +30%', 'Strong'],
      ['Premiumisation (inverter, 5-star, AI features)', 'Partly', 'Vertis range 47% of sales (analyst meet, Sep-2026); BEE table change lifted prices 7-8%; but margin still 5.3% at peak', 'Weak for margin'],
      ['GST cut on ACs (28% to 18%, Sep-2025)', 'Yes', 'Lower shelf prices for summer 2026; it also caused the FY26 demand pause', 'One-off'],
      ['Make in India / import curbs', 'Partly', 'Own plants for split ACs; compressors still imported; Atomberg JV production ~18 months away', 'Later'],
      ['Infrastructure, factories and data centres', 'Yes (projects)', 'Domestic MEP orders strong in Q1FY27; order book ₹6,345 cr', 'Moderate'],
      ['Appliance penetration', 'Through Voltbek', 'Washing machines 9.4%, refrigerators 7.4% share; still loss-making', 'Not yet in profit'],
    ], source: 'Q1FY27 release and call (14-Aug-2026); Nuvama analyst-meet note (Business Today, 23-Sep-2026); AR FY26' } },
    { callout: '**Verdict:** the AC volume tailwind reaches Voltas better than anyone: it is the largest brand with the widest reach and new capacity. What does not reach it is pricing power. In FY26 the company defended share with price and its margin fell to 3.2%; in Q1FY27 it gained 1.4 points of share and earned 5.3%. The investment case needs both share and margin, and so far Voltas has chosen share.' },
  ],
};

module.exports = { business, history, industry, tailwind };
