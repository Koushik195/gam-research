// Jyoti CNC report, part 5: the street and the valuation (P/E on Sep-28E EPS; recently listed: multiple from the stock's own
// forward P/E since 1-May-2024 x the capital-goods peers' move over the same window; EV/EBITDA and DCF cross-checks;
// sensitivities incl. the post-investigation, 12-month and since-listing windows; scenarios; peers).
const X = require('./JYOTICNC.ctx');
const { F, V, AS, n0, n1, n2, pc, pc1, price, mv, PEW, PE12, PEL, PEB, FMH, sector, SUB, k, drW, P, PEERS, EE_SET, DEF_SET, ENG_SET, shortName, MEDW, dr5,
  MULT, ALT, epsSep, evMed, evMULT, rest, ttmEbitda, ebitdaSep28, rating, ST, latest, medTp, ASOF_TXT, medByFy, own, ownMed, trailPe, tpAt } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(drW[s])} (${n1(P[s].pe)}x vs ${n1(MEDW[s])}x)`;
const ourAt = s => { const m = String(s.multiple || '').match(/(\d+(?:\.\d+)?)x/); if (!m || !s.on) return '–'; return n0(Math.round(+m[1] * F.eps[1] / 5) * 5); };
const lo = Math.min(...latest.map(s => s.tp)), hi = Math.max(...latest.map(s => s.tp));

// DCF with a lower working-capital ratio (sensitivity only; same formula as src/forecast.js dcf())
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
const dcfCheck = dcfAt(F.owcPct), dcf60 = dcfAt(60), dcf45 = dcfAt(45);
if (Math.abs(dcfCheck - V.blend.methods.find(m => m.key === 'dcf').value) > 15) throw new Error(`JYOTICNC dcf replica ${dcfCheck}`);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: four Buys standing on ${ASOF_TXT}, median target ₹${n0(medTp)}, below the share price`,
  blocks: [
    { p: `Coverage of Jyoti is thin. In our sources four houses had a current view on ${ASOF_TXT}, all Buy, with targets of ₹${n0(lo)}-${n0(hi)} (median ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ₹${n0(price)} close). Those that disclose a method use **P/E on FY28E**: Bajaj Broking 39x FY28E (₹984, 13-Aug-2026, after Q1) and Nirmal Bang 34x Jun-28E (₹976, 24-Jun-2026); YES Securities used 35x FY28E in its Oct-2025 initiation. Keynote (₹1,108, 10-Aug) and BP Wealth (₹888, 26-Jun) notes sit behind a login. Most targets were set when the stock traded at ₹650-840; it rose ~25% in the second half of August (MeitY approval of a ₹1,021 cr electronics-component investment on 17-Aug, a plant visit on 25-Aug) and now sits above most of them. Every broker treats the Huron investigation as a revenue-timing issue rather than a valuation one.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D_crit(), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};
function D_crit() { return X.D.critiques.map(r => [r]); }

const sens = [
  ['Post-investigation window (own median since 13-Apr-2026) – flagged regime break', `Own forward median ${n1(PEB.med)}x × peers' move vs their medians over the same window (${pc1(SUB.brk)}) → ${ALT.brk}x`, tpAt(ALT.brk)],
  ['12-month window (own median since 1-Oct-2025)', `Own forward median ${n1(PE12.med)}x × peers' 12-month move (${pc1(SUB.r12)}) → ${ALT.r12}x`, tpAt(ALT.r12)],
  ['Street multiples on our EPS', '34x (Nirmal Bang) / 39x (Bajaj) on our Sep-28E EPS', `${tpAt(34)} / ${tpAt(39)}`],
  ['Since listing (IPO months included)', `Own forward median ${n1(PEL.med)}x × ${k.toFixed(3)} → ${ALT.listing}x`, tpAt(ALT.listing)],
  ['House function (every fifth weekly close since May-2024)', `forwardMedian ${n1(FMH.median)}x × ${k.toFixed(3)} → ${ALT.house}x`, tpAt(ALT.house)],
  ['Peers\' five-year move instead of the same-window move', `${pc1(SUB.five)} → ${ALT.five}x`, tpAt(ALT.five)],
  ['Defence set (HAL report) instead', `${pc1(SUB.def)} → ${ALT.def}x`, tpAt(ALT.def)],
  ['Engineering products (AIA, Grindwell, Elgi) instead', `${pc1(SUB.eng)} → ${ALT.eng}x`, tpAt(ALT.eng)],
  ['All three groups together', `${pc1(SUB.all)} → ${ALT.all}x`, tpAt(ALT.all)],
  ['Jyoti\'s own move instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.JYOTICNC.pe)}x vs ${n1(ownMed)}x median since May-2024 (${pc1(own)}) → ${ALT.ownMove}x`, tpAt(ALT.ownMove)],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(PEW.med)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the street pays 34-39x and the cross-checks are far lower`,
  blocks: [
    { h: 'How the street values Jyoti CNC' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our FY28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.current ? '' : ' – superseded / reference'}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A strong Indian business at a multiple set by its own short history; lower earnings than the street, a far higher multiple'] },
    ], source: 'Bajaj Broking (read in full); Nirmal Bang (21-Jul-2026 coverage table; multiple from a press summary); Keynote and BP Wealth (Trendlyne listings); YES Securities (Oct-2025). n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; recently listed)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since 1-May-2024', `Listed Jan-2024: no five-year history, so we use the window since 1-May-2024 (IPO months skipped) on every weekly close (${PEW.n} points): price ÷ next full-year EPS, reported to FY26 and ours for FY27-28E. Median ${n1(PEW.med)}x (25th-75th percentile ${n1(PEW.p25)}-${n1(PEW.p75)}x; range ${n1(PEW.min)}-${n1(PEW.max)}x). No trough years. Turnaround rule: losses ended in FY23, before the window (forward EPS in it: FY25 ₹13.90, FY26 ₹14.78, then ours), so it does not apply. Medians by forward year: ${Object.entries(medByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(PEW.med)}x**`],
      ['2. Sector move (same window)', `Capital-goods peers (BHEL set) trailing P/E on ${ASOF_TXT} vs their own medians since 1-May-2024: ${EE_SET.map(drTxt).join(', ')}; median ${pc1(sector)}. No listed close peer exists (ACE, BFW unlisted). Defence and engineering sets shown as sensitivities.`, `× ${k.toFixed(3)}`],
      ['3. Growth vs the street', `Street FY28E EPS ₹25.2-26.6 vs our ₹${n2(F.eps[1])}; the street applies 34-39x`, 'No adjustment (§7c); see sensitivities'],
      ['4. Peers', `Base peers' median trailing P/E ${n1(X.medOf(EE_SET.map(s => P[s].pe)))}x; Jyoti ${n1(P.JYOTICNC.pe)}x trailing (${n1(trailPe)}x on the four quarters to Jun-2026)`, 'Jyoti trades at a premium to most capital-goods names'],
      ['5. Returns', 'ROE 18-21% in FY24-FY26 and ~16-19% in our forecasts vs a 13.1% cost of equity; cash returns far lower', 'Supports the business, not a premium (§7c)'],
      ['6. Result (nearest half-turn)', `${n1(PEW.med)}x × ${k.toFixed(3)} = ${n1(PEW.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['7. Bull / bear', `Bull: no sector move (${n1(PEW.med)}x). Bear: 25th-percentile forward P/E of the window with the move (${n1(PEW.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { callout: `**Regime-break flag – read this before using the target.** The rule's window is dominated by FY25-FY26, when the stock traded at ${n1(medByFy.FY26)}x and ${n1(medByFy.FY27)}x forward EPS. Forward P/E here uses the EPS actually delivered, and FY26 EPS (₹14.78) came in far below what the market expected in 2024-25, so those years look more expensive in hindsight than they were. Since the Huron investigation became public (13-Apr-2026) the stock has traded at ${n1(PEB.med)}x forward (median), which with the peers' same-window move gives ${ALT.brk}x and ₹${tpAt(ALT.brk)} – a SELL. The street's 34-39x on our EPS gives ₹${tpAt(34)}-${tpAt(39)}. We publish on the rule (PLAYBOOK §7c: regime breaks are shown, not substituted), but only the full post-listing window supports a target above the share price.` },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(PEW.med)}x median since May-2024, ${n1(X.house.at(-1)[1])}x now`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: PEW.med, text: `Median: ${n1(PEW.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS to FY26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr less net debt`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)} (${pc(mv('ev').vsTarget)} vs the target): ${evMULT.base}x is Jyoti's ${n1(evMed)}x trailing EV/EBITDA median since May-2024, moved by the same ${pc1(sector)} and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26) to Sep-28E EBITDA (× ${rest.toFixed(3)}), less net debt. The DCF gives only ₹${n0(mv('dcf').value)}: the engine holds working capital at FY26's ${n0(F.owcPct)}% of revenue, so most of each year's profit is reinvested in inventory and receivables. At 60% of revenue (roughly FY24's level) the DCF would be ₹${n0(dcf60)}; at 45%, ₹${n0(dcf45)}. Cash conversion, not the order book, decides what this business is worth.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [...sens, ['DCF with working capital at 60% / 45% of revenue', `Instead of ${n0(F.owcPct)}% (FY26)`, `${n0(dcf60)} / ${n0(dcf45)}`]], source: 'GAM Research. Per PLAYBOOK §7c, other windows, own moves, peer sub-sets and street multiples are shown, not blended into the base multiple.' } },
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
    ], source: 'GAM Research. The engine discounts at the cost of equity (13.1%, beta 1.1 chosen to reflect net debt and the investigation).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed capital-goods, defence and engineering peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs median since May-24', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'JYOTICNC' ? '**Jyoti CNC**' : shortName(p.symbol) + (EE_SET.includes(p.symbol) ? '' : DEF_SET.includes(p.symbol) ? ' (defence sensitivity)' : ' (engineering sensitivity)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', drW[p.symbol] != null ? pc(drW[p.symbol]) : 'n.a.', p.symbol !== 'JYOTICNC' && dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Used in the sector move: ${EE_SET.map(shortName).join(', ')}.` } },
  ],
};

module.exports = { street, valuation, dcf60, dcf45 };
