// RailTel report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple = own forward P/E median since Apr-2021
// × the railway-PSU sector move; EV/EBITDA and DCF cross-checks; regime-break and peer-set sensitivities; scenarios; peers).
const X = require('./RAILTEL.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, FM, p25, p75, byFy, medI, MV, RAIL, TEL, PEERS, P, dr5, ev5, MED5, shortName, MULT, SENS, epsSep, at, evMed, evPost, evMULT, rating, ST, isec, ASOF_TXT, sepNow, kBase, postMed, preMed, l12Med, BREAK } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const drTxt = (s, dr = dr5) => `${shortName(s)} ${pc1(dr[s])}`;
const ourAt = Math.round(20 * F.eps[1] / 5) * 5;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: one broker, Reduce at ₹300 (20x FY28E), bearish since 2024',
  blocks: [
    { p: `RailTel has thin coverage. The only broker with a dated note standing on ${ASOF_TXT} is ICICI Securities, whose telecom analyst has been negative since Aug-2024 (Sell ₹315, then ₹270, ₹255, ₹290). After the Q4FY26 results (5-May-2026) it moved to Reduce with a ₹300 target, 20x FY28E EPS, citing strong telecom profit but project growth that does not reach EBIT and a working-capital build that weighs on free cash flow. ₹300 is ${pc((isec.tp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}. Its later note (Hold, ₹240) is dated after our as-of date and is not used.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes and press as cited; company calls; GAM Research' } },
  ],
};

const sens = [
  [`**Base: railway-PSU move** (${RAIL.map(s => drTxt(s)).join(', ')}; median ${pc1(MV.rail)})`, `${n1(FM.median)}x × ${kBase.toFixed(3)} = ${MULT.base}x`, n0(at(MULT.base))],
  ['No sector move (own median since Apr-2021)', `${n1(FM.median)}x → ${SENS.none}x`, n0(at(SENS.none))],
  [`Telecom set, P/E (${TEL.map(s => drTxt(s)).join(', ')}; median ${pc1(MV.tel)})`, `${SENS.tel}x`, n0(at(SENS.tel))],
  [`Telecom set, EV/EBITDA analogue (${TEL.map(s => drTxt(s, ev5)).join(', ')}; median ${pc1(MV.telEv)})`, `${SENS.telEv}x`, n0(at(SENS.telEv))],
  [`Both sets, seven names (median ${pc1(MV.all)})`, `${SENS.all}x`, n0(at(SENS.all))],
  [`RITES and Container Corp only (leaves out the two contractors on falling EPS; ${pc1(MV.core)})`, `${SENS.core}x`, n0(at(SENS.core))],
  [`Railway set incl. IRCTC (since-May-2024 median; ${pc1(MV.withIrctc)})`, `${SENS.withIrctc}x`, n0(at(SENS.withIrctc))],
  [`**Regime break: own median since Jul-2023 (${n1(postMed)}x)** × the railway set's move over the same window (${pc1(MV.railPost)})`, `${SENS.post}x`, n0(at(SENS.post))],
  [`Last twelve months: own median ${n1(l12Med)}x × same-window move (${pc1(MV.railL12)})`, `${SENS.l12}x`, n0(at(SENS.l12))],
  ['Street multiple (ICICI Sec 20x FY28E) on our FY28E EPS', `20x × ₹${n1(F.eps[1])}`, n0(ourAt)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x`,
  blocks: [
    { h: 'How the street values RailTel' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). Telecom operators are valued on EV/EBITDA, but RailTel is two-thirds a contractor and the market trades it with the railway PSUs, which are valued on P/E.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (5-May-26)`, s.rating, n0(s.tp), s.method, s.multiple, s.on, n0(ourAt), rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A cash-rich, debt-free PSU at its lowest multiple since the 2023 re-rating; growth is low-margin, but EPS still compounds ~14%'] },
    ], source: 'Whalesbook on ICICI Securities (5-May-2026); Trendlyne research-report list' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (used)', `Price ÷ next full-year EPS, Apr-2021 to ${ASOF_TXT}: median ${n1(FM.median)}x (25th-75th percentile ${n1(p25)}-${n1(p75)}x). No trough years (forward EPS never fell below half the prior three-year high). By calendar year: ${Object.entries(byFy).map(([f, v]) => `${f} ${n1(medI(v))}x`).join(', ')}`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. Sector move', `Railway PSUs with a five-year P/E history (how the market trades RailTel): ${RAIL.map(s => drTxt(s)).join(', ')} vs their five-year medians; median ${pc1(MV.rail)}. IRCTC is left out (Screener's P/E series for it is negative before May-2024, so no five-year median), IRFC is a lender. Ircon and RVNL trade on falling EPS, which lifts their P/E; neither meets the trough test, so both stay (sub-set shown below). The telecom set (BHARTIARTL.ctx.js) is a sensitivity`, `**× ${kBase.toFixed(3)}**`],
      ['3. Growth vs the street', `ICICI Securities' 20x FY28E assumes a project business that keeps diluting margins. Our EPS grows ~${Math.round(X.epsCagrFwd)}% a year FY26-29E (${Math.round(X.epsCagrHist)}% in FY23-26)`, 'No adjustment (§7c); see sensitivity'],
      ['4. Peers', `Trailing P/E on ${ASOF_TXT}: RailTel ${n1(P.RAILTEL.pe)}x (${pc1(dr5.RAILTEL)} vs its five-year median), RITES ${n1(P.RITES.pe)}x, Container Corp ${n1(P.CONCOR.pe)}x, Ircon ${n1(P.IRCON.pe)}x, RVNL ${n1(P.RVNL.pe)}x`, 'RailTel has de-rated more than the set'],
      ['5. Returns vs cost of capital', `ROE ~16-17% (FY26-29E) vs a ${n1(V.ke)}% cost of equity`, 'A modest spread; no premium warranted'],
      ['6. Result (nearest half-turn)', `${n1(FM.median)}x × ${kBase.toFixed(3)} = ${n1(FM.median * kBase)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['7. Bull / bear', `Bull: own median since the Jul-2023 re-rating (${n1(postMed)}x), no sector move, on bull EPS. Bear: own 25th percentile × the railway move (${n1(p25)}x × ${kBase.toFixed(3)}) on bear EPS`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT} (standalone); GAM estimates for FY27-28E EPS in the forward series; peers' trailing P/E vs five-year medians (Sep-2021 to Sep-2026)` } },
    { callout: `**Regime break (flagged under GAM Research's rule for regime breaks):** RailTel's own multiple has two regimes. Before Jul-2023 the forward P/E median was ${n1(preMed)}x; after the 2023-24 PSU re-rating it was ${n1(postMed)}x (peak ${n1(Math.max(...FM.series.map(x => x[1])))}x in 2024). The house rule uses the whole window (${n1(FM.median)}x), which mixes both. The post-break window, paired with the railway set's move over the same window (${pc1(MV.railPost)}: the PSUs have given back much of their re-rating), gives ${SENS.post}x and ₹${n0(at(SENS.post))}, close to our base. We publish on the rule and show the alternative.` },
    { pair: [
      { type: 'line', title: `Forward P/E since 2021: median ${n1(FM.median)}x, now ${n1(price / F.eps[1])}x`, unit: 'Price ÷ next full-year EPS (x)', x: FM.series.map(x => x[0]), series: [{ name: 'Forward P/E', values: FM.series.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: 20, text: 'ICICI Sec: 20x' }], source: 'Screener.in prices; actual EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and sensitivities vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Post-2023 window', 'Telecom set (EV)', 'ICICI Sec target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), at(SENS.post), at(SENS.telEv), isec.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(mv('ev').metric)} cr + net treasury`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA: RailTel's own forward EV/EBITDA median since 2021 of ${n1(evMed)}x × the same sector factor, plus net treasury) gives ₹${n0(mv('ev').value)}, close to the P/E value. The DCF gives ₹${n0(mv('dcf').value)}: at a ${n1(V.ke)}% cost of equity, 5.5% terminal growth and a margin fading to 13%, the cash flows support today's price with ~${pc((mv('dcf').value / price - 1) * 100)} upside, less than the multiple-based target. The street's 20x on our FY28E EPS gives ₹${n0(ourAt)}. Our target needs the stock to return to its own five-year median, not to its 2024 peak.` },
    { exhibit: { type: 'table', title: 'Base and sensitivity rows (peer set, window)', head: ['View', 'Multiple', 'Value / share (₹)'], wide: [0], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, sub-sets and alternative windows are shown, not used in the base; the base uses the full railway-PSU set.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own post-2023 median).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the railway move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Free cash flow to the firm excludes treasury income; the cost of equity is the discount rate (no debt).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed comparables (none is a clean peer)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA move', 'ROE'], rows: PEERS.map(p => [p.symbol === 'RAILTEL' ? '**RailTel**' : shortName(p.symbol) + (RAIL.includes(p.symbol) ? ' (rail PSU, base)' : TEL.includes(p.symbol) ? ' (telecom)' : ' (not used)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), MED5[p.symbol] ? n1(MED5[p.symbol]) : '–', dr5[p.symbol] != null ? pc1(dr5[p.symbol]) : '–', ev5[p.symbol] != null ? pc1(ev5[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians Sep-2021 to Sep-2026 (IRCTC from May-2024, Bharti Hexacom from Apr-2024: not used).` } },
  ],
};

module.exports = { street, valuation };
