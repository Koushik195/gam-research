// Carborundum Universal report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, segments, overseas, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in CARBORUNIV.ctx.js / ctx2.js. Forecast and valuation figures are live tokens.
const X = require('./CARBORUNIV.ctx');
const { F, V, A, n0, n1, SA, SQ, QL, b, price, OWN, OWNP, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, fwd27, trailPe, fwdCore, mv, epsCoreB, sotp } = X;
const P2 = require('./CARBORUNIV.part2'), P3 = require('./CARBORUNIV.part3'), P4 = require('./CARBORUNIV.part4'), P5 = require('./CARBORUNIV.part5'), P6 = require('./CARBORUNIV.part6');
const peMult = MULT.base;
const yrs = SA.map(a => a.fy);

const cover = {
  headline: 'Carborundum Universal: a good Indian materials business, an expensive overseas tail being cut, and a price that already pays for the recovery. Initiate at HOLD',
  lead: `Carborundum Universal (CUMI, Murugappa group) makes abrasives, technical ceramics and the fused minerals (alumina, silicon carbide) both are made from. Its India business grew profit 29% in FY26, but losses and write-downs overseas (VAW Russia under US sanctions, Rhodius and Awuko in Germany, Foskor Zirconia in South Africa) cut consolidated EPS from ₹${n1(A.eps[b - 2])} (FY24) to ₹${n1(A.eps[b])} (FY26; ₹${n1(epsCoreB)} before exceptional items). Two of those units are now being closed and management guides ~15% underlying sales growth in FY27, with Ceramics +23-25%. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The street values CUMI on **P/E** (PL: segment P/Es on Mar-28E EPS; Hold, ₹${n0(medTp)}). Applying **${peMult}x** (CUMI's ${n1(OWN.med)}x forward-P/E median since Apr-2021 on EPS before exceptional items, adjusted ${sector5 >= 0 ? '+' : '−'}${Math.abs(sector5).toFixed(1)}% for the peers' de-rating) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flags: the stock rose ~66% from its Mar-2026 low and the result sits just above the SELL line; the DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) is far lower. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'India is the good business', p: `Standalone sales ₹3,024 cr and profit ₹416 cr in FY26; standalone sales +21% in Q1FY27 with all three segments up 15-33%. Ceramics (metallised cylinders, engineered and wear ceramics) earned ${Math.round(SA.at(-1).cePbit / (SA.at(-1).abPbit + SA.at(-1).cePbit + SA.at(-1).emPbit) * 100)}% of FY26 segment profit on a 20% margin.` },
    { h: 'Overseas has been the problem', p: `Exceptional charges of ₹104 cr (FY25, VAW) and ₹135 cr (FY26, Awuko and Foskor); Rhodius lost ~₹45 cr in FY26; VAW's sales fell 35% in roubles after sanctions. Consolidated Abrasives PBIT margin was 4.3% in FY26 against ~15% in India.` },
    { h: 'FY27 should be the turn', p: `With Awuko and Foskor gone after Q1, guidance implies Abrasives at 9.5-10% and Electrominerals at 9-9.5% PBIT margins. We are more cautious (8% each in FY27E) after Q1's oil-led cost push; EPS still rises to ₹${n1(F.eps[0])} in FY27E and ₹${n1(F.eps[1])} in FY28E.` },
    { h: 'Valuation: the recovery is in the price', p: `At ₹${n0(price)} CUMI trades at ${n1(fwd27)}x FY27E and ${n1(fwdNow)}x FY28E EPS (${n1(trailPe)}x trailing reported). Our ${peMult}x on Sep-28E gives {{dcf.tp|inr}}; PL's segment multiples on our EPS give ₹${n0(sotp)}. A HOLD, close to the SELL line.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): first quarter without Awuko and Foskor trading; Abrasives margin after the oil-led cost push.',
    'Completion of the Awuko winding-up and the Foskor exit (management: "in a quarter or so"); any further charge.',
    'Ceramics: delivery on the raised 23-25% growth guidance; first orders for AMB/DBC substrates and semiconductor-equipment parts (revenue from FY28).',
    'VAW Russia: sanctions, rouble and any further impairment of its ₹1,191 cr of assets.',
    'Rhodius: return to profit (guided: small loss in FY27).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const segPbitShare = SA.map(a => Math.round(a.cePbit / (a.abPbit + a.cePbit + a.emPbit) * 100));
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Segment revenue: Abrasives largest, Ceramics fastest', unit: '₹ crore (consolidated)', x: yrs, series: [{ name: 'Abrasives', values: SA.map(a => Math.round(a.abRev)), fmt: 'num' }, { name: 'Ceramics', values: SA.map(a => Math.round(a.ceRev)), fmt: 'num' }, { name: 'Electrominerals', values: SA.map(a => Math.round(a.emRev)), fmt: 'num' }], labels: 'none', source: 'Annual reports FY22, FY24, FY26 (segment tables)' },
      { type: 'line', title: 'Segment PBIT margins: Abrasives and EMD collapsed overseas', unit: 'Segment result ÷ revenue (%)', x: yrs, series: [{ name: 'Abrasives', values: SA.map(a => a.abMargin), fmt: 'pct' }, { name: 'Ceramics', values: SA.map(a => a.ceMargin), fmt: 'pct' }, { name: 'Electrominerals', values: SA.map(a => a.emMargin), fmt: 'pct' }], labels: 'last', min: 0, max: 30, source: 'Annual reports FY22, FY24, FY26' },
    ] },
    { pair: [
      { type: 'column', title: `Ceramics' share of segment profit: ${segPbitShare.at(-1)}% in FY26`, unit: '% of the three segments\' PBIT', x: yrs, series: [{ name: 'Ceramics share', values: segPbitShare, fmt: 'pct0' }], labels: 'all', source: 'Annual reports; GAM Research' },
      { type: 'line', title: 'Quarterly EBITDA margin: 9-16% since FY25', unit: 'EBITDA margin (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct0' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: reported vs before exceptional items', unit: '₹ per share', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Reported', values: [2021, 2022, 2023, 2024, 2025, 2026].map(y => X.epsRep[y]), fmt: 'n1' }, { name: 'Before exceptional items', values: [2021, 2022, 2023, 2024, 2025, 2026].map(y => Math.round(X.epsCore[y] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; PL (FY25-26 adjusted PAT); GAM Research' },
      { type: 'column', title: 'Our EPS: recovery to ₹33 by FY29E', unit: 'EPS (₹)', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [A.eps[b], ...F.eps], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${Math.round(fwdNow)}x on FY28E now; ${n1(OWN.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS before exceptional items (x)', x: fwdCore.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdCore.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (every fifth week); EPS before exceptional items, GAM estimates FY27-29E' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street (Aug-2026)`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'PL Q1FY27 note (10-Aug-2026); the only target with a disclosed method found for May-Sep 2026' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.abrasives, P3.ceramics, P3.emd, P3.overseas, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
