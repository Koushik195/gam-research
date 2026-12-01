// Aegis Logistics report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple from the stock's own
// forward P/E history since Apr-2021 and the widened gas/infrastructure peers' move; EV/EBITDA and DCF cross-checks).
const X = require('./AEGISLOG.ctx');
const { D, F, n0, n1, pc, price, mv, MULT, evMULT, SENS, FM, peP25, peP75, byFyPe, fwdWeekly, peMove, evMove, kPe, kEv, sens, MV, MED5, P, PEERS, USED, EXCL, PR, shortName,
  epsSep, ebitdaSep, at, rating, ST, ASOF_TXT, evMed, evP25, evNow, fwdNow, sepNow, trailPe, exMed, wfEps, sotpView, avPerSh, medTp, shares } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = s => `${shortName(s)} ${pc(MV[s].pe)}`;
const CR = D.critiques;
const nciPerSh = 2729 / shares;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)}; MOSL values it at 35x Dec-27E EPS and calls it expensive`,
  blocks: [
    { p: `${D.street.coverage} ${D.street.method}` },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Thesis'], wide: [5], rows: [
      ...ST.map(s => [s.broker, sd(s.date), s.rating, n0(s.tp), s.method ? `${s.method} ${s.multiple} ${s.earningsYear}` : 'n.d.', s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${sd('2026-09-30')}**`, `**${rating}**`, '**{{dcf.tp|num}}**', `**P/E ${MULT.base}x Sep-28E**`, 'The rule multiple on EPS that assumes the war margin fades'] },
    ], source: 'MOSL 1QFY27 result update (PDF); JPMorgan via edgeX/CNBC-TV18 (19-Aug-2026); JM Financial via Trade Brains and Whalesbook (Jun-2026). n.d. = method not disclosed in our sources.' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['What the bulls say', 'What the bears say'], rows: CR.bull.map((x, i) => [x, CR.bear[i] || '']), source: CR.src } },
    { callout: `**Where we differ:** the gap is the multiple, not the near-term earnings. Our FY27E EPS equals MOSL's; our FY28E is ~17% lower. But MOSL pays 35x, a premium to every point of Aegis's own forward-P/E history except the last six months, while the house rule caps us at the stock's own median (${n1(FM.median)}x) moved by the sector.` },
  ],
};

const sensRows = [
  ['Ex-windfall history (FY27 forward EPS with distribution at ₹5,000/t all year, ₹' + n1(wfEps) + ' lower)', `${n1(exMed)}x × ${kPe.toFixed(3)} → ${SENS.exWf}x`, n0(at(SENS.exWf))],
  ['Natural peer set only (Petronet, GAIL, Concor)', `move ${pc(sens.natural)} → ${SENS.natural}x`, n0(at(SENS.natural))],
  ['Gas peers only (Petronet, GAIL, IGL, MGL, ATGL)', `move ${pc(sens.gas)} → ${SENS.gas}x`, n0(at(SENS.gas))],
  ['Set incl. Aegis Vopak (since listing)', `move ${pc(sens.withAvtl)} → ${SENS.withAvtl}x`, n0(at(SENS.withAvtl))],
  ['Sum of the parts: Aegis ex-AVTL at ' + MULT.base + 'x + AVTL stake at the 30-Sep close less 20%', `₹${n0(avPerSh)}/share stake × 0.8 + ex-AVTL EPS ₹${n1(epsSep.base - X.avEpsSep)} × ${MULT.base}x`, n0(sotpView)],
  ['MOSL\'s multiple on our EPS', '35x Sep-28E', n0(at(35))],
  ['Where the stock trades (our Sep-28E EPS)', `${n1(sepNow)}x`, n0(price)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS = {{dcf.tp|inr}}; the price assumes the war margin is permanent`,
  blocks: [
    { h: 'Method' },
    { p: `The street values Aegis on P/E (MOSL 35x Dec-27E). We use P/E on Sep-28E EPS (half FY28E, half FY29E: ₹${n1(epsSep.base)}). EV/EBITDA and DCF are cross-checks only (PLAYBOOK §4).` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since Apr-2021 (used)', `Price ÷ next full-year EPS (house forwardMedian): median ${n1(FM.median)}x (25th-75th ${n1(peP25)}-${n1(peP75)}x). Trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}. By forward year: ${Object.entries(byFyPe).map(([f, v]) => `${f} ${n1(v)}x`).join(', ')}. Trailing P/E looked higher (five-year median ${n1(MED5.AEGISLOG.pe)}x) because EPS grew ~30% a year`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. One-offs?', `No exceptional items of size. The FY26-27 war margin is a windfall, not a one-off (gRevlimid precedent, §7c): the base uses reported EPS; ex-windfall the median is ${n1(exMed)}x (sensitivity row)`, 'No change to the base'],
      ['3. Sector move', `Peers' P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(mvTxt).join(', ')}; median ${pc(peMove)}. The natural set (GSPL, Petronet, GAIL, Concor, Aegis Vopak) has three usable names (GSPL merged, no 30-Sep price; Aegis Vopak listed 2025), so per the thin-peer rule we widen to the gas set used for GAIL and ATGL. Gujarat Energy excluded (merger-distorted). Aegis itself (${pc(MV.AEGISLOG.pe)}) excluded`, `× ${kPe.toFixed(3)}`],
      ['4. Growth vs the price', `Our EPS goes from ₹25.6 (FY26) to ₹${n1(F.eps[2])} (FY29E), ~${Math.round((Math.pow(F.eps[2] / 25.59, 1 / 3) - 1) * 100)}% a year, as the windfall fades; management's 25% CAGR would justify more`, 'Not added (§7c)'],
      ['5. Peers', `Trailing P/E: ${USED.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Aegis Vopak ${n1(P.AEGISVOPAK.pe)}x; Aegis ${n1(trailPe)}x`, 'Aegis already at a premium to all but ATGL and AVTL'],
      ['6. Returns', 'ROE 15-17% (FY22-26), {{F.roe.1|pct}} in FY28E, vs a ~12% cost of equity: a modest excess return', 'Not added (§7c)'],
      ['7. Result (nearest half-turn)', `${n1(FM.median)}x × ${kPe.toFixed(3)} = ${n1(FM.median * kPe)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(FM.median)}x); bear: own 25th percentile × move (${n1(peP25)}x × ${kPe.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT}; GAM estimates for FY27-28E EPS in the forward series` } },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(fwdNow)}x FY28E now; median since 2021 ${n1(FM.median)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E (weekly)', values: fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median since Apr-21: ${n1(FM.median)}x` }, { v: MULT.base, text: `Target: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'SOTP view', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), sotpView, medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr less net debt and minorities`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, Ke {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (own forward median ${n1(evMed)}x × the peers' ${pc(evMove)} = ${evMULT.base}x; minorities deducted at book) agrees with the P/E target. The DCF is far lower (₹${n0(mv('dcf').value)}; ~₹${n0(nciPerSh)} more if minorities are not deducted twice, once in the tax line and once at book): with ₹1,500-2,200 cr a year of capex and margins back near ₹5,000/t, free cash flow is negative to FY29E and value depends on the terminal years. Only the sum-of-the-parts view (₹${n0(sotpView)}, AVTL at its own rich market price) and MOSL's 35x (₹${n0(at(35))}) come near the street. None reaches today's ₹${n0(price)}: the price needs management's ₹7,000/t margin and a multiple above anything in the stock's history.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, windows, sub-sets and other methods are shown, not used for the base.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27, less minorities at book', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Net cash at Mar-27 is negative because minorities (₹2,729 cr at Mar-26) are deducted as a debt-like claim.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'AEGISLOG' ? '**Aegis Logistics**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? ' (set)' : ''), n0(p.symbol === 'AEGISLOG' ? X.mcap : p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), pc(MV[p.symbol].pe), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Aegis Vopak's median is since its Jun-2025 listing. GSPL (merged) not shown.` } },
  ],
};

module.exports = { street, valuation };
