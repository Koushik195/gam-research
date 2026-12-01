// VBL report, part 6: street view and valuation (own street table and forward-multiple charts: the shared streetBlocks/
// forwardSeries helpers assume March years, so VBL's history comes from VBL.mult.js).
const X = require('./VBL.ctx');
const { D, F, V, A, AS, b, n0, n1, n2, pc, pc1, price, mv, X: MX, epsSep28, peMult, evMult, ebitdaSep28, netCashSep28, fwdNow, peSepNow, rating, ST, medTp, nBuy, P, MOVE, PEERS, shortName, shares, ASOF_TXT } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const atOurs = s => { const k = parseFloat(s.multiple); if (s.method !== 'P/E' || !k) return '–'; const e = /Jun-28/.test(s.on) ? F.eps[1] * 0.5 + F.eps[2] * 0.5 : /CY27|Dec-27/.test(s.on) ? F.eps[1] : null; return e ? n0(k * e) : '–'; };
const idx = k => V.blend.methods.findIndex(m => m.key === k);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${ST.length} positive, median target ₹${n0(medTp)}`,
  blocks: [
    { p: `After the Q2CY26 results (28-Jul-2026) most brokers kept Buy but cut targets: Emkay to ₹525 (from ₹620; multiple cut 11% for repeated weather hits), Motilal Oswal to ₹560 (from ₹600), Axis to ₹530 (from ₹630); ICICI Securities stayed at Hold (₹450) on competitive intensity. Kotak upgraded to Buy (₹530) on 10-Sep-2026 after the stock fell 25% from mid-June. Of the 16 targets standing on ${ASOF_TXT} (₹450-629, median ₹${n0(medTp)}), six notes disclose a method: four use **P/E** (Motilal Oswal 45x CY27E, Emkay 40x Jun-28E, JM Financial and Elara on CY27E/Dec-27E) and two a DCF (ICICI Securities, Ambit). We therefore value VBL on P/E.` },
    { exhibit: { type: 'table', title: 'How the street values the stock (latest note per broker to 30-Sep-2026)', head: ['Broker (date)', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.slice().sort((a, c) => c.tp - a.tp).map(s => [`${s.broker} (${sd(s.date)})`, s.rating || '–', n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', atOurs(s), (s.ratingNote ? s.ratingNote + '. ' : '') + (s.methodNote ? s.methodNote + '. ' : '') + (s.thesis || '–')]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${peMult}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Great franchise; weaker pricing, heavier capital, no forex gains in our EPS; FMCG de-rating applied'] },
    ], source: 'Broker notes (MOSL, Emkay, Kotak PDFs; ICICI Securities, JM Financial, Elara, Ambit earlier 2026 notes for methods); Trendlyne listings; Business Today round-ups 29-Jul and 2-Sep-2026. n.d. = not disclosed in the sources we could read' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes, calls and filings to 30-Sep-2026' } },
  ],
};

const deriv = [
  ['1. Its own history', `One-year-forward P/E (price ÷ next calendar year's EPS), weekly, 1-Apr-2021 to ${ASOF_TXT}: median **${n1(MX.HPE.med)}x** (25th-75th percentile ${n1(MX.HPE.p25)}-${n1(MX.HPE.p75)}x; ${n1(MX.byYear(2021).med)}x in 2021, ${n1(MX.byYear(2024).med)}x in 2024, ${n1(MX.byYear(2026).med)}x in 2026). No trough years (EPS rose every year). ${n1(fwdNow)}x on our CY27E today`, `Starting point: ${n1(MX.HPE.med)}x`],
  ['2. Sector move', `FMCG set (HUL, ITC, Britannia, Dabur, Marico, Godrej Consumer, Colgate, Tata Consumer, Emami, P&G Hygiene, Gillette) at the 30-Sep-2026 close vs their five-year median P/E: median **−28.3%** (VBL is outside the set, so all eleven count; sector-factor.js)`, `${n1(MX.HPE.med)}x × 0.717 = ${n1(MX.HPE.med * 0.717)}x → **${peMult}x** (nearest half-turn)`],
  ['3. Exceptional items', 'VBL reports none; Screener\'s "exceptional" column is under 3% of PBT in the years used. CY25 EPS before the ₹228 cr forex gain: median unchanged at ' + n1(MX.sens.exForex.med) + 'x', 'No adjustment (sensitivity below)'],
  ['4. Growth (not in the base)', `EPS grew ${Math.round(X.epsCagrHist)}% a year in CY21-25; we forecast ${Math.round(X.epsCagrFwd)}% for CY25-28E. The street's 40-45x implies a premium we do not add (§7c: no growth uplift)`, 'Sensitivity only'],
  ['5. Peers', `Trailing P/E at the close: HUL ${n1(P.HINDUNILVR.pe)}x, Nestle ${n1(P.NESTLEIND.pe)}x, Britannia ${n1(P.BRITANNIA.pe)}x, Tata Consumer ${n1(P.TATACONSUM.pe)}x, United Spirits ${n1(P.UNITDSPR.pe)}x; VBL ${n1(P.VBL.pe)}x`, `${peMult}x Sep-28E = ${n1(peMult * epsSep28 / F.eps[0])}x our CY26E: in line with HUL and Britannia`],
  ['6. Returns', `ROE ${n1(A.roe[b])}% and ROCE ~20% in CY25 against an ${n1(V.ke)}% cost of equity`, 'Supports a premium to the market, not a re-rating'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E EPS gives {{dcf.tp|inr}}`,
  blocks: [
    { p: `**Basis.** VBL's year ends in December, so the 12-month target (30-Sep-2027) is set on the earnings the market will look at then: the twelve months Oct-2027 to Sep-2028 = **¼ CY27E + ¾ CY28E** EPS = ₹${n2(epsSep28)} (PLAYBOOK §7c). The multiple is derived, not picked: VBL's own one-year-forward P/E median since Apr-2021 times the FMCG sector's move. At ₹${n0(price)} the stock trades at ${n1(peSepNow)}x Sep-28E EPS.` },
    { exhibit: { type: 'table', title: `Deriving the target multiple: ${peMult}x`, head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: deriv, source: `Screener.in prices and P/E series to ${ASOF_TXT}; reported EPS; GAM estimates; tools/authoring/sector-factor.js` } },
    { pair: [
      { type: 'line', title: `One-year-forward P/E since Apr-2021: median ${n1(MX.HPE.med)}x, our ${peMult}x`, unit: 'Price ÷ next calendar year\'s EPS (x)', x: MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: Math.round(MX.HPE.med * 10) / 10, text: `Median ${n1(MX.HPE.med)}x` }, { v: peMult, text: `Our ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS (CY24 on weighted shares); GAM CY26-27E' },
      { type: 'line', title: `One-year-forward EV/EBITDA: median ${n1(MX.HEV.med)}x, our ${evMult}x`, unit: 'EV ÷ next calendar year\'s EBITDA (x)', x: MX.chartEv.map(r => r[0]), series: [{ name: 'Forward EV/EBITDA', values: MX.chartEv.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: Math.round(MX.HEV.med * 10) / 10, text: `Median ${n1(MX.HEV.med)}x` }, { v: evMult, text: `Our ${evMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; net debt from the latest Dec balance sheet; GAM CY26-27E' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks (never weighted)', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `EPS Sep-28E ₹${n2(epsSep28)}`, `${peMult}x (bull ${MX.MULT.pe.bull}x, bear ${MX.MULT.pe.bear}x)`, `**{{dcf.blend.methods.${idx('pe')}.value|num}}**`, '–', `{{scen.bull.blend.methods.${idx('pe')}.value|num}}`, `{{scen.bear.blend.methods.${idx('pe')}.value|num}}`],
      ['EV/EBITDA', 'Cross-check', `EBITDA Sep-28E ₹${n0(ebitdaSep28)} cr + net cash ₹${n0(netCashSep28)} cr`, `${evMult}x (bull ${MX.MULT.ev.bull}x, bear ${MX.MULT.ev.bear}x)`, `{{dcf.blend.methods.${idx('ev')}.value|num}}`, pc(mv('ev').vsTarget), `{{scen.bull.blend.methods.${idx('ev')}.value|num}}`, `{{scen.bear.blend.methods.${idx('ev')}.value|num}}`],
      ['DCF', 'Cross-check', `FCFF CY27-41E, Ke ${n1(V.ke)}%, g ${V.terminalGrowth}%`, '–', `{{dcf.blend.methods.${idx('dcf')}.value|num}}`, pc(mv('dcf').vsTarget), `{{scen.bull.blend.methods.${idx('dcf')}.value|num}}`, `{{scen.bear.blend.methods.${idx('dcf')}.value|num}}`],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks say.** EV/EBITDA (${evMult}x = VBL's own ${n1(MX.HEV.med)}x forward median × (1 − 27.9%)) gives ₹${n0(mv('ev').value)}, close to the P/E target. The DCF (₹${n0(mv('dcf').value)}) is far lower: at an ${n1(V.ke)}% cost of equity, 6% terminal growth and capex still ~5.5% of revenue in year 15, the cash flows of a capital-hungry bottler support only ~60% of today's price. VBL has always looked expensive on a DCF; the market pays for the length of its growth runway.` },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple derivation (base case EPS)', head: ['Variant', 'Multiple', 'Value (₹)', 'vs CMP'], rows: [
      ['Base: own median since Apr-2021 × FMCG move (−28.3%)', `${peMult}x`, n0(peMult * epsSep28), pc((peMult * epsSep28 / price - 1) * 100)],
      ['Alcobev set move instead (UNITDSPR, UBL, RADICO: −14.4%)', `${MX.ALT.alcoPe}x`, n0(MX.ALT.alcoPe * epsSep28), pc((MX.ALT.alcoPe * epsSep28 / price - 1) * 100)],
      ['No sector move (own median only)', `${MX.ALT.noMove}x`, n0(MX.ALT.noMove * epsSep28), pc((MX.ALT.noMove * epsSep28 / price - 1) * 100)],
      ['CY25 EPS before the forex gain', `${MX.ALT.exForex}x`, n0(MX.ALT.exForex * epsSep28), pc((MX.ALT.exForex * epsSep28 / price - 1) * 100)],
      ['Screener\'s CY24 EPS (year-end shares)', `${MX.ALT.screenerEps}x`, n0(MX.ALT.screenerEps * epsSep28), pc((MX.ALT.screenerEps * epsSep28 / price - 1) * 100)],
      ['Own median over the last 12 months × FMCG move', `${MX.ALT.last12m}x`, n0(MX.ALT.last12m * epsSep28), pc((MX.ALT.last12m * epsSep28 / price - 1) * 100)],
      ['VBL\'s own trailing P/E move vs its five-year median (not used; §7c)', n1(MX.HPE.med * (1 + MOVE.VBL / 100)) + 'x', n0(MX.HPE.med * (1 + MOVE.VBL / 100) * epsSep28), pc((MX.HPE.med * (1 + MOVE.VBL / 100) * epsSep28 / price - 1) * 100)],
      ['Street multiples on our EPS: 40x Jun-28E (Emkay) / 45x CY27E (MOSL)', '40x / 45x', `${n0(40 * (F.eps[1] + F.eps[2]) / 2)} / ${n0(45 * F.eps[1])}`, `${pc((40 * (F.eps[1] + F.eps[2]) / 2 / price - 1) * 100)} / ${pc((45 * F.eps[1] / price - 1) * 100)}`],
    ], source: 'VBL.mult.js; sector-factor.js; GAM Research' } },
    ...require('./VBL.part6b'),
  ],
};

module.exports = { street, valuation };
