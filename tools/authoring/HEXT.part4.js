// HEXT report, part 4: street view and valuation (own street table and forward-multiple charts: the shared streetBlocks/
// forwardSeries helpers assume March years, so Hexaware's history comes from HEXT.mult.js). DCF, scenarios, risks in part4b.
const X = require('./HEXT.ctx');
const { D, F, V, A, b, n0, n1, n2, pc, pc1, sd, price, mv, idx, MX, epsSep28, peMult, evMult, ebitdaSep28, netCashSep28, fwdNow, peSepNow, rating, ST, tps, medTp, nPos, P, PEERS, OWN, PG, shortName, at, ASOF_TXT, epsCagrHist, epsCagrFwd } = X;
const atOurs = s => { const k = parseFloat(s.multiple); return s.method === 'P/E' && k && /CY27/.test(s.on || '') ? n0(k * F.eps[1]) : '–'; };
const FW = MX.FW, K = 1 + FW.pe / 100;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nPos} of ${ST.length} positive, median target ₹${n0(medTp)}, mostly on P/E of CY27E`,
  blocks: [
    { p: `After the Q2CY26 results (29-Jul-2026) Jefferies downgraded to Underperform (₹500) on the guidance cut and execution concerns, and Motilal Oswal cut to ₹660 (23x CY27E). The AI Day (21-Aug) turned the tone: MOSL raised to ₹720 (25x CY27E), CLSA retained ₹730 and Kotak ₹660; ICICI Securities stayed at Hold (₹580, 20x CY27E). After the CEO announcement (2-Sep) Kotak kept Buy but flagged "risks to estimates". Of the ${tps.length} targets standing on ${ASOF_TXT} (₹${n0(tps[0])}-${n0(tps.at(-1))}, median ₹${n0(medTp)}), the notes we could read disclose a method in four cases, all **P/E on CY27E** (MOSL 25x, ICICI Securities 20x; JM Financial frames the stock at ~20x CY27 consensus; Jefferies doubts ~22x can hold). We therefore value Hexaware on P/E.` },
    { exhibit: { type: 'table', title: 'How the street values the stock (latest view per broker to 30-Sep-2026)', head: ['Broker (date)', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.slice().sort((a, c) => c.tp - a.tp).map(s => [`${s.broker} (${sd(s.date)})`, s.rating || 'n.d.', n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', atOurs(s), s.thesis || '–']),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${peMult}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Steady compounder, AI story priced in; growth and margins below the street; sector de-rating applied'] },
    ], source: D.street._note + ' n.d. = not disclosed in the sources we could read.' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes, calls and filings to 30-Sep-2026' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own median)', head: ['Peer', 'P/E now', 'Median since 19-Aug-25', 'Move', 'Median since 30-Sep-21', 'Five-year move', 'EV/EBITDA now', 'EV move since 19-Aug-25'], rows: [
  ...FW.rows.map((r, i) => { const r5 = MX.F5.rows[i]; return [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), n1(r5.med), pc1(r5.move), n1(r.curEv), pc1(r.moveEv)]; }),
  { hl: true, cells: ['**Factor: median of the nine**', '', '', `**${pc1(FW.pe)}**`, '', `**${pc1(MX.F5.pe)}**`, '', `**${pc1(FW.ev)}**`] },
], source: 'Screener.in P/E and EV/EBITDA history; current multiples from asof-peers at the NSE close on 30-Sep-2026; reproduces tools/authoring/sector-factor.js --from 2025-08-19 (−16.60% P/E, −15.50% EV/EBITDA) and the five-year run (−31.30%). Hexaware is outside the PLAYBOOK IT set, so all nine count.' } };

const deriv = [
  ['1. Which history', `Two listings: the old Hexaware (₹2 shares) traded until 9-Nov-2020 (forward P/E median ${n1(MX.OLD.med)}x in 2016-20), then four years private under Baring and Carlyle. It is excluded: a different owner, a company less than half today's size (CY20 revenue ₹6,262 cr vs ₹13,430 cr in CY25), and a four-year gap. The relisting was on 19-Feb-2025; the first six months (₹632-870, a 38% range on listing flows and index inclusion; pre-IPO lock-ins ended ~Aug-2025) are skipped. Window: **19-Aug-2025 to ${ASOF_TXT}**, ${MX.HB.n} weekly closes plus the 30-Sep close`, 'A 13-month window, as for other recent listings (PLAYBOOK 7c)'],
  ['2. Its own history', `Price ÷ next calendar year's EPS (2025 dates: CY26E; 2026 dates: CY27E; both GAM). Base EPS before the Q1CY26 earn-out reversal (₹26 cr): median **${n1(MX.HB.med)}x** (25th-75th percentile ${n1(MX.HB.p25)}-${n1(MX.HB.p75)}x; range ${n1(MX.HB.min)}-${n1(MX.HB.max)}x; ${n1(MX.byYear(2025).med)}x in Aug-Dec 2025, ${n1(MX.byYear(2026).med)}x in 2026). Reported EPS: ${n1(MX.HR.med)}x. Trough test: CY26E-28E EPS are all above the prior three-year peak, so none excluded. ${n1(fwdNow)}x on our CY27E today`, `Starting point: ${n1(MX.HB.med)}x`],
  ['3. Sector factor, same window', `The nine IT peers' trailing P/E on ${ASOF_TXT} vs their own median since 19-Aug-2025: ${FW.rows.map(r => `${shortName(r.s)} ${pc1(r.move)}`).join(', ')}: median **${pc1(FW.pe)}**`, `${n1(MX.HB.med)}x × ${K.toFixed(3)} = ${n1(MX.HB.med * K)}x → **${peMult}x** (nearest half-turn)`],
  ['4. Regime break', `The Feb-2026 AI sell-off and weak Q4CY25 took the stock from ₹706 to ₹411 in six weeks. The base keeps the rule as written; the post-break window (from 13-Feb-2026: own ${n1(MX.HBRK.med)}x × (1 ${pc1(MX.FBRK.pe)})) gives ${MX.SENS[4].m}x`, 'Sensitivity only'],
  ['5. Growth (test, not in the base)', `EPS grew ${n1(epsCagrHist)}% a year in CY22-25; we forecast ${n1(epsCagrFwd)}% for CY25-28E. The street's 20-25x CY27E implies a re-rating we do not add (§7c: no growth uplift)`, `${peMult}x Sep-28E = ${n1(peMult * epsSep28 / F.eps[1])}x our CY27E`],
  ['6. Peers', `Trailing P/E at the close: TCS ${n1(P.TCS.pe)}x, Infosys ${n1(P.INFY.pe)}x, HCLTech ${n1(P.HCLTECH.pe)}x, LTM ${n1(P.LTM.pe)}x, Mphasis ${n1(P.MPHASIS.pe)}x, Coforge ${n1(P.COFORGE.pe)}x, Persistent ${n1(P.PERSISTENT.pe)}x; Hexaware ${n1(OWN.pe)}x`, 'Hexaware sits with LTM and Mphasis, below the fast growers'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E EPS gives {{dcf.tp|inr}}`,
  blocks: [
    { p: `**Basis.** Hexaware's year ends in December, so the 12-month target (30-Sep-2027) is set on the earnings the market will look at then: the twelve months Oct-2027 to Sep-2028 = **¼ CY27E + ¾ CY28E** EPS = ₹${n2(epsSep28)} (PLAYBOOK §7c). The multiple is derived, not picked: Hexaware's own one-year-forward P/E median since six months after the relisting, times the IT sector's move over the same window. At ₹${n0(price)} the stock trades at ${n1(peSepNow)}x Sep-28E EPS.` },
    { exhibit: { type: 'table', title: `Deriving the target multiple: ${peMult}x`, head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: deriv, source: `Screener.in prices to ${ASOF_TXT}; GAM EPS; HEXT.mult.js; tools/authoring/sector-factor.js` } },
    factorTable,
    { pair: [
      { type: 'line', title: `One-year-forward P/E since 19-Aug-2025: median ${n1(MX.HB.med)}x, our ${peMult}x`, unit: 'Price ÷ next calendar year\'s EPS (x)', x: MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: Math.round(MX.HB.med * 10) / 10, text: `Median ${n1(MX.HB.med)}x` }, { v: peMult, text: `Our ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; GAM CY26-27E EPS (before the Q1CY26 earn-out reversal)' },
      { type: 'line', title: `One-year-forward EV/EBITDA: median ${n1(MX.HEV.med)}x, our ${evMult}x`, unit: 'EV ÷ next calendar year\'s EBITDA (x)', x: MX.chartEv.map(r => r[0]), series: [{ name: 'Forward EV/EBITDA', values: MX.chartEv.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: Math.round(MX.HEV.med * 10) / 10, text: `Median ${n1(MX.HEV.med)}x` }, { v: evMult, text: `Our ${evMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; leases, earn-outs and cash from the latest December balance sheet; GAM CY26-27E EBITDA' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks (never weighted)', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `EPS Sep-28E ₹${n2(epsSep28)}`, `${peMult}x (bull ${MX.MULT.pe.bull}x, bear ${MX.MULT.pe.bear}x)`, `**{{dcf.blend.methods.${idx('pe')}.value|num}}**`, '–', `{{scen.bull.blend.methods.${idx('pe')}.value|num}}`, `{{scen.bear.blend.methods.${idx('pe')}.value|num}}`],
      ['EV/EBITDA', 'Cross-check', `EBITDA Sep-28E ₹${n0(ebitdaSep28)} cr + net treasury ₹${n0(netCashSep28)} cr`, `${evMult}x (bull ${MX.MULT.ev.bull}x, bear ${MX.MULT.ev.bear}x)`, `{{dcf.blend.methods.${idx('ev')}.value|num}}`, pc(mv('ev').vsTarget), `{{scen.bull.blend.methods.${idx('ev')}.value|num}}`, `{{scen.bear.blend.methods.${idx('ev')}.value|num}}`],
      ['DCF', 'Cross-check', `FCFF CY27-41E, Ke ${n1(V.ke)}%, g ${V.terminalGrowth}%`, '–', `{{dcf.blend.methods.${idx('dcf')}.value|num}}`, pc(mv('dcf').vsTarget), `{{scen.bull.blend.methods.${idx('dcf')}.value|num}}`, `{{scen.bear.blend.methods.${idx('dcf')}.value|num}}`],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks say.** EV/EBITDA (${evMult}x = Hexaware's own ${n1(MX.HEV.med)}x forward median × (1 ${pc1(FW.ev)})) gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% above the P/E value: it is not hit by the hedge losses and earn-out unwinding below EBITDA. The DCF (₹${n0(mv('dcf').value)}, ${Math.abs(Math.round(mv('dcf').vsTarget))}% above) says the cash flows of an asset-light firm growing ~9% in rupees with a 12.5% cost of equity support a little more than today's price; it is sensitive to the 5% terminal growth (see the grid). None of the three points to the 20-25x CY27E the street uses.` },
    { exhibit: { type: 'table', title: `Multiple sensitivities on our Sep-28E EPS (₹${n2(epsSep28)})`, head: ['Case', 'Arithmetic', 'Multiple', 'Value (₹)', 'vs CMP'], wide: [0], rows: MX.SENS.map((s, i) => { const v = at(s.m), row = [s.k, `${n1(s.med)}x × ${(1 + s.f / 100).toFixed(3)}`, `${s.m}x`, n0(v), pc1((v / price - 1) * 100)]; return i === 0 ? { hl: true, cells: row.map(c => `**${c}**`) } : row; })
      .concat([['Street multiples on our CY27E EPS: 20x (ICICI Securities) / 25x (Motilal Oswal)', `20x / 25x × ₹${n2(F.eps[1])}`, '–', `${n0(20 * F.eps[1])} / ${n0(25 * F.eps[1])}`, `${pc1((20 * F.eps[1] / price - 1) * 100)} / ${pc1((25 * F.eps[1] / price - 1) * 100)}`]]), source: 'HEXT.mult.js; sector-factor.js; GAM Research. Values rounded to ₹10.' } },
    ...require('./HEXT.part4b').valuationTail,
  ],
};

module.exports = { street, valuation, ...require('./HEXT.part4b') };
