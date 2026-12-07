// Supreme Industries report, part 5: the street and the valuation (P/E on Sep-28E consolidated EPS; multiple from the stock's own
// forward P/E since Apr-2021 × the building-materials peers' five-year move, excluding Supreme and distorted peers; EV/EBITDA and
// DCF cross-checks; sensitivities incl. HSIE's SOTP, the 12-month window and peer sub-sets; scenarios; peers).
const X = require('./SUPREMEIND.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, HR, FM, POST, sector, sector12, sectorEv, SUB, k, dr5, P, PEERS, USED, EXCL, shortName, MED5,
  MULT, ALT, epsSep, tpAt, sotp, CORE, evMed, evMULT, ebitdaSep28, rating, ST, latest, postQ1, medTp, medTpQ1, ASOF_TXT, medByFy, own5, ownMed5, hi52, lo52, splPs } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(MED5[s])}x)`;
const ourAt = s => { const m = String(s.multiple || '').match(/^(\d+(?:\.\d+)?)x$/); return m ? n0(tpAt(+m[1])) : '–'; };
const postTps = postQ1.map(s => s.tp).sort((a, c) => a - c);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: seven Buy/Add/Accumulate calls, a Hold and a Neutral; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Nine houses had a standing view on ${ASOF_TXT}. The six notes after the Q1FY27 results (28-Jul to 4-Sep-2026) range from ₹${n0(postTps[0])} to ₹${n0(postTps.at(-1))} (median ₹${n0(medTpQ1)}): PL Buy ₹4,610 (40x Mar-28E EPS), Anand Rathi Buy ₹4,100 (35x FY28E, cut from 40x), ICICI Securities Buy ₹4,035 (rolled to Sep-27), IDBI Buy ₹3,936, and two downgrades, ICICI Direct to Hold (₹3,775, 37x FY28E) and Motilal Oswal to Neutral (₹3,690, 36x FY28E), both doubting the volume guidance. Earlier: HSIE Add ₹4,070 (3-Jul, SOTP), Geojit Accumulate ₹4,044 (May), BOB Buy ₹4,250 (Apr). The median of all nine is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n0(price)}. The stock traded between ₹${n0(lo52)} and ₹${n0(hi52)} in the year to 30-Sep (weekly closes). ${D.street.methodNote}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [r]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const sens = [
  ['Last 12 months (from 1-Oct-2025)', `Own forward median ${n1(POST.med)}x × peers' move vs their 12-month medians (${pc1(sector12)}) → ${ALT.post12}x`, n0(tpAt(ALT.post12))],
  ['Street multiples on our Sep-28E EPS', '35x (Anand Rathi) / 37x (ICICI Direct) / 40x (PL)', `${n0(tpAt(35))} / ${n0(tpAt(37))} / ${n0(tpAt(40))}`],
  ['SOTP (HSIE\'s method)', `Core EPS ex-SPL ₹${n2(sotp.coreSep)} × ${sotp.mult}x (own core forward median ${n1(CORE.med)}x × ${k.toFixed(3)}) + SPL at market less 20% (₹${n0(splPs)})`, n0(sotp.value)],
  ['Pipes peers only (Astral, Finolex)', `${pc1(SUB.pipes)} → ${ALT.pipes}x`, n0(tpAt(ALT.pipes))],
  ['Tiles peers only (Kajaria, Cera, Somany)', `${pc1(SUB.tiles)} → ${ALT.tiles}x`, n0(tpAt(ALT.tiles))],
  ['Wood-panel peers only (Century Ply, Stylam)', `${pc1(SUB.panels)} → ${ALT.panels}x`, n0(tpAt(ALT.panels))],
  ['Without Century Ply (FY25 trough in its window)', `${pc1(SUB.exCentury)} → ${ALT.exCentury}x`, n0(tpAt(ALT.exCentury))],
  ['Finolex added to the six', `${pc1(SUB.withFinpipe)} → ${ALT.withFinpipe}x`, n0(tpAt(ALT.withFinpipe))],
  ['All names, distorted ones included (plus Finolex, Apollo)', `${pc1(SUB.all)} → ${ALT.all}x`, n0(tpAt(ALT.all))],
  ['Supreme\'s own de-rating instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.SUPREMEIND.pe)}x vs ${n1(ownMed5)}x five-year median (${pc1(own5)}) → ${ALT.ownMove}x`, n0(tpAt(ALT.ownMove))],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(FM.median)}x → ${MULT.bull}x`, n0(tpAt(MULT.bull))],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Supreme' },
    { p: 'Five of the six houses that disclose a method use P/E on consolidated EPS (Supreme Petrochem\'s share included) on FY28E or Mar-28E; HSIE alone uses a sum of the parts. We use P/E on Sep-28E EPS (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E (consolidated)**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'The pipe volume leader at a price above what flat EPS and a de-rated sector support'] },
    ], source: 'PL, Motilal Oswal, ICICI Direct and HSIE (reports read); Anand Rathi (DSIJ summary); ICICI Securities (Business Today); IDBI, Geojit, BOB (Trendlyne); n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since Apr-2021', `Price ÷ next full-year consolidated EPS (reported to FY26, ours for FY27-28E), every fifth weekly close: house forwardMedian ${n1(FM.median)}x (25th-75th percentile ${n1(HR.p25)}-${n1(HR.p75)}x; range ${n1(HR.min)}-${n1(HR.max)}x). By forward year: ${Object.entries(medByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. Trough years and one-offs (§4)', 'No trough years: the worst falls were FY23 (EPS ₹68.1 vs ₹76.2) and FY25 (₹75.6 vs ₹84.2), PVC inventory losses, not halvings. FY26\'s ₹14.4 cr labour-code charge (1.5% of profit) is left in; Screener\'s "exceptional" other income is treasury gains', 'Reported EPS'],
      ['3. Sector move (five years)', `Building-materials peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. Excluded: Supreme itself (${pc1(own5)}) and, as distorted, ${EXCL.map(s => shortName(s)).join(', ')} (as in KAJARIACER.ctx.js). Pipes sub-set has only two usable names (Astral, Finolex): sensitivity row`, `× ${k.toFixed(3)}`],
      ['4. Growth vs the street', `Street FY28E EPS ₹102-115 vs our ₹${n2(F.eps[1])}; the street applies 35-40x`, 'No adjustment (§7c); see sensitivities'],
      ['5. Peers', `Used peers' median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; Astral ${n1(P.ASTRAL.pe)}x, Finolex ${n1(P.FINPIPE.pe)}x; Supreme ${n1(P.SUPREMEIND.pe)}x trailing (Screener)`, 'Supreme trades between Astral and the rest'],
      ['6. Returns', 'ROE 16-28% in FY22-FY26 and ~18% in our forecasts vs an 11.9% cost of equity; no debt', 'Supports a premium, not a growth uplift'],
      ['7. Result (nearest half-turn)', `${n1(FM.median)}x × ${k.toFixed(3)} = ${n1(FM.median * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(FM.median)}x). Bear: 25th-percentile forward P/E with the move (${n1(HR.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { callout: `**Flag: the sector moved, Supreme did not.** Supreme's trailing P/E is ${pc1(own5)} below its own five-year median, the peers' median ${pc1(sector)} (Astral ${pc1(dr5.ASTRAL)}, Kajaria ${pc1(dr5.KAJARIACER)}). The rule applies the sector's move to Supreme's own median, so it reads the stock as expensive relative to the group. Its forward P/E history also has a regime in it: ~24-32x for forward years FY23-24 (dates Apr-2021 to Mar-2023), ~52-66x for FY25-26 (the 2023-24 re-rating), ${n1(POST.min)}-${n1(POST.max)}x in the last 12 months. On the 12-month window the method gives ${ALT.post12}x (₹${n0(tpAt(ALT.post12))}, HOLD); at the street's 35-40x our EPS gives ₹${n0(tpAt(35))}-${n0(tpAt(40))}. We publish the rule's answer and show these next to it.` },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(FM.median)}x median since 2021, ${n1(X.house.at(-1)[1])}x in Sep-2026`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'SOTP (sensitivity)', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), sotp.value, medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus treasury (SPL at book)`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%, SPL at book', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x: own ${n1(evMed)}x one-year-forward median since 2021 × the peers' ${pc1(sectorEv)} EV/EBITDA move) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target. The DCF gives ₹${n0(mv('dcf').value)} with the SPL stake at book; at market less 20% it would add ~₹${n0(splPs - 734 / X.shares)} a share, ~₹${n0(mv('dcf').value + splPs - 734 / X.shares)}. Heavy capex (₹700-1,000 cr a year) and a 14.5% margin leave little free cash flow: the DCF says today's price already pays for a lot of growth.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, own moves, sub-windows, peer sub-sets, SOTP and street multiples are shown, not blended into the base.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Treasury at Mar-27 (net cash + SPL at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. No debt, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed building-materials and pipe peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'SUPREMEIND' ? '**Supreme Industries**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ['FINPIPE', 'APOLLOPIPE'].includes(p.symbol) ? ' (not in set)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in (Cera and Prince standalone); trailing multiples scaled to the ${ASOF_TXT} close. Excluded from the sector move: Supreme (self), Prince Pipes and Greenlam (trough earnings), Greenpanel (FY26 loss). Finolex (pipes sensitivity) and Apollo Pipes (trough) shown for reference.` } },
  ],
};

module.exports = { street, valuation };
