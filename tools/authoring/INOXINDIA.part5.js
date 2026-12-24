// INOX India report, part 5: the street and the valuation (P/E on Sep-28E EPS; recently listed: multiple from the stock's own
// forward P/E since 1-Apr-2024 x the capital-goods peers' move over the same window; EV/EBITDA and DCF cross-checks;
// sensitivities incl. the post-space-order, 12-month and since-listing windows; scenarios; peers).
const X = require('./INOXINDIA.ctx');
const { F, V, AS, n0, n1, n2, pc, pc1, price, mv, PEW, PE12, PEL, PEB, FMH, sector, SUB, k, drW, P, PEERS, EE_SET, DEF_SET, ENG_SET, shortName, MEDW, dr5,
  MULT, ALT, epsSep, evMed, evMULT, rest, ttmEbitda, ebitdaSep28, rating, ST, latest, medTp, ASOF_TXT, medByFy, own, ownMed, trailPe, tpAt, mncl, SYM } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(drW[s])} (${n1(P[s].pe)}x vs ${n1(MEDW[s])}x)`;
const epsOn = on => ({ FY27E: F.eps[0], FY28E: F.eps[1], 'Jun-28E': 0.75 * F.eps[1] + 0.25 * F.eps[2] }[on]);
const ourAt = s => { const m = String(s.multiple || '').match(/(\d+(?:\.\d+)?)x/); const e = epsOn(s.on); if (!m || !e) return '–'; return n0(Math.round(+m[1] * e / 5) * 5); };
const lo = Math.min(...latest.map(s => s.tp)), hi = Math.max(...latest.map(s => s.tp));
const tpStreet50 = tpAt(50);

// DCF with a higher working-capital ratio (sensitivity only; same formula as src/forecast.js dcf())
function dcfAt(owcPct) {
  const d = AS.dcf, ke = V.ke, t = AS.taxRate[2] / 100, n = F.years.length; let s = F.sales[0], pv = 0, last;
  for (let i = 1; i <= d.years; i++) {
    let g, m, cx;
    if (i < n) { g = F.salesGrowth[i]; m = F.ebitdaMargin[i]; cx = F.capex[i] / F.sales[i] * 100; } else { const f = (i - n + 1) / (d.years - n + 1); g = F.salesGrowth[n - 1] + (d.fadeGrowthTo - F.salesGrowth[n - 1]) * f; m = F.ebitdaMargin[n - 1] + (d.fadeMarginTo - F.ebitdaMargin[n - 1]) * f; const c0 = F.capex[n - 1] / F.sales[n - 1] * 100; cx = c0 + (d.fadeCapexPctTo - c0) * f; }
    s *= 1 + g / 100; const dep = s * d.depPctOfSales / 100, fcff = (s * m / 100 - dep) * (1 - t) + dep - s * cx / 100 - owcPct / 100 * s * (g / (100 + g));
    pv += fcff / Math.pow(1 + ke / 100, i - 0.5); last = fcff;
  }
  const tv = last * (1 + d.terminalGrowth / 100) / ((ke - d.terminalGrowth) / 100) / Math.pow(1 + ke / 100, d.years);
  return Math.round((pv + tv + V.netCash) / F.shares * Math.pow(1 + ke / 100, 0.5) / 10) * 10;
}
const dcfCheck = dcfAt(F.owcPct), dcf40 = dcfAt(40), dcf20 = dcfAt(20);
if (Math.abs(dcfCheck - mv('dcf').value) > 15) throw new Error(`INOXINDIA dcf replica ${dcfCheck} vs ${mv('dcf').value}`);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: all Buy, but only one note after Q1; median of current targets ₹${n0(medTp)}, below the share price`,
  blocks: [
    { p: `Coverage is thin and mostly stale. Four houses published a view in the twelve months to ${ASOF_TXT}, all Buy, with targets of ₹${n0(lo)}-${n0(hi)} (median ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ₹${n0(price)} close). Only MNCL updated after Q1FY27: Buy, ₹${n0(mncl.tp)} (5-Aug-2026), the average of **50x P/E and 40x EV/EBITDA on Jun-28E**; it had used 40x / 30x on FY28E in May and raised its multiples as the space orders arrived. The others set targets when the stock was ~₹1,150-1,180: Eastern 46x FY27E (₹1,656, Feb-2026), Systematix 48x FY27E (₹1,636, Oct-2025), ICICI Securities ₹1,400 (Feb-2026; method behind a login). The method is clear: **P/E on one-year-forward or FY28E EPS**, with EV/EBITDA alongside. The stock rose ${n0(X.rise12)}% in the twelve months to ${ASOF_TXT} and now trades above every target except MNCL's.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: X.D.critiques.map(r => [r]), source: 'Company filings and calls as cited; GAM Research' } },
  ],
};

const sens = [
  ['Post-space-order window (own median since 14-May-2026) – flagged regime break', `Own forward median ${n1(PEB.med)}x × peers' move vs their medians over the same window (${pc1(SUB.brk)}) → ${ALT.brk}x`, tpAt(ALT.brk)],
  ['12-month window (own median since 1-Oct-2025)', `Own forward median ${n1(PE12.med)}x × peers' 12-month move (${pc1(SUB.r12)}) → ${ALT.r12}x`, tpAt(ALT.r12)],
  ['Street multiples on our EPS', '46x (Eastern) / 48x (Systematix) / 50x (MNCL) on our Sep-28E EPS', `${tpAt(46)} / ${tpAt(48)} / ${tpStreet50}`],
  ['Since listing (IPO months included)', `Own forward median ${n1(PEL.med)}x × ${k.toFixed(3)} → ${ALT.listing}x`, tpAt(ALT.listing)],
  ['House function (every fifth weekly close since Apr-2024)', `forwardMedian ${n1(FMH.median)}x × ${k.toFixed(3)} → ${ALT.house}x`, tpAt(ALT.house)],
  ['Peers\' five-year move instead of the same-window move', `${pc1(SUB.five)} → ${ALT.five}x`, tpAt(ALT.five)],
  ['Defence set (HAL report) instead', `${pc1(SUB.def)} → ${ALT.def}x`, tpAt(ALT.def)],
  ['Engineering products (AIA, Grindwell, Elgi) instead', `${pc1(SUB.eng)} → ${ALT.eng}x`, tpAt(ALT.eng)],
  ['All three groups together', `${pc1(SUB.all)} → ${ALT.all}x`, tpAt(ALT.all)],
  ['INOX\'s own move instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P[SYM].pe)}x vs ${n1(ownMed)}x median since Apr-2024 (${pc1(own)}) → ${ALT.ownMove}x`, tpAt(ALT.ownMove)],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(PEW.med)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values INOX India' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s P/E to our EPS for the same year (Jun-28E = ¾ FY28E + ¼ FY29E).' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.current ? '' : ' – superseded / reference'}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A good, steady business; the share price already assumes the space orders repeat'] },
    ], source: 'MNCL (read in full); Eastern Financiers (read in full); Systematix (Business Standard, 10-Oct-2025); ICICI Securities and JM Financial (Trendlyne listings). n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; recently listed)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since 1-Apr-2024', `Listed Dec-2023: no five-year history, so we use the window since 1-Apr-2024 (IPO months skipped) on every weekly close (${PEW.n} points): price ÷ next full-year EPS, reported FY25-26 and ours for FY27-28E. Median ${n1(PEW.med)}x (25th-75th percentile ${n1(PEW.p25)}-${n1(PEW.p75)}x; range ${n1(PEW.min)}-${n1(PEW.max)}x). No trough years; not a turnaround. Medians by forward year: ${Object.entries(medByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(PEW.med)}x**`],
      ['2. Sector move (same window)', `Capital-goods peers (BHEL set) trailing P/E on ${ASOF_TXT} vs their own medians since 1-Apr-2024: ${EE_SET.map(drTxt).join(', ')}; median ${pc1(sector)}. No listed close peer in our data (Chart Industries is US-listed). Defence and engineering sets shown as sensitivities.`, `× ${k.toFixed(3)}`],
      ['3. Growth vs the street', `MNCL FY28E EPS ₹${n2(mncl.eps.FY28E)} vs our ₹${n2(F.eps[1])}; MNCL applies 50x Jun-28E`, 'No adjustment (§7c); see sensitivities'],
      ['4. Peers', `Base peers' median trailing P/E ${n1(X.medOf(EE_SET.map(s => P[s].pe)))}x; INOX ${n1(P[SYM].pe)}x trailing (${n1(trailPe)}x on the four quarters to Jun-2026)`, 'INOX trades at a premium to most capital-goods names'],
      ['5. Returns', 'ROE 26-33% in FY24-26 and ~22-24% in our forecasts vs a 12.5% cost of equity, on a net-cash balance sheet', 'Supports the business, not an extra premium (§7c)'],
      ['6. Result (nearest half-turn)', `${n1(PEW.med)}x × ${k.toFixed(3)} = ${n1(PEW.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['7. Bull / bear', `Bull: no sector move (${n1(PEW.med)}x). Bear: 25th-percentile forward P/E of the window with the move (${n1(PEW.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { callout: `**Regime-break flag – read this before using the target.** For most of its listed life INOX traded at 36-45x forward EPS. After the Q4FY26 call disclosed the first US space order (13-May-2026), and as further space orders followed in June-July, it re-rated to ${n1(PEB.med)}x (median since 14-May-2026) and ${n1(X.house.at(-1)[1])}x on ${ASOF_TXT}. With the peers' same-window move that window gives ${ALT.brk}x and ₹${tpAt(ALT.brk)}, still below the price; MNCL's 50x on our EPS gives ₹${tpStreet50}. We publish on the rule (PLAYBOOK §7c: regime breaks are shown, not substituted). The market is paying for the space business to become a recurring one; our forecasts do not yet assume that.` },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(PEW.med)}x median since Apr-2024, ${n1(X.house.at(-1)[1])}x now`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: PEW.med, text: `Median: ${n1(PEW.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS to FY26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)} (${pc(mv('ev').vsTarget)} vs the target): ${evMULT.base}x is INOX's ${n1(evMed)}x trailing EV/EBITDA median since Apr-2024, moved by the same ${pc1(sector)} and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26) to Sep-28E EBITDA (× ${rest.toFixed(3)}), plus net cash. The DCF gives ₹${n0(mv('dcf').value)}: a 12.5% cost of equity and a fade to 9% growth cannot support a ~50x P/E. The engine holds working capital at FY26's ${n0(F.owcPct)}% of revenue; if project work keeps tying up cash and the ratio rose to 40%, the DCF would be ₹${n0(dcf40)} (₹${n0(dcf20)} at 20%). Every cross-check is below the share price.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [...sens, ['DCF with working capital at 40% / 20% of revenue', `Instead of ${n0(F.owcPct)}% (FY26)`, `${n0(dcf40)} / ${n0(dcf20)}`]], source: 'GAM Research. Per PLAYBOOK §7c, other windows, own moves, peer sub-sets and street multiples are shown, not blended into the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. The engine discounts at the cost of equity (12.5%, beta 1.0); INOX has net cash, so this equals its WACC.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed capital-goods, defence and engineering peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs median since Apr-24', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === SYM ? '**INOX India**' : shortName(p.symbol) + (EE_SET.includes(p.symbol) ? '' : DEF_SET.includes(p.symbol) ? ' (defence sensitivity)' : ENG_SET.includes(p.symbol) ? ' (engineering sensitivity)' : ' (not used)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', drW[p.symbol] != null ? pc(drW[p.symbol]) : 'n.a.', p.symbol !== SYM && dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Used in the sector move: ${EE_SET.map(shortName).join(', ')}.` } },
  ],
};

module.exports = { street, valuation, dcf40, dcf20 };
