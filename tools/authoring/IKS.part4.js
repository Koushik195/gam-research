// IKS report, part 4: street view and valuation (own street table and forward-multiple charts from IKS.mult.js, which handles
// the short post-listing history and the pre/post-deal EPS basis). DCF detail, scenarios, peers, risks in part4b.
const X = require('./IKS.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, sd, price, mv, idx, MX, epsSep28, peMult, evMult, ebitdaSep28, netCashSep28, fwdNow, peSepNow, rating, ST, tps, medTp, medAll, nPos, P, shortName, ASOF_TXT, epsCagrHist, epsCagrFwd } = X;
const atOurs = s => { const k = parseFloat(s.multiple); return s.method === 'P/E' && k && /FY28/.test(s.on || '') ? n0(k * F.eps[1]) : '–'; };
const FW = MX.FW, K = 1 + FW.pe / 100, s = key => MX.SENS.find(r => r.k.startsWith(key));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: all ${nPos} brokers we found are positive; the three post-deal targets have a median of ₹${n0(medTp)}, on 32-34x FY28E`,
  blocks: [
    { p: `Every broker note we could find is a Buy. After the TruBridge deal and the Q1 results, ICICI Direct (₹2,110, 32x FY28E, 7-Sep-2026; a "conviction pick"), Motilal Oswal (₹2,075, 34x FY28E, 6-Aug-2026) and Aditya Birla Money (₹2,080, method not disclosed) all stayed positive: median ₹${n0(medTp)}, ${pc1((medTp / price - 1) * 100)} from ₹${n0(price)}. Including three pre-deal notes (Nov-Dec 2025, ~₹2,000-2,020) the median is ₹${n0(medAll)}. Both brokers that disclose a method use P/E on FY28E, so P/E is our primary method too. The street's multiples (32-34x) are close to IKS's own history before the Feb-2026 sell-off; they do not apply the de-rating that the whole IT sector has suffered since mid-2025.` },
    { exhibit: { type: 'table', title: 'How the street values the stock (latest view per broker to 30-Sep-2026)', head: ['Broker (date)', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.slice().sort((a, c) => c.date.localeCompare(a.date)).map(x => [`${x.broker} (${sd(x.date)})${x.postDeal ? '' : ' — pre-deal'}`, x.rating || 'n.d.', n0(x.tp), x.method || 'n.d.', x.multiple || '–', x.on || '–', atOurs(x), x.thesis || '–']),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${peMult}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Excellent operator, bigger and harder deal, priced at the street\'s multiple rather than the sector\'s'] },
    ], source: D.street._note + ' n.d. = not disclosed in the sources we could read. "At our EPS" applies the broker\'s multiple to our FY28E EPS.' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes, calls and filings to 30-Sep-2026; GAM' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own median)', head: ['Peer', 'P/E now', 'Median since 19-Jun-25', 'Move', 'Five-year median', 'Five-year move', 'EV/EBITDA now', 'EV move since 19-Jun-25'], rows: [
  ...FW.rows.map((r, i) => { const r5 = MX.F5.rows[i]; return [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), n1(r5.med), pc1(r5.move), n1(r.curEv), pc1(r.moveEv)]; }),
  { hl: true, cells: ['**IT factor: median of the nine**', '', '', `**${pc1(FW.pe)}**`, '', `**${pc1(MX.F5.pe)}**`, '', `**${pc1(FW.ev)}**`] },
  ...MX.FHC.rows.map(r => [`${shortName(r.s)} (healthcare/BPM, sensitivity)`, n1(r.cur), n1(r.med), pc1(r.move), '–', '–', n1(r.curEv), pc1(r.moveEv)]),
  { hl: true, cells: ['**Healthcare/BPM factor (sensitivity)**', '', '', `**${pc1(MX.FHC.pe)}**`, '', '–', '', `**${pc1(MX.FHC.ev)}**`] },
], source: 'Screener.in P/E and EV/EBITDA history; current multiples from asof-peers at the NSE close on 30-Sep-2026; reproduces tools/authoring/sector-factor.js --from 2025-06-19 (−22.30% P/E, −22.60% EV/EBITDA) and --from 2021-09-30 (−31.30%). Sagility listed in Nov-2024.' } };

const deriv = [
  ['1. Which history', `IKS listed on 19-Dec-2024. The first six months traded at ${n0(MX.IPO.min)}-${n0(MX.IPO.max)}x forward earnings (median ${n1(MX.IPO.med)}x) on listing flows; the six-month lock-in on pre-IPO shares ended on 18-Jun-2025 and a ~₹500 cr block cleared the next day. Our window starts on **19-Jun-2025** (first weekly close 20-Jun-2025): ${MX.HB.n} weekly points to ${ASOF_TXT}.`, 'Post-listing points only'],
  ['2. Its own history', `Price ÷ next fiscal year's EPS. Before the TruBridge announcement (23-Apr-2026) we use IKS standalone EPS before deal costs (FY27E ₹${MX.saEps[2027]}, FY28E ₹${MX.saEps[2028]}), which is what the market was pricing; after it, our consolidated FY28E (₹${n2(F.eps[1])}). Median **${n1(MX.HB.med)}x** (25th-75th percentile ${n1(MX.HB.p25)}-${n1(MX.HB.p75)}x; ${n1(MX.preDeal.med)}x before the deal, ${n1(MX.postDeal.med)}x after). No trough years (forward EPS always above half the prior three-year peak).`, `${n1(MX.HB.med)}x`],
  ['3. Sector factor, same window', `The nine IT peers' trailing P/E on ${ASOF_TXT} vs their own median since 19-Jun-2025: ${FW.rows.map(r => `${shortName(r.s)} ${pc1(r.move)}`).join(', ')}: median **${pc1(FW.pe)}**. IKS is not in the set, so the full set's median applies (OFSS/Hexaware precedent).`, `${n1(MX.HB.med)}x × ${n2(K)} = ${n1(MX.HB.med * K)}x → **${peMult}x**`],
  ['4. Which peers', `IKS is healthcare outsourcing, not classic IT services. The listed Indian healthcare/BPM names brokers compare it with (Firstsource, eClerx, Sagility) moved ${pc1(MX.FHC.pe)} over the same window — the same as the IT set — so the choice does not change the base (${s('Healthcare').m}x). We keep the house IT set.`, 'No change'],
  ['5. Regime breaks', `Two breaks inside the window: the Feb-2026 IT/AI sell-off (IKS −17% in three weeks) and the TruBridge deal (Apr-2026). Per our 1-Dec rule the base keeps the window as written; the post-break windows are rows: from 13-Feb-2026 (own ${n1(MX.HBRK.med)}x, factor ${pc1(MX.FBRK.pe)}) ${s('Post-break').m}x; from 24-Apr-2026 (own ${n1(MX.HDEAL.med)}x, factor ${pc1(MX.FDEAL.pe)}) ${s('Post-deal').m}x.`, s('Post-break').m === s('Post-deal').m ? `${s('Post-break').m}x in both (rows)` : `${s('Post-break').m}-${s('Post-deal').m}x (rows)`],
  ['6. Growth (test, not in the base)', `EPS grew ${n1(epsCagrHist)}% a year in FY23-26; we forecast ${n1(epsCagrFwd)}% for FY26-29E (helped by TruBridge). The street's 32-34x implies IKS escapes the sector's de-rating; we do not add a growth uplift (house rule).`, 'None'],
  ['7. Peers today', `Trailing P/E at the close: TCS ${n1(P.TCS.pe)}x, Infosys ${n1(P.INFY.pe)}x, HCLTech ${n1(P.HCLTECH.pe)}x, Persistent ${n1(P.PERSISTENT.pe)}x, Coforge ${n1(P.COFORGE.pe)}x; Firstsource ${n1(P.FSL.pe)}x, eClerx ${n1(P.ECLERX.pe)}x, Sagility ${n1(P.SAGILITY.pe)}x; IKS ${n1(X.OWN.pe)}x on the last four quarters.`, 'IKS already at the top of the range'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E EPS gives {{dcf.tp|inr}}`,
  blocks: [
    { p: `**Basis.** The 12-month target (30-Sep-2027) is set on the earnings the market will look at then: Oct-2027 to Sep-2028 = **½ FY28E + ½ FY29E = ₹${n2(epsSep28)}**. At ₹${n0(price)} the stock trades at ${n1(fwdNow)}x our FY28E and ${n1(peSepNow)}x Sep-28E EPS. **Multiple.** IKS's own forward P/E since six months after listing (median ${n1(MX.HB.med)}x) × the IT sector's move over the same window (${pc1(FW.pe)}) = ${n1(MX.HB.med * K)}x, rounded to **${peMult}x**. **Target** ${peMult}x × ₹${n2(epsSep28)} = **{{dcf.tp|inr}}** ({{dcf.upside|chg}}): ${rating}.` },
    { exhibit: { type: 'table', title: `Deriving the target multiple: ${peMult}x`, head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: deriv, source: `Screener.in prices to ${ASOF_TXT} (30-Sep close ₹${n0(price)}); GAM EPS; IKS.mult.js` } },
    factorTable,
    { pair: [
      { type: 'line', title: `One-year-forward P/E since 19-Jun-2025: median ${n1(MX.HB.med)}x, our ${peMult}x`, unit: 'Price ÷ next fiscal year\'s EPS (x)', x: MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MX.HB.med, text: `Median ${n1(MX.HB.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM EPS (standalone before 23-Apr-2026, consolidated after)' },
      { type: 'line', title: `One-year-forward EV/EBITDA: median ${n1(MX.HEV.med)}x, our ${evMult}x`, unit: 'EV ÷ next fiscal year\'s EBITDA (x)', x: MX.chartEv.map(r => r[0]), series: [{ name: 'Forward EV/EBITDA', values: MX.chartEv.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MX.HEV.med, text: `Median ${n1(MX.HEV.med)}x` }, { v: evMult, text: `Our ${evMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; TruBridge EV added from 23-Apr-2026; GAM EBITDA' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks (never weighted)', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `EPS Sep-28E ₹${n2(epsSep28)}`, `${peMult}x (bull ${MX.MULT.pe.bull}x, bear ${MX.MULT.pe.bear}x)`, `**{{dcf.blend.methods.${idx('pe')}.value|num}}**`, '–', `{{scen.bull.blend.methods.${idx('pe')}.value|num}}`, `{{scen.bear.blend.methods.${idx('pe')}.value|num}}`],
      ['EV/EBITDA', 'Cross-check', `EBITDA Sep-28E ₹${n0(ebitdaSep28)} cr − net debt ₹${n0(-netCashSep28)} cr`, `${evMult}x (bull ${MX.MULT.ev.bull}x, bear ${MX.MULT.ev.bear}x)`, `{{dcf.blend.methods.${idx('ev')}.value|num}}`, pc(mv('ev').vsTarget), `{{scen.bull.blend.methods.${idx('ev')}.value|num}}`, `{{scen.bear.blend.methods.${idx('ev')}.value|num}}`],
      ['DCF', 'Cross-check', `FCFF FY28-42E, Ke ${n1(V.ke)}%, g ${V.terminalGrowth}%`, '–', `{{dcf.blend.methods.${idx('dcf')}.value|num}}`, pc(mv('dcf').vsTarget), `{{scen.bull.blend.methods.${idx('dcf')}.value|num}}`, `{{scen.bear.blend.methods.${idx('dcf')}.value|num}}`],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks say.** EV/EBITDA (${evMult}x = IKS's own ${n1(MX.HEV.med)}x forward median × (1 ${pc1(FW.ev)})) gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% above the target, but it flatters: most of that history is a debt-free IKS earning ~35% margins, and the group now carries TruBridge's ~25% margins and ~₹${n0(-netCashSep28)} cr of net debt. The DCF (₹${n0(mv('dcf').value)}, ${Math.abs(Math.round(mv('dcf').vsTarget))}% below) says that at a 12.5% cost of equity the cash flows do not yet justify today's price; it would need the margin to stay above ~33% for 15 years or a lower discount rate (a debt-weighted ~11.5% adds ~₹280). Neither changes the target; together they bracket it.` },
    { exhibit: { type: 'table', title: `Multiple sensitivities on our Sep-28E EPS (₹${n2(epsSep28)})`, head: ['Case', 'Arithmetic', 'Multiple', 'Value (₹)', 'vs CMP'], wide: [0], rows: MX.SENS.map(r => [r.k, `${n1(r.med)}x × (1 ${pc1(r.f)})`, `${r.m}x`, n0(r.m * epsSep28), pc1((r.m * epsSep28 / price - 1) * 100)])
      .concat([['Street multiples on our FY28E EPS: 32x (ICICI Direct) / 34x (Motilal Oswal)', `32x / 34x × ₹${n2(F.eps[1])}`, '–', `${n0(32 * F.eps[1])} / ${n0(34 * F.eps[1])}`, `${pc1((32 * F.eps[1] / price - 1) * 100)} / ${pc1((34 * F.eps[1] / price - 1) * 100)}`]]), source: 'IKS.mult.js; GAM' } },
    ...require('./IKS.part4b').valuationTail,
  ],
};

module.exports = { street, valuation, ...require('./IKS.part4b') };
