// Jyothy Labs report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple = own one-year-forward P/E median since
// Apr-2021 x the FMCG sector's five-year move; EV/EBITDA and DCF cross-checks; regime-break check with two later windows; peers).
const X = require('./JYOTHYLAB.ctx');
const { D, F, V, AS, n0, n1, pc, pc1, price, mv, OWN, OWN12, OWN25, FM, HB, byFY, sector, k, dr5, dr12, dr25, subsets, own, P, PEERS, USED, HC, EXCL, med5, shortName,
  MULT, ALT, epsSep, tpAt, EVS, evMULT, sectorEv, rating, ST, current, medTp, medAll, ASOF_TXT, sepNow, fwdNow, fwd27, trailPe, epsRep } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const row = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpAt(mult))}`];
const drTxt = (s, d = dr5) => `${shortName(s)} ${pc1(d[s])}`;
const ebSep = (F.ebitda[1] + F.ebitda[2]) / 2;
const mo = ST.find(s => s.broker === 'Motilal Oswal');
const jm = ST.find(s => s.broker === 'JM Financial');
const tag = s => (s.stale ? ' – before the Pril exit, not updated' : s.pre ? ' – before Q1FY27' : '');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one note since Q1FY27 (Neutral, ₹${n0(mo.tp)}); the standing targets are ₹${n0(Math.min(...current.map(s => s.tp)))}-${n0(Math.max(...current.map(s => s.tp)))}, median ₹${n0(medTp)}`,
  blocks: [
    { p: rs(`We found six broker views standing on ${ASOF_TXT}. Only Motilal Oswal's (12-Aug-2026, Neutral, ₹${n0(mo.tp)}) was written after the Q1FY27 results. Elara (₹245) and Geojit (₹239) wrote in June, after the Pril exit but before the results. The other three (JM Financial ₹285, Axis ₹280, ICICI Securities ₹310) date from 5-9 May, before the exit was sized or the quarter reported, and we found no update; we show them but leave them out of the median. Median of the three usable targets: ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ₹${n1(price)} close); of all six, ₹${n1(medAll)}. ${D.street.methodSummary} ${D.consensus.note}`) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [rs(c)]), source: 'Broker notes as cited; Q1FY27 call transcript (12-Aug-2026); GAM Research' } },
  ],
};

const lateWhy = `Inflated by hindsight: these windows divide past prices by the EPS that was actually earned next, and FY27E EPS is ₹${n1(F.eps[0])}, not the ~₹10 the market expected when it paid those prices. The window holds two regimes (${n1(byFY(2027).med)}x on FY27 EPS to Mar-2026, ${n1(byFY(2028).med)}x on FY28E since)`;
const sensRows = [
  row('**Last 12 months**', ALT.last12, `Own median ${n1(OWN12.med)}x since Oct-2025 × the peers' 12-month move (${pc1(subsets.last12)}). ${lateWhy}`),
  row('**Since 1-Apr-2025**', ALT.a25, `Own median ${n1(OWN25.med)}x × the peers' move since Apr-2025 (${pc1(subsets.a25)}). Same flaw, larger: two-thirds of the weeks sit at 40-57x a collapsing EPS. Not believable as a target multiple`),
  row('Every weekly close instead of every fifth', ALT.weekly, `Median ${n1(OWN.med)}x (${OWN.n} weeks) × ${k.toFixed(3)}`),
  row(`Home-care sub-set (${HC.map(shortName).join(', ')})`, ALT.home, `Move ${pc1(subsets.home)}: ${HC.map(s => drTxt(s)).join(', ')}`),
  row('FMCG set without P&G Hygiene (the −63% outlier)', ALT.exPghh, `Move ${pc1(subsets.exPghh)}`),
  row('Jyothy\'s own de-rating instead of the sector\'s', ALT.ownMove, `Its trailing P/E is ${pc1(own)} vs its own five-year median`),
  row('No sector move (bull multiple)', MULT.bull, `${n1(FM.median)}x on base EPS`),
  ['Street multiples on our Sep-28E EPS', 'Motilal Oswal 20x / Elara 25x (both on FY28E)', `₹${n0(tpAt(20))} / ₹${n0(tpAt(25))}`],
  ['Growth view', `EPS ~${Math.round(X.epsCagr)}% a year FY26-29E (FY27E falls, FY28-29E recover)`, 'not applied (§7c)'],
  ['Returns view', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'not applied (§7c)'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x after a ${Math.abs(Math.round(X.offPeak))}% fall from the 2024 peak`,
  blocks: [
    { h: 'How the street values Jyothy Labs' },
    { p: 'Both brokers whose method we could read value the stock on P/E applied to FY28E EPS, so P/E on Sep-28E EPS (half FY28E, half FY29E: the year ahead the market will look at in September 2027) is our primary method. "At our numbers" applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${tag(s)}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', /^\d/.test(s.multiple || '') ? n0(tpAt(parseFloat(s.multiple))) : '–', rs(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Sound brands and balance sheet; margin recovery guided but not yet seen; the multiple follows the FMCG de-rating'] },
    ], source: `Broker notes as dated (sources in the research file). Street median = the three targets set after the Pril exit (₹${n0(medTp)}); all six ₹${n1(medAll)}.` } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (base)', `One-year-forward P/E since 1-Apr-2021, house function (every fifth weekly close; reported standalone EPS FY23-26, ours for FY27-28E): median ${n1(FM.median)}x (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x; ${HB.n} points). By forward year: ${[2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}. Trough years: none (FY27E EPS is ${Math.round(F.eps[0] / epsRep[2025] * 100)}% of the FY25 peak, above the 50% test); not a turnaround`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. Sector move (five years)', `FMCG peers' trailing P/E on ${ASOF_TXT} vs their own five-year medians: ${USED.map(s => drTxt(s)).join(', ')}; median ${pc1(sector)}. Excluded: Nestle India (house rule: its P/E series is negative or missing before Apr-2025, so it has no five-year median). Jyothy Labs is not in the house set, so all 11 are used`, `× ${k.toFixed(3)}`],
      ['3. Regime break (1-Dec decision)', `The forward P/E has two regimes: 36-48x on FY25-27 EPS (Apr-2023 to Mar-2026, when earnings were expected to keep growing) and ~${n1(byFY(2028).med)}x since April 2026. On trailing P/E, Jyothy is ${pc1(own)} vs its own five-year median against ${pc1(sector)} for the sector: the same de-rating, so no stock-specific break on that measure. The later windows give higher multiples (${ALT.last12}x and ${ALT.a25}x) only because they are full of the 40x+ weeks`, 'Published on the rule; both later windows shown as sensitivity rows and judged less believable'],
      ['4. Growth vs the street', `Our Sep-28E EPS ₹${n1(epsSep.base)}; Motilal Oswal's FY28E ₹${n1(mo.eps.FY28E)} (ours ₹${n1(F.eps[1])})`, 'No adjustment (§7c)'],
      ['5. Peers', `FMCG median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; Jyothy ${n1(trailPe)}x trailing, ${n1(fwd27)}x FY27E, ${n1(fwdNow)}x FY28E: the smallest company in the set, with the second-lowest margin`, 'A discount to the set, as in most of its history'],
      ['6. Returns', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'Above the cost of capital'],
      ['7. Result (nearest half-turn)', `${n1(FM.median)}x × ${k.toFixed(3)} = ${n1(FM.median * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(FM.median)}x). Bear: 25th percentile, moved (${n1(HB.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in standalone page: weekly prices, EPS and P/E series to ${ASOF_TXT}; GAM estimates for FY27-28E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(OWN.med)}x on every weekly close; ${n1(fwdNow)}x now; our ${MULT.base}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: OWN.med, text: `Median: ${n1(OWN.med)}x`, color: '#6b7280' }], source: 'Screener.in weekly closes; reported standalone EPS FY23-26; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Last 12 months', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(ALT.last12), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebSep)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', `FCFF FY28-42E, cost of capital {{dcf.ke|n1}}%, g ${AS.dcf.terminalGrowth}%`, '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** Both sit above the target: EV/EBITDA ₹${n0(mv('ev').value)} (${pc(mv('ev').vsTarget)}) and DCF ₹${n0(mv('dcf').value)} (${pc(mv('dcf').vsTarget)}). The reason is cash. Net cash is ~₹${n0(V.netCash / F.shares)} a share at Mar-2027E (${Math.round(V.netCash / F.shares / price * 100)}% of the share price); EV/EBITDA and the DCF count it rupee for rupee, while a P/E values only the ~6% it earns. EV/EBITDA uses the same history (own forward median ${n1(EVS.med)}x, moved ${pc1(sectorEv)} to ${evMULT.base}x). We keep P/E as the target because that is how the street values the stock and the cash has no stated use; but the cross-checks say the downside from here is cushioned by cash, which fits a HOLD while earnings are falling. If the company returned cash or spent it well, the gap would be worth ~₹${n0((mv('ev').value - mv('pe').value) / 5) * 5} a share.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows, peer sub-sets, own de-rating, growth and returns views are shown, not added to the base multiple.' } },
    { callout: `**Which window is more believable?** The rule's. The two later windows look like evidence that the market has paid 28-42x recently, but it paid those multiples on earnings it expected to grow, and they then fell by a third. On the estimates of the time the picture is different: the day before the Pril filing the stock closed at ₹261.4 (8-May-2026), ${n1(261.4 / jm.eps.FY28E)}x JM Financial's then FY28E EPS of ₹${n1(jm.eps.FY28E)}; since April 2026 it has traded at a median ${n1(byFY(2028).med)}x FY28E on our numbers. Today's ${n1(fwdNow)}x FY28E and the brokers' 20-25x are all close to the rule's ${MULT.base}x; none is close to ${ALT.a25}x.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Beta ${AS.dcf.beta}, risk-free ${AS.dcf.rf}%, equity risk premium ${AS.dcf.erp}%; no debt, so the cost of equity is the discount rate. Growth fades to ${AS.dcf.fadeGrowthTo}% and the EBITDA margin to ${AS.dcf.fadeMarginTo}% over 15 years.` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed FMCG peers', head: ['Company', 'Market value (₹ cr)', 'Revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Five-year median P/E', 'vs median', 'Last 12 months', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'JYOTHYLAB' ? '**Jyothy Labs**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe > 0 ? n1(p.pe) : '–', med5[p.symbol] != null ? n1(med5[p.symbol]) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : '–', dr12[p.symbol] != null ? pc(dr12[p.symbol]) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; medians of the trailing P/E series from 30-Sep-2021 and 1-Oct-2025. Jyothy Labs on the standalone page.` } },
  ],
};

module.exports = { street, valuation };
