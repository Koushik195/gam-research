// Cummins India report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// business lines, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in CUMMINSIND.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./CUMMINSIND.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWNP, MULT, ALT, altTp, epsSep, sector5, sectorP, rating, latest, medTp, fwdNow, fwd27, trailPe, fwd, mv, SG, byFY } = X;
const P2 = require('./CUMMINSIND.part2'), P3 = require('./CUMMINSIND.part3'), P4 = require('./CUMMINSIND.part4'), P5 = require('./CUMMINSIND.part5'), P6 = require('./CUMMINSIND.part6');
const peMult = MULT.base, Q1 = C.q1fy27, up = t => pc((t / price - 1) * 100);
const dcfR = Math.round(mv('dcf').value / 10) * 10;

const cover = {
  headline: 'Cummins India: a better business since CPCB IV+ and the data-centre boom, but the price assumes the new multiple is permanent',
  lead: `Cummins India (51% Cummins Inc.) makes diesel and gas engines and gensets and services the installed base. Since FY21 revenue has grown 23% a year to ₹${n0(A.sales[b])} cr and the EBITDA margin has risen from 14% to ${n1(A.ebitdaMargin[b])}%, as CPCB IV+ emission norms raised prices and data centres (40% of domestic power-generation sales in Q1FY27) bought high-horsepower gensets. Q1FY27 showed the other side: revenue +18% but EBITDA margin 18.0% on commodity inflation, and the MD resigned. The street values the stock on **P/E (45-55x FY28E or Mar-28E)**, median target ₹${n0(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, 7-14% below the street on FY28E. Applying **${peMult}x** (Cummins India's ${n1(OWN.med)}x forward-P/E median since Apr-2021, cut ${Math.abs(sector5).toFixed(1)}% for the capital-goods peers' five-year move) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** **Flag:** the stock re-rated in FY24 (forward P/E ~20x before, 40-50x since); on the post-Apr-2024 window the same method gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)} (${up(altTp.postBreak)}). Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(dcfR)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Data centres and emission norms re-made the business', p: `Domestic power generation grew from ₹${n0(SA[1].pg)} cr (FY22) to ₹${n0(SA.at(-1).pg)} cr (FY26) and +35% in Q1FY27. Data centres were 23% of that segment in Q1FY26 and 40% in Q1FY27; customers want deliveries earlier, and enquiries now reach FY28-29. Non-data-centre gensets grew only single digits in Q1.` },
    { h: 'Distribution is the quality engine', p: `Parts, service and rebuilds grew from ₹${n0(SA[1].dist)} cr to ₹${n0(SA.at(-1).dist)} cr in four years (~22% a year) and should benefit as the CPCB IV+ and data-centre fleet leaves the two-year warranty. Management sees ~20% growth potential; Q1FY27 was +14%.` },
    { h: 'Margins and the parent are the debates', p: `Gross margin fell to 33.5% in Q1FY27 from 37.0%; one price increase in Q2 will "not recover all" the inflation. Royalty (now a standard 4%) and support services paid to Cummins Inc. rose to ₹${n0(C.relatedParty.royaltyFY26 + C.relatedParty.supportFY26)} cr in FY26 (₹${n0(C.relatedParty.royaltyFY25 + C.relatedParty.supportFY25)} cr in FY25), and about half of purchases come from group companies.` },
    { h: 'Valuation: the rule says the re-rating is too young', p: `At ₹${n0(price)} the stock trades at ${n1(trailPe)}x trailing and ${n1(fwd27)}x / ${n1(fwdNow)}x our FY27E / FY28E EPS. Its forward P/E averaged ~20x in FY22-23 and 41-49x since FY25; the since-2021 median is ${n1(OWN.med)}x. The rule gives ${peMult}x and {{dcf.tp|inr}}; our DCF (₹${n0(dcfR)}) is lower still. Only a view that FY25-27 multiples are the new normal supports today's price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): how much of the Q2 price increase sticks and whether gross margin recovers from 33.5%.',
    'Data-centre execution: hyperscaler and colocation deliveries, and any decision to localise QSK78/QSK95 engines.',
    'Appointment of a new MD by Cummins Inc. (search under way at 30-Sep-2026).',
    'Distribution growth as CPCB IV+ and data-centre gensets leave warranty; exports to the Middle East.',
    'Commodity prices (steel, pig iron, copper, aluminium) and freight.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const SAY = SA.filter(a => a.fy >= 'FY22'), DC = SG.dataCentre;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: +23% a year since FY21; FY27-29E +14-16%', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Power generation and distribution drove the growth', unit: 'Sales by business line (₹ crore, standalone)', x: SAY.map(a => a.fy), series: [{ name: 'Power Gen (domestic)', values: SAY.map(a => a.pg), fmt: 'num' }, { name: 'Distribution', values: SAY.map(a => a.dist), fmt: 'num' }, { name: 'Industrial (domestic)', values: SAY.map(a => a.ind), fmt: 'num' }, { name: 'Exports', values: SAY.map(a => a.exports), fmt: 'num' }], labels: 'none', source: 'Q4 earnings calls FY22-FY26' },
    ] },
    { pair: [
      { type: 'column', title: 'Data centres: from 23% to 40% of domestic power generation in a year', unit: 'Data centres, % of domestic Power Generation revenue', x: DC.map(d => d[0]), series: [{ name: 'Share', values: DC.map(d => d[1]), fmt: 'pct0' }], labels: 'all', source: 'Q4FY26 and Q1FY27 calls (FY26 = midpoint of the 30-35% given)' },
      { type: 'line', title: 'EBITDA margin by quarter: 18% in Q1FY27, the lowest in nine quarters', unit: 'EBITDA margin (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 14, max: 24, source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: 3.7x since FY21; FY27-29E +10-18% a year', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Royalty and support services paid to Cummins Inc. doubled', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Royalty', values: [C.relatedParty.royaltyFY25, C.relatedParty.royaltyFY26], fmt: 'num' }, { name: 'Support services', values: [C.relatedParty.supportFY25, C.relatedParty.supportFY26], fmt: 'num' }], labels: 'all', source: 'AR FY26 standalone note 41' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~20x in FY22-23, 40-50x since FY25; ${n1(OWN.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.filter(x => x[0] >= '2021-04-01').map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.filter(x => x[0] >= '2021-04-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2021: ${n1(OWN.med)}x` }, { v: OWNP.med, text: `Since Apr-2024: ${n1(OWNP.med)}x`, color: '#8a6bb8' }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; reported EPS, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, listings and press reports (May-Aug 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.powergen, P3.distribution, P3.industrialExports, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
