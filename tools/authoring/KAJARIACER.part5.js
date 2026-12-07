// Kajaria Ceramics report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple from the stock's own forward P/E
// since Apr-2021 on EPS before one-offs × the building-materials peers' five-year move, excluding Kajaria and distorted peers;
// EV/EBITDA and DCF cross-checks; sensitivities incl. the post-de-rating window and peer sub-sets; scenarios; peers).
const X = require('./KAJARIACER.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, HA, HR, FM, POST, sector, sector12, sectorEv, SUB, k, dr5, ev5, P, PEERS, USED, EXCL, shortName, MED5,
  MULT, ALT, epsSep, evMed, evMULT, ttmEbitda, ebitdaSep28, rating, ST, latest, postQ1, medTp, medTpQ1, ASOF_TXT, medByFy, own5, ownMed5, EPS_ADJ, EPS_REP, trailPe, hi52, lo52 } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(MED5[s])}x)`;
const ourAt = s => { const m = String(s.multiple || '').match(/(\d+(?:\.\d+)?)x/); return m ? tpAt(+m[1]) : '–'; };
const postTps = postQ1.map(s => s.tp).sort((a, c) => a - c);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: six Buys, a Hold, a Reduce and a Sell; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Nine houses had a standing view on ${ASOF_TXT} that was published after the FY26 results. The five notes written after the Q1FY27 results (31-Jul to 8-Aug-2026) are all Buys with targets of ₹${n0(postTps[0])}-${n0(postTps.at(-1))} (median ₹${n0(medTpQ1)}): PL Capital upgraded to Buy (34x Mar-28E EPS), Motilal Oswal 30x FY28E, ICICI Direct 35x FY28E, Arihant 30x FY29E, Sushil Finance ~41x FY28E. The sceptics wrote before Q1: HDFC Securities (Reduce, ₹1,200 on 30x Sep-28E; "no structural shift in the competitive landscape"), BOB Capital (Hold, ₹1,140) and ICICI Securities' institutional desk (Sell, ₹1,072, May-2026). The median of all nine is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n0(price)}. The stock traded between ₹${n0(lo52)} and ₹${n0(hi52)} in the year to 30-Sep (weekly closes).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const sens = [
  ['Post-de-rating window (12 months from 1-Oct-2025)', `Own forward median ${n1(POST.med)}x × peers' move vs their 12-month medians (${pc1(sector12)}) → ${ALT.post12}x`, tpAt(ALT.post12)],
  ['Street multiples on our Sep-28E EPS', '30x (Motilal Oswal, Arihant, HDFC Securities) / 35x (ICICI Direct; PL 34x)', `${tpAt(30)} / ${tpAt(35)}`],
  ['Reported EPS (one-offs left in)', `Median ${n1(HR.med)}x (house forwardMedian ${n1(FM.median)}x → ${ALT.house}x) × ${k.toFixed(3)} → ${ALT.reported}x`, tpAt(ALT.reported)],
  ['Tiles and bathware peers only (Cera, Somany)', `${pc1(SUB.tiles)} → ${ALT.tiles}x`, tpAt(ALT.tiles)],
  ['Pipes peers only (Astral, Supreme)', `${pc1(SUB.pipes)} → ${ALT.pipes}x`, tpAt(ALT.pipes)],
  ['Wood-panel peers only (Century Ply, Stylam)', `${pc1(SUB.panels)} → ${ALT.panels}x`, tpAt(ALT.panels)],
  ['Without Century Ply (FY25 trough inside its window)', `${pc1(SUB.exCentury)} → ${ALT.exCentury}x`, tpAt(ALT.exCentury)],
  ['All nine names, distorted ones included', `${pc1(SUB.all9)} → ${ALT.all9}x`, tpAt(ALT.all9)],
  ['Carysil added to the six', `${pc1(SUB.withCarysil)} → ${ALT.withCarysil}x`, tpAt(ALT.withCarysil)],
  ['Kajaria\'s own de-rating instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.KAJARIACER.pe)}x vs ${n1(ownMed5)}x five-year median (${pc1(own5)}) → ${ALT.ownMove}x`, tpAt(ALT.ownMove)],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(HA.med)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Kajaria' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.current ? '' : ' – before FY26 results'}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.multiple ? ourAt(s) : '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'The tile leader at a de-rated price while Morbi\'s gas shock lasts; the house multiple assumes the market returns towards Kajaria\'s own history'] },
    ], source: 'PL Capital, ICICI Direct, Arihant Capital, Sushil Finance and HDFC Securities (reports read); Motilal Oswal (DSIJ summary); IDBI Capital, BOB Capital, ICICI Securities and Geojit (Trendlyne listing); n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since Apr-2021', `Price ÷ next full-year EPS (reported to FY26, ours for FY27-28E), every fifth weekly close: median ${n1(HR.med)}x on reported EPS (house forwardMedian ${n1(FM.median)}x). No trough years: FY25 EPS ₹18.48 is above half of FY24's ₹26.50; the FY23 gas spike cut EPS by 9%`, 'Reported basis'],
      ['2. One-offs (§4)', `FY25 carried the plywood exit (EPS ₹${n2(EPS_REP[2025])} reported, ₹${n2(EPS_ADJ[2025])} from continuing operations); FY26 the labour code, the Kerovit fraud and a JV loan write-off (₹${n2(EPS_REP[2026])} reported, ₹${n2(EPS_ADJ[2026])} before one-offs). On EPS before one-offs the median is ${n1(HA.med)}x (25th-75th percentile ${n1(HA.p25)}-${n1(HA.p75)}x; range ${n1(HA.min)}-${n1(HA.max)}x). By forward year: ${Object.entries(medByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(HA.med)}x**`],
      ['3. Sector move (five years)', `Building-materials peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. Excluded: Kajaria itself (${pc1(dr5.KAJARIACER)}) and, as distorted, ${EXCL.map(s => `${shortName(s)} (${rup(D.peers.excluded[s].split(':')[0])})`).join(', ')}`, `× ${k.toFixed(3)}`],
      ['4. Growth vs the street', `Street FY28E EPS ~₹39-50 vs our ₹${n2(F.eps[1])}; the street applies 30-35x`, 'No adjustment (§7c); see sensitivities'],
      ['5. Peers', `Used peers' median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; tile peers Somany ${n1(P.SOMANYCERA.pe)}x and Cera ${n1(P.CERA.pe)}x; Kajaria ${n1(P.KAJARIACER.pe)}x trailing (Screener)`, 'Kajaria trades above its tile peers, below its own history'],
      ['6. Returns', 'ROE 11-19% in FY22-FY26 (11% in FY25) and ~21% in our forecasts vs an 11.9% cost of equity; net cash', 'Supports a premium, not a growth uplift'],
      ['7. Result (nearest half-turn)', `${n1(HA.med)}x × ${k.toFixed(3)} = ${n1(HA.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(HA.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(HA.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { callout: `**Regime-break flag (house rule for re-ratings and de-ratings).** Kajaria's forward P/E medians by forward year were ${Object.values(medByFy).slice(0, 4).map(n1).join(', ')}x for dates from Apr-2021 to Mar-2025 (while earnings were flat to falling) and it has been ${n1(POST.min)}-${n1(POST.max)}x since October 2025. Its trailing P/E is ${pc1(own5)} below its five-year median, almost twice the peers' ${pc1(sector)}. The house rule measures the sector, not the stock, so the base multiple (${MULT.base}x) assumes the market will again pay close to Kajaria's own history. On the 12 months since October 2025 the same method gives ${ALT.post12}x (₹${tpAt(ALT.post12)}, below the share price); at the street's 30-35x our EPS gives ₹${tpAt(30)}-${tpAt(35)}. We publish the rule's answer and show these next to it.` },
    { pair: [
      { type: 'line', title: `Forward P/E (EPS before one-offs): ${n1(HA.med)}x median since 2021, ${n1(X.fwdAdj.at(-1)[1])}x in Sep-2026`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HA.med, text: `Median: ${n1(HA.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before one-offs (FY25-26), GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: ${evMULT.base}x is Kajaria's ${n1(evMed)}x one-year-forward EV/EBITDA median since 2021, moved by the peers' ${pc1(sectorEv)} five-year EV/EBITDA move. The DCF gives ₹${n0(mv('dcf').value)} at an ${n1(V.ke)}% cost of equity and 6% terminal growth, ${pc((mv('dcf').value / price - 1) * 100)} vs the share price: at today's margins and 9% long-run growth, the cash flows support roughly the current price, not the target. The P/E target leans on a multiple the market paid when it expected faster growth. We publish it because the rule is the rule, and show the lower numbers next to it.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, own moves, sub-windows, peer sub-sets and street multiples are shown, not blended into the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash at Mar-27 (after the buyback)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Net cash, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed building-materials peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'KAJARIACER' ? '**Kajaria Ceramics**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ['ORIENTBELL', 'CARYSIL'].includes(p.symbol) ? ' (not in set)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in (Cera standalone); trailing multiples scaled to the ${ASOF_TXT} close. Excluded from the sector move: Kajaria (self), Prince Pipes and Greenlam (trough earnings), Greenpanel (FY26 loss). Orient Bell (trough EPS FY24-25) and Carysil (not grouped by brokers) shown for reference.` } },
  ],
};

module.exports = { street, valuation };
