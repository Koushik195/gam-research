// JSW Energy report, part 5b: the rest of the valuation chapter: sum of the parts, target and cross-checks, the
// sensitivity rows (PLAYBOOK §7c: shown, never used for the target), scenarios, the DCF in detail, the peer table.
const X = require('./JSWENERGY.ctx');
const { F, V, A, n0, n1, n2, pc, price, mv, OWN, OWNW, MULT, PEMULT, PEOWN, SENSMV, SENS, STREETX, SP, ebSep, ndSep, NCI, QIP, WAR, shares, sep, evRows, peRows, epsAdj, kpe,
  PEERS, shortName, rating, buyBelow, sellAbove, medTp, tpAt, half, medOf, T, W } = X;
const { post, ltm, r0, ruleText } = require('./JSWENERGY.part5');
const { peersAsOf } = require('./asof-peers');
const SELF = peersAsOf(['JSWENERGY'], '2026-09-30')[0];
const g = V.sens.grid, w = V.sens.waccs, gs = V.sens.gs;
// own P/E on reported EPS (sensitivity: the house base uses EPS before one-offs)
const epsRep = { ...Object.fromEntries(A.labels.map((l, i) => [2000 + +l.slice(2), A.eps[i]])), ...Object.fromEntries(F.years.map((y, i) => [2000 + +y.slice(2, 4), F.eps[i]])) };
const peRepMed = medOf(peRows.map(r => r.m * epsAdj[r.fy] / epsRep[r.fy]));
const peRepMult = half(peRepMed * kpe), epsSep = sep(F.eps), perSh = eq => (eq + X.warAdj(eq)) / shares;
const peRepTp = peRepMult * epsSep;

const blocks = [
  { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
    ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : (/net debt/i.test(p.name) ? `₹${n0(-p.metric)} cr (Screener basis, net of the JSW Steel shares at Mar-26 value)` : /QIP/.test(p.name) ? '7.62 cr shares at ₹525 (already in the share count)' : /warrants/.test(p.name) ? `Nil at ₹${n0(V.tp)} (below the ₹${WAR.strike} strike)` : 'Mar-26 book'), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
    { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
  ], source: `GAM Research. ${n2(shares)} cr shares (incl. the May-2026 QIP). Net debt from our model at Sep-27E (½ Mar-27E + ½ Mar-28E), built from the Mar-26 balance sheet, so the QIP cash is added separately. The JSW Steel shares are worth ~₹5 a share more at the 30-Sep-2026 price than at their Mar-26 value (incl. the May-2026 sale proceeds); not added.` } },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**EV/EBITDA by segment**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(ndSep)} cr + QIP cash − minorities − warrants`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/E (own history, EPS before one-offs)', 'Cross-check', `Sep-28E EPS ₹${n2(epsSep)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF FY28-39E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research. Cross-checks are shown, never blended into the target.' } },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'Multiple / change', 'Value / share (₹)'], wide: [0, 1], rows: [
    ...SENS.slice(1).map(s => [s.label, `${n1(s.med)}x × ${(1 + s.mvp / 100).toFixed(3)} → ${s.mult}x`, r0(s.tp)]),
    ['No peer move (own median alone)', `${n1(OWN.med)}x → ${half(OWN.med)}x (the five-year peer move is 0.00%, so this equals the base)`, r0(tpAt(half(OWN.med)))],
    ...STREETX.map(s => [`Street segment multiples on our Sep-28E EBITDA: ${s.who}`, s.txt, r0(s.tp)]),
    ['Reported EBITDA instead of EBITDA before one-offs', 'Same: exceptional items and the deferred-tax credits sit below EBITDA', r0(tpAt(MULT.base))],
    ['Own forward P/E on reported EPS (cross-check basis)', `${n1(peRepMed)}x × ${kpe.toFixed(3)} → ${peRepMult}x Sep-28E EPS ₹${n2(epsSep)}`, r0(peRepTp)],
    ['Management\'s path: FY30 EBITDA 2.7-3.0x FY25 proforma (₹24,000-26,600 cr)', 'Not modelled: needs ~4 GW a year and pumped storage running by FY30', '–'],
    ['Growth uplift: none applied', 'PLAYBOOK §7c: no growth premium in the base; the street-multiple rows show what one would be worth', '–'],
  ], source: 'GAM Research. Per PLAYBOOK §7c and our house practice for structural breaks, alternative windows, reported-earnings medians and street views are shown, not used for the target. Each window is paired with the nine peers\' EV/EBITDA move over the same window.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x; the warrants convert (₹${n0(-X.AS.valuation.parts.find(p => /warrants/.test(p.name)).adj.bull)} cr of dilution).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `${W.addMw.map(m => (m / 1000).toFixed(2)).join(' / ')} GW of wind/solar added; thermal ${T.mu.map(n0).join(' / ')} MU at ₹${T.ebitdaPerKwh.map(n2).join(' / ')} EBITDA per kWh; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x. Each ₹1,000 cr of Sep-28E EBITDA is ~₹${n0(1000 * MULT.base / shares)} a share at ${MULT.base}x; each turn of multiple ~₹${n0(ebSep / shares)}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt (Mar-27E)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] },
  ], source: `GAM Research. Discount rate = WACC 10.0% (beta set to 0.583 so the engine's rate equals our WACC: cost of equity 12.5%, post-tax cost of debt ~6.3%, debt ~40% of capital at market values). Tax = the 36% tax-plus-minorities rate. The engine does not add the ₹${n0(QIP)} cr QIP cash or deduct minorities (₹${n0(NCI)} cr): together ≈ +₹${n0((QIP - NCI) / shares)} a share. At ${n1(w[0])}% WACC and ${gs[4]}% growth the value is ₹${n0(g[0][4])}.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { callout: `**Why the DCF is negative, and why we still show it:** a new wind or solar plant costs ~₹5-5.5 cr per MW and earns ~12% a year before tax on that capital; after tax that is below a 10% cost of capital, so growth adds almost no value at that rate, while capex of ₹20,000-24,000 cr a year (${n0(F.capex[2] / F.sales[2] * 100)}% of FY29E revenue) keeps free cash flow at about −₹17,000 cr a year to FY29E, and the fleet must carry ₹${n0(-F.treasury[0])} cr of net debt at Mar-27E. The engine also fades capex in a straight line, so the revenue from plants built in FY30-33 is only partly counted: read it as a floor. The point is the direction: the market is paying for growth beyond FY29 and for a cost of capital below 10%, not for the cash flows the existing plan delivers by then.` },
  { pair: [
    { type: 'line', title: `Forward P/E on EPS before one-offs: median ${n1(PEOWN.med)}x since 2021, range ${n0(PEOWN.min)}-${n0(PEOWN.max)}x`, unit: 'Price ÷ next year\'s EPS to owners before one-offs (x)', x: peRows.map(r => r.d), series: [{ name: 'Forward P/E', values: peRows.map(r => Math.round(r.m * 10) / 10), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: PEOWN.med, text: `Median ${n1(PEOWN.med)}x; × −6.40% → ${PEMULT.base}x`, color: '#b4232a' }], source: 'Screener.in prices; EPS before exceptional items and the FY26 deferred-tax credits; GAM FY27-28E' },
    { type: 'hbar', title: 'Target, cross-checks and alternatives vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'Post-break window (Apr-2025)', 'Street median target', 'Street segment multiples (HDFC Sec)', 'P/E (own history)', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(post.tp), Math.round(medTp), Math.round(STREETX[0].tp), Math.round(mv('pe').value), price], fmt: 'inr' }], labels: 'all', source: 'GAM Research; street as cited. DCF (negative at a 10% WACC) not shown.' },
  ] },
  { callout: `**What the cross-checks tell us.** P/E: JSW Energy's own forward P/E since 2021 on EPS before one-offs has a median of ${n1(PEOWN.med)}x (25th-75th percentile ${n1(PEOWN.p25)}-${n1(PEOWN.p75)}x, a wide range because earnings were flat while the price tripled); × the peers' −6.40% P/E move gives ${PEMULT.base}x Sep-28E EPS: ₹${n0(mv('pe').value)} a share, close to the target. DCF: minus ₹${n0(-mv('dcf').value)} a share at a 10% WACC (see above). The EV/EBITDA target, the P/E check and the post-break window all land at ₹${r0(post.tp)}-${n0(Math.max(V.tp, mv('pe').value))}; only the street's growth multiples give more. ${ruleText} The target gives {{dcf.upside|chg}}: **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}).` },
  { exhibit: { type: 'table', title: 'Power peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...(SELF ? [['**JSW Energy**', n0(SELF.mcapCr), n0(SELF.revenue), n1(SELF.ebitdaMargin) + '%', n1(SELF.pe), n1(SELF.evEbitda), n1(SELF.roe) + '%']] : []),
    ...PEERS.map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', n1(p.pe), n1(p.evEbitda), n1(p.roe) + '%']),
  ], source: 'Screener.in (trailing, as reported; JSW Energy\'s P/E on reported profit incl. minorities), NSE close 30-Sep-2026' } },
];

module.exports = { blocks };
