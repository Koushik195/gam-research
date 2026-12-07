// PG Electroplast report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own
// one-year-forward P/E since Apr-2021 and the five-year move of the widened appliances peer set; EV/EBITDA and DCF
// cross-checks; scenarios; peers).
const X = require('./PGEL.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, OWN, OWNW, OWNADJ, OWNB, OWN12, OWNPRE, FM, byFY, sector, subsets, k, dr5, med5, P, PEERS, USED, EXCL, shortName,
  MULT, ALT, epsSep, tpAt, EVS, evMULT, rating, ST, medTp, ASOF_TXT, trailPe, medOf } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(med5[s])}x)`;
const peerPe = medOf(USED.map(s => P[s].pe));
const fyRow = [2022, 2023, 2024, 2025, 2026].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');
const cur = ST.filter(s => s.current);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buys and a Hold; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Three brokers had a view standing on ${ASOF_TXT} that post-dates the FY26 results: ICICI Direct (Buy, ₹780, 10-Aug-2026, 48x FY28E EPS), BOB Capital (Hold, ₹690, 7-Aug-2026, downgraded from Buy, 40x Jun-28E EPS) and Anand Rathi (Buy, ₹675, 28-May-2026, before Q1FY27). The median target is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). Geojit's ₹686 (Feb-2026) predates the FY26 miss. Brokers agree on the story (outsourcing, washing machines, refrigerators, compressors) and on revenue (FY28E ₹8,045-8,827 cr); they assume an 8.8-8.9% margin in FY28E and pay 40-48x one-year-forward EPS. We found no dated post-Q1 targets from the other houses on the Q1FY27 call (Nuvama, DAM Capital, Equirus, Ambit, PhillipCapital, Avendus Spark).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const ourAt = s => { const m = String(s.multiple).match(/(\d+(?:\.\d+)?)x/); return s.method === 'P/E' && m ? n0(tpAt(+m[1])) : '–'; };
const sens = [
  ['Post-break window: since 1-Apr-2024 (the re-rating)', `Own median ${n1(OWNB.med)}x (every weekly close) × the used peers' move against their own medians over the same window (${pc1(subsets.usedBreak)}) → ${ALT.postBreak}x`, n0(tpAt(ALT.postBreak))],
  ['Last 12 months (since 1-Oct-2025)', `Own median ${n1(OWN12.med)}x × the used peers' 12-month move (${pc1(subsets.used12)}) → ${ALT.last12}x`, n0(tpAt(ALT.last12))],
  ['Pre-break window only (Apr-2021 to Mar-2024)', `Own median ${n1(OWNPRE.med)}x × ${k.toFixed(3)} → ${ALT.preBreak}x`, n0(tpAt(ALT.preBreak))],
  ['FY26 EPS before the PSI-2019 catch-up', `FY26 EPS ₹${n2(X.epsAdj[2026])} instead of ₹${n2(X.epsRep[2026])}: own median ${n1(OWNADJ.med)}x (the affected weeks sit above the median) → ${ALT.adjEps}x`, n0(tpAt(ALT.adjEps))],
  ['Dixon included as reported (the closest listed EMS peer with five years of history)', `Set median ${pc1(subsets.withDixon)} (Dixon ${pc1(dr5.DIXON)}, inflated by one-off gains) → ${ALT.withDixon}x`, n0(tpAt(ALT.withDixon))],
  ['All ten names (EMS and appliances, excluded names included)', `${pc1(subsets.allTen)} → ${ALT.allTen}x`, n0(tpAt(ALT.allTen))],
  ['Appliance peers without Whirlpool (its P/E fell with profit)', `${pc1(subsets.exWhirl)} → ${ALT.exWhirl}x`, n0(tpAt(ALT.exWhirl))],
  ['No sector move (the bull-case multiple)', `Own median ${n1(OWN.med)}x → ${MULT.bull}x`, n0(tpAt(MULT.bull))],
  ['Street multiples on our EPS', '48x (ICICI Direct) / 40x (BOB Capital) on our Sep-28E EPS', `${n0(tpAt(48))} / ${n0(tpAt(40))}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values PG Electroplast' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...cur.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), rup(s.thesis)]),
      ...ST.filter(s => !s.current).map(s => [`${s.broker} (${sd(s.date)}, superseded or stale)`, s.rating, n0(s.tp), 'n.d.', '–', '–', '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Volumes recover and new plants add revenue, but margins stay near 8% and the house rule\'s multiple sits far below today\'s'] },
    ], source: 'ICICI Direct and BOB Capital reports read; Anand Rathi, Geojit and earlier notes from Trendlyne listings (method not visible). n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window', 'Apr-2021 to 30-Sep-2026 (house window; no listing or demerger since)', 'Five and a half years'],
      ['2. Own forward P/E', `Price ÷ next full-year EPS on the house sampling (${OWN.n} points): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; every weekly close ${n1(OWNW.med)}x`, `**Starting point: ${n1(OWN.med)}x**`],
      ['3. Trough years', `None: EPS rose every year from FY21 (₹0.59) to FY25 (₹10.17) and FY26's ₹6.89 is above half of FY25. House forwardMedian ${n1(FM.median)}x, trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}`, 'No exclusions'],
      ['4. Turnaround or regime break?', `Not a turnaround (EPS was positive and rising, not breaking up from a loss), so the 24-Nov rule does not apply. The 2024 re-rating is a regime break: by fiscal year ${fyRow}. 1-Dec decision: publish on the rule, show the post-break window`, 'Flag; see sensitivities'],
      ['5. One-offs (§4)', `FY26 includes ~₹${n0(X.psiCatch)} cr of a state grant for earlier years. Without it FY26 EPS is ₹${n2(X.epsAdj[2026])} and the median is ${n1(OWNADJ.med)}x (unchanged)`, 'Reported EPS used'],
      ['6. Sector move (five-year)', `Electronics-manufacturing peers have no usable five-year history once PG Electroplast is left out (Dixon one-off gains, Amber trough, Kaynes and Syrma listed 2022), so the set is widened to the appliance set (LGEINDIA): ${USED.map(drTxt).join('; ')}; median ${pc1(sector)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${rup(D.peers.excluded[s].split(':')[0])})`).join('; ')}`, `× ${k.toFixed(3)}`],
      ['7. Growth vs the street', 'The street\'s 40-48x one-year-forward EPS assumes the FY25 margin returns and 25-30% growth lasts', 'No adjustment (§7c); see sensitivities'],
      ['8. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; PG Electroplast ${n1(trailPe)}x on trailing EPS (₹${n2(X.trailEps)})`, 'Already far above peers'],
      ['9. Returns', 'ROE 6.6% in FY26 and 15% at the FY25 peak vs a 13.1% cost of equity', 'No premium warranted (§7c: not added)'],
      ['10. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['11. Bull / bear', `Bull: no sector move (${n1(OWN.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Regime-break flag (house rule for breaks in a stock's own history: publish on the rule as written, show the post-break window as a sensitivity).** PG Electroplast's forward P/E moved in two regimes: 13-20x while it was a small, fast-growing assembler (FY22-FY24), and 50-130x after the 2024 re-rating, when the market began to price it as a scaled EMS platform. The five-and-a-half-year median (${n1(OWN.med)}x) sits between them and describes neither. Since 1-Apr-2024 the median is ${n1(OWNB.med)}x; with the same-window peer move that gives ${ALT.postBreak}x and ~₹${n0(tpAt(ALT.postBreak))}, above the street median. On the last 12 months alone, ${ALT.last12}x and ~₹${n0(tpAt(ALT.last12))}. We publish the rule's ${MULT.base}x and flag that the target assumes the market goes back to the multiple it paid before the re-rating.` },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(OWN.med)}x since Apr-2021; ${n1(OWNB.med)}x since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Post-break window', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(ALT.postBreak), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr less net debt', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA less net debt) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: ${evMULT.base}x is the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 (operating EBITDA), moved by the same ${pc1(sector)}, so it shares the P/E's regime problem. The DCF gives only ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity and 6% terminal growth: the engine keeps working capital at FY26's very high share of sales (Screener's other assets less cash and other liabilities: ~₹1,390 cr, ~26% of FY26 revenue), so each rupee of growth absorbs cash and free cash flow stays thin, as it has in every year since FY22. If working capital fell back to FY24 levels the DCF would be higher, but even then an 8% margin business growing 9-16% a year does not generate the cash that ${n1(X.sepNow)}x Sep-28E EPS implies.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the house rule on regime breaks, own windows, peer sub-sets, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash (debt) at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Net debt is small relative to equity, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed EMS, appliance and electrical peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'PGEL' ? '**PG Electroplast**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Dixon's trailing P/E includes Aditya Infotech gains. Kaynes and Syrma: moves against medians since listing (2022), not five years.` } },
  ],
};

module.exports = { street, valuation };
