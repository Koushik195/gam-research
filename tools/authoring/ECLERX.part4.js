// ECLERX report, part 4: street view and valuation (own five-year forward-P/E history from ECLERX.mult.js; IT set factor;
// the regime-break and borrowed-set flags). Scenarios, DCF detail, peers in part4b. As of 30-Sep-2026.
const X = require('./ECLERX.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, sd, price, mv, idx, MX, epsSep28, peMult, evMult, ebitdaSep28, netCashSep28, fwdNow, peSepNow, rating, ST, tps, medTp, P, shortName, ASOF_TXT, OWN, trailEps, UNDER, ratingFor, sensVal } = X;
const K = MX.K5, raw = MX.HB.med * K, s = key => MX.SENS.find(r => r.k.startsWith(key)), up = v => pc1((v / price - 1) * 100);
const rOf = r => ratingFor((sensVal(r) / price - 1) * 100), flip = MX.SENS.filter(r => rOf(r) !== rating);
const BY = MX.byFy, fB = s('FLAGGED: window'), fY = s('FLAGGED: last'), fA = s('FLAGGED: since'), hc = s('BPM'), own = s('eClerx'), nof = s('No sector');
const atOurs = x => { const k = parseFloat(x.multiple); return x.method === 'P/E' && k ? n0(k * F.eps[1]) : '–'; };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three dated views, none a Buy; median target ₹${n0(medTp)}, close to the price`,
  blocks: [
    { p: `Coverage is thin and turned cautious after Q1FY27. We found three dated views to ${ASOF_TXT}: Emkay Reduce ₹1,700 (16x Jun-28E EPS), BOB Capital Markets Hold ₹1,807 (17.6x) and Nomura Hold ₹1,830, all dated 7-Aug-2026 and all downgrades or cuts from Buy calls held in May-July. Median ₹${n0(medTp)} (${up(medTp)} from ₹${n2(price)}). The method is **P/E on one-year-forward earnings**, so P/E is our primary method too. Prabhudas Lilladher attended the 2-Sep Investor Day without a rating.` },
    { exhibit: { type: 'table', title: `How the street values the stock (latest view per broker to ${ASOF_TXT})`, head: ['Broker (date)', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our FY28E EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(x => [`${x.broker} (${sd(x.date)})${x.verified ? '' : ' †'}`, x.rating, n0(x.tp), x.method, x.multiple, x.on, atOurs(x), x.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${peMult}x**`, '**Sep-28E**', n0(peMult * F.eps[1]), 'Earnings close to Emkay; the house rule applies the IT sector\'s de-rating to a multiple that never had the IT premium, so it lands far below the street (valuation chapter)'] },
    ], source: `${D.street._note} † = from a summary, note not read in full. ${D.street.excluded}` } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: `Broker notes, calls and filings to ${ASOF_TXT}; GAM` } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: `The IT sector factor, peer by peer (trailing P/E at the ${ASOF_TXT} close vs each peer's own median)`, head: ['Peer', 'P/E now', 'Five-year median', 'Move', 'Median since 1-Apr-24', 'Move', 'EV/EBITDA move, five years'], rows: [
  ...MX.F5.rows.map((r, i) => { const a = MX.FBRK.rows[i]; return [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), n1(a.med), pc1(a.move), pc1(r.moveEv)]; }),
  { hl: true, cells: ['**IT factor: median of the nine**', '', '', `**${pc1(MX.REF.f5.pe)}**`, '', `**${pc1(MX.FBRK.pe)}**`, `**${pc1(MX.REF.f5.ev)}**`] },
  ...MX.FHC.rows.map(r => [`BPM set: ${shortName(r.s)} (from ${r.s === 'FSL' ? 'Sep-21' : 'listing'})`, n1(r.cur), n1(r.med), pc1(r.move), '', '', pc1(r.moveEv)]),
  { hl: true, cells: ['**BPM set median (sensitivity)**', '', '', `**${pc1(MX.FHC.pe)}**`, '', '', `**${pc1(MX.FHC.ev)}**`] },
  { hl: true, cells: ['**eClerx itself**', n1(MX.OWN.cur), n1(MX.OWN.med), `**${pc1(MX.OWN.move)}**`, '', '', pc1(MX.OWN.moveEv)] },
], source: `Screener.in P/E and EV/EBITDA history (positive points); current multiples from asof-peers at the NSE close on ${ASOF_TXT}. Five-year factor from sector-factor.js (the same −31.3% used for Firstsource, Sonata, Zensar, Birlasoft and Cyient). eClerx's ${n1(MX.OWN.cur)}x is Screener's trailing P/E; our own four-quarter calculation elsewhere in this report gives ${n1(OWN.pe)}x (Screener EPS basis differs slightly).` } };

const deriv = [
  ['1. Its own history', `Price ÷ next fiscal year's EPS at the house's points since 1-Apr-2021 (${MX.HB.n} points; actual EPS to FY26, then our FY27E and FY28E). Median **${n1(MX.HB.med)}x** (25th-75th percentile ${n1(MX.HB.p25)}-${n1(MX.HB.p75)}x; range ${n1(MX.HB.min)}-${n1(MX.HB.max)}x). By year of date: ${BY.filter(r => r[0] >= 'FY22').map(r => `${r[0]} ${n1(r[1])}x`).join(', ')}. No trough years (EPS rose every year) and no exceptional items.`, `${n1(MX.HB.med)}x`],
  ['2. Sector factor (rule)', `eClerx is outside the nine-name IT set, so the full set's five-year move applies: **${pc1(MX.REF.f5.pe)}**.`, `${n1(MX.HB.med)}x × ${n2(K)} = ${n1(raw)}x → **${peMult}x**`],
  ['3. FLAG: a borrowed de-rating', `The IT names' five-year medians include the 2021-22 boom (Persistent, Coforge, LTM traded at 40-70x). eClerx never had that multiple: its forward P/E in the window ranged ${n1(MX.HB.min)}-${n1(MX.HB.max)}x and its own trailing P/E today is **${pc1(MX.OWN.move)}** against its five-year median, while the IT set is ${pc1(MX.REF.f5.pe)}. Applying the IT set's fall to eClerx's own median counts a de-rating eClerx did not have. This is the question GAM Research has open from REDINGTON (a borrowed set's move reflecting another industry's history).`, 'Rule kept; flagged'],
  ['4. Other sets and windows', `BPM set (${pc1(MX.FHC.pe)}): ${hc.m}x. Mid-cap IT (${pc1(MX.FMID.pe)}): ${s('Mid-cap').m}x. FLAGGED windows: from 1-Apr-2024 ${fB.m}x; last 12 months ${fY.m}x; since the Feb-2026 AI sell-off ${fA.m}x. eClerx's own move: ${own.m}x. No factor: ${nof.m}x.`, `${MX.SENS.slice(1).map(r => r.m).sort((a, c) => a - c)[0]}x to ${MX.SENS.slice(1).map(r => r.m).sort((a, c) => c - a)[0]}x`],
  ['5. What we would underwrite', `About **${UNDER.m}x** (₹${n0(UNDER.v)}, ${up(UNDER.v)}): ${UNDER.why}. The stock has re-rated before (8x to 30x in 2021-26) and the brokers that know it best sit at 16-17.6x after a disappointing quarter. On that view the stock is still a SELL, but by about 13%, not 36%.`, `~${UNDER.m}x (judgement)`],
  ['6. Peers today', `Trailing P/E at the close: ${['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'MPHASIS', 'FSL', 'SAGILITY'].map(x => `${shortName(x)} ${n1(P[x].pe)}x`).join(', ')}; eClerx ${n1(OWN.pe)}x on the last four quarters. ${peMult}x forward would put eClerx far below every IT and BPM name in our tables.`, 'Context only'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E EPS gives {{dcf.tp|inr}} by our rule; we would underwrite ~₹${n0(Math.round(UNDER.v / 10) * 10)}. SELL on both`,
  blocks: [
    { p: `**Basis.** The 12-month target (30-Sep-2027) is set on Oct-2027 to Sep-2028 earnings = **½ FY28E + ½ FY29E = ₹${n2(epsSep28)}**. At ₹${n2(price)} the stock trades at ${n1(price / trailEps)}x trailing earnings, ${n1(fwdNow)}x our FY28E and ${n1(peSepNow)}x Sep-28E EPS. **Multiple.** eClerx's own forward P/E since Apr-2021 (median ${n1(MX.HB.med)}x) × the IT sector's five-year move (${pc1(MX.REF.f5.pe)}) = ${n1(raw)}x, rounded to **${peMult}x**. **Target** ${peMult}x × ₹${n2(epsSep28)} = ₹${n1(mv('pe').value)}, rounded to **{{dcf.tp|inr}}** ({{dcf.upside|chg}}): ${rating}. **The flag.** The IT factor assumes eClerx shared the sector's 2021-22 premium; it did not, and its own multiple is ${pc1(MX.OWN.move)} against its median. We publish the rule, and say plainly that ~${UNDER.m}x (₹${n0(UNDER.v)}) is the level we would underwrite. Both are a SELL; ${flip.length} of ${MX.SENS.length} rows below give a different rating.` },
    { exhibit: { type: 'table', title: `Deriving the target multiple: ${peMult}x by rule, flagged`, head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: deriv, source: `Screener.in prices to ${ASOF_TXT} (30-Sep close ₹${n2(price)}); GAM EPS; ECLERX.mult.js` } },
    factorTable,
    { pair: [
      { type: 'line', title: `One-year-forward P/E since Apr-2021: median ${n1(MX.HB.med)}x, rule ${peMult}x, our judgement ${UNDER.m}x`, unit: 'Price ÷ next fiscal year\'s EPS (x)', x: MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MX.HB.med, text: `Median ${n1(MX.HB.med)}x` }, { v: peMult, text: `Rule: ${peMult}x`, color: '#cf8f1f' }, { v: UNDER.m, text: `Judgement: ${UNDER.m}x`, color: '#b23b3b' }], source: 'Screener.in prices; EPS (actual to FY26, then GAM FY27E and FY28E); house forwardMedian points' },
      { type: 'line', title: `One-year-forward EV/EBITDA: median ${n1(MX.HEV.med)}x, our ${evMult}x`, unit: 'EV ÷ next fiscal year\'s EBITDA (x)', x: MX.chartEv.map(r => r[0]), series: [{ name: 'Forward EV/EBITDA', values: MX.chartEv.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MX.HEV.med, text: `Median ${n1(MX.HEV.med)}x` }, { v: evMult, text: `Our ${evMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets (net cash); GAM EBITDA' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks (never weighted)', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `EPS Sep-28E ₹${n2(epsSep28)}`, `${peMult}x (bull ${MX.MULT.pe.bull}x, bear ${MX.MULT.pe.bear}x)`, `**{{dcf.blend.methods.${idx('pe')}.value|num}}**`, '–', `{{scen.bull.blend.methods.${idx('pe')}.value|num}}`, `{{scen.bear.blend.methods.${idx('pe')}.value|num}}`],
      ['EV/EBITDA', 'Cross-check', `EBITDA Sep-28E ₹${n0(ebitdaSep28)} cr + net cash ₹${n0(netCashSep28)} cr`, `${evMult}x (bull ${MX.MULT.ev.bull}x, bear ${MX.MULT.ev.bear}x)`, `{{dcf.blend.methods.${idx('ev')}.value|num}}`, pc(mv('ev').vsTarget), `{{scen.bull.blend.methods.${idx('ev')}.value|num}}`, `{{scen.bear.blend.methods.${idx('ev')}.value|num}}`],
      ['DCF', 'Cross-check', `FCFF FY28-42E, Ke ${n1(V.ke)}%, g ${V.terminalGrowth}%`, '–', `{{dcf.blend.methods.${idx('dcf')}.value|num}}`, pc(mv('dcf').vsTarget), `{{scen.bull.blend.methods.${idx('dcf')}.value|num}}`, `{{scen.bear.blend.methods.${idx('dcf')}.value|num}}`],
      { hl: true, cells: ['**12-month target (rounded to ₹5)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks say.** EV/EBITDA uses the same rule (own ${n1(MX.HEV.med)}x median × (1 ${pc1(MX.REF.f5.ev)})) and has the same flaw: ₹${n0(mv('ev').value)}. The DCF does not use market history: at a ${n1(V.ke)}% cost of equity, revenue growth fading from ~13% to ${X.ASJ.dcf.fadeGrowthTo}% and a ${X.ASJ.dcf.fadeMarginTo}% margin held for 15 years, it gives ₹${n0(mv('dcf').value)}, above the price. The DCF is generous because it assumes the business keeps growing faster than the economy for 15 years with no AI deflation; the market is refusing to pay for that, and so do we, but it shows the downside on the rule is not the whole story.` },
    { exhibit: { type: 'table', title: `Multiple sensitivities (Sep-28E EPS ₹${n2(epsSep28)}; values unrounded)`, head: ['Case', 'Arithmetic', 'Multiple', 'Value (₹)', 'vs CMP', 'Rating'], wide: [0], rows: MX.SENS.map(r => [r.k, r.f ? `${n1(r.med)}x × (1 ${pc1(r.f)})` : `${n1(r.med)}x`, `${r.m}x`, n1(sensVal(r)), up(sensVal(r)), rOf(r)])
      .concat(ST.filter(x => parseFloat(x.multiple)).map(x => [`Street multiple on our Sep-28E EPS: ${x.multiple} (${x.broker})`, `${x.multiple} × ₹${n2(epsSep28)}`, '–', n1(parseFloat(x.multiple) * epsSep28), up(parseFloat(x.multiple) * epsSep28), ratingFor((parseFloat(x.multiple) * epsSep28 / price - 1) * 100)])), source: `ECLERX.mult.js; GAM. ${flip.length ? 'Rows that change the rating: ' + flip.map(r => `${r.k.split(' (')[0]} → ${rOf(r)}`).join('; ') + '.' : 'No row changes the rating.'}` } },
    ...require('./ECLERX.part4b').valuationTail,
  ],
};

module.exports = { street, valuation, ...require('./ECLERX.part4b') };
