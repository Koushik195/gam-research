// Havells India report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple from the stock's own forward P/E
// since Apr-2021 on EPS before one-offs x the appliance and electrical peers' five-year move, excluding Havells; EV/EBITDA and
// DCF cross-checks; sensitivities incl. the post-de-rating window; scenarios; peers).
const X = require('./HAVELLS.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, HA, HR, FM, POST, sector, sector12, sectorAll, sectorFour, sectorLg, k, dr5, dr12, P, PEERS, USED, EXCL, shortName, MED5,
  MULT, ALT, epsSep, evMed, evMULT, rest, ttmEbitda, ebitdaSep28, rating, ST, latest, medTp, ASOF_TXT, medByFy, own5, ownMed5, EPS_ADJ26, EPS_REP26, trailPe, trailPeAdj } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(MED5[s])}x)`;
const peerPe = medOf => medOf(USED.map(s => P[s].pe));
const ourAt = s => { const m = String(s.multiple).match(/(\d+(?:\.\d+)?)x/); return m ? tpAt(+m[1]) : '–'; };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street after Q1: two Buys, one Accumulate, one Neutral; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Four houses published after the Q1FY27 results in our sources, all within four days. BOB Capital (Buy, ₹1,530) and Anand Rathi (Buy, ₹1,379) use 45x FY28E EPS; Motilal Oswal (Neutral, ₹1,220) uses 40x; PL Capital (Accumulate, ₹1,319) runs a DCF that implies 40x FY28E. All four cut estimates for higher advertising, cost inflation and Lloyd. The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n0(price)}: the stock fell 14% after the notes were written (₹1,187 on 20-Jul). Targets have come down all year: Motilal Oswal ₹1,590 (Jan) → ₹1,340 (Apr) → ₹1,220 (Jul); PL ₹1,634 → ₹1,505 → ₹1,319.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const sens = [
  ['Post-de-rating window (12 months from 1-Oct-2025)', `Own forward median ${n1(POST.med)}x × peers' move vs their 12-month medians (${pc1(sector12)}) → ${ALT.post12}x`, tpAt(ALT.post12)],
  ['Street multiples on our EPS', '40x (Motilal Oswal, PL implied) / 45x (BOB, Anand Rathi) on our Sep-28E EPS', `${tpAt(40)} / ${tpAt(45)}`],
  ['Reported EPS (house forwardMedian, Goldi gain left in)', `Median ${n1(HR.med)}x (house function ${n1(FM.median)}x) × ${k.toFixed(3)} → ${ALT.reported}x`, tpAt(ALT.reported)],
  ['Sector move on all five other names (Voltas and Crompton included)', `${pc1(sectorAll)} → ${ALT.allFive}x`, tpAt(ALT.allFive)],
  ['Sector move on the four-name set incl. Havells (as in the LG report)', `${pc1(sectorFour)} → ${ALT.four}x`, tpAt(ALT.four)],
  ['LG Electronics India added to the peers', `${pc1(sectorLg)} → ${ALT.withLg}x`, tpAt(ALT.withLg)],
  ['Havells\' own de-rating instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.HAVELLS.pe)}x vs ${n1(ownMed5)}x five-year median (${pc1(own5)}) → ${ALT.ownMove}x`, tpAt(ALT.ownMove)],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(HA.med)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Havells' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.current ? '' : ' – before Q1FY27'}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.multiple ? ourAt(s) : '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A strong electrical franchise at a de-rated price; Lloyd and advertising hold earnings back; the house multiple assumes the market returns towards Havells\' own history'] },
    ], source: 'BOB Capital and PL Capital (reports read); Motilal Oswal (InvestmentGuru summary), Anand Rathi (DSIJ summary), ICICI Securities and Geojit (Trendlyne listing); n.d. = not disclosed. Sources and dates in the research file.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since Apr-2021', `Price ÷ next full-year EPS (reported to FY26, ours for FY27-28E), every fifth weekly close: median ${n1(HR.med)}x on reported EPS (house forwardMedian ${n1(FM.median)}x); no trough years (FY23 EPS ₹17.1 was above half the prior peak)`, 'Reported basis'],
      ['2. One-offs (§4)', `FY26 EPS ₹${n2(EPS_REP26)} includes the Goldi gain and the labour-code charge; before them ₹${n2(EPS_ADJ26)}. Restating the Apr-2024 to Mar-2025 points (forward year FY26) gives a median of ${n1(HA.med)}x (25th-75th percentile ${n1(HA.p25)}-${n1(HA.p75)}x; range ${n1(HA.min)}-${n1(HA.max)}x). Medians by forward year: ${Object.entries(medByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(HA.med)}x**`],
      ['3. Sector move (five years)', `Appliance and electrical peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. Excluded: Havells itself (${pc1(dr5.HAVELLS)}) and, as distorted, ${EXCL.map(s => `${shortName(s)} (${rup(D.peers.excluded[s].split(':')[0])})`).join(', ')}`, `× ${k.toFixed(3)}`],
      ['4. Growth vs the street', `Street FY28E EPS ₹30.6-33.1 vs our ₹${n2(F.eps[1])}; the street applies 40-45x`, 'No adjustment (§7c); see sensitivities'],
      ['5. Peers', `Used peers' median trailing P/E ${n1(peerPe(X.medOf))}x; Havells ${n1(P.HAVELLS.pe)}x trailing on reported EPS (${n1(trailPeAdj)}x before one-offs)`, 'Havells now trades in line with peers, below its own history'],
      ['6. Returns', 'ROE 17-19% in FY23-FY26 and 16-18% in our forecasts vs an 11.9% cost of equity; lower than in FY21-22 (21-22%)', 'Supports a premium, not a growth uplift'],
      ['7. Result (nearest half-turn)', `${n1(HA.med)}x × ${k.toFixed(3)} = ${n1(HA.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(HA.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(HA.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { callout: `**Regime-break flag (house rule for re-ratings and de-ratings).** Havells has de-rated: its trailing P/E is ${pc1(own5)} below its five-year median, far more than the three peers' ${pc1(sector)}, and its forward P/E fell from ~60x through FY26 to ~40x after April 2026 as Lloyd and advertising cut estimates. The house rule measures the sector, not the stock, so the base multiple (${MULT.base}x) assumes the market will again pay close to Havells' own history. On the 12 months since October 2025 the same method gives ${ALT.post12}x (₹${tpAt(ALT.post12)}); at the street's 40-45x our EPS gives ₹${tpAt(40)}-${tpAt(45)}. All of these are above today's price.` },
    { pair: [
      { type: 'line', title: `Forward P/E (EPS before one-offs): ${n1(HA.med)}x median since 2021, ${n1(X.fwdAdj.at(-1)[1])}x now`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HA.med, text: `Median: ${n1(HA.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before one-offs (FY26), GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: ${evMULT.base}x is Havells' ${n1(evMed)}x five-year median trailing EV/EBITDA, moved by the same ${pc1(sector)} and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26) to Sep-28E EBITDA (× ${rest.toFixed(3)}). The DCF gives ₹${n0(mv('dcf').value)} at an ${n1(V.ke)}% cost of equity and 6% terminal growth, about ${Math.round(mv('dcf').value / price * 100)}% of the share price. Both say the P/E target leans on a multiple the market paid when Havells grew faster and earned more. We publish it because the rule is the rule, and we show the lower numbers next to it.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, own moves, sub-windows, peer sub-sets and street multiples are shown, not blended into the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash at Mar-27 (incl. the Goldi stake)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. No debt, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed appliance and electrical peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'HAVELLS' ? '**Havells India**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : p.symbol === 'LGEINDIA' ? ' (sensitivity; vs median since Jan-26)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Excluded from the sector move: Havells (self), Voltas (trough earnings), Crompton (FY26 loss).` } },
  ],
};

module.exports = { street, valuation };
