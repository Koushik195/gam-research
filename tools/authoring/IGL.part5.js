// Indraprastha Gas report, part 5: the street and the valuation (P/E on Sep-28E EPS, multiple derived from the stock's own
// forward P/E history since Apr-2021 and the gas peers' move; EV/EBITDA and DCF cross-checks; sensitivities; peers).
const X = require('./IGL.ctx');
const { D, F, V, n0, n1, pc, price, shares, mv, MULT, evMULT, SENS, FM, peP25, peP75, byFyPe, r12Med, r3Med, fwdWeekly, peMove, evMove, kPe, kEv, sens, MV, MED5, P, PEERS, USED, EXCL, shortName,
  epsSep, ebitdaSep, ncSep, at, rating, ST, stMed, ASOF_TXT, evMed, evP25, evNow, fwdNow, sepNow, trailPe, half, medOf, fyOf, OIB, cashPs } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = s => `${shortName(s)} ${pc(MV[s].pe)}`;
const CR = D.critiques;
const exFy27 = medOf(FM.series.filter(([d]) => fyOf(d) !== 2027).map(x => x[1])), SENSx27 = half(exFy27 * kPe);
const saSep = [1, 2].map(i => F.eps[i] - OIB.assoc[i] / shares + OIB.assocDiv[i] * (1 - OIB.statutory / 100) / shares).reduce((s, x) => s + x / 2, 0);
const streetStyle = Math.round((13 * saSep + 44) / 5) * 5;
const byDate = [...ST].sort((a, c) => (a.date < c.date ? 1 : -1));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: nine Buy/Accumulate and one Reduce; median target ₹${n1(stMed).replace('.0', '')}, mostly 11-14x standalone P/E plus the associates`,
  blocks: [
    { p: D.street.summary },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026 (latest note from each broker, May-Sep 2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Basis', 'Thesis'], wide: [6], rows: [
      ...byDate.map(s => [s.broker, sd(s.date), s.rating, n0(s.tp), s.multiple ? `${s.method} ${s.multiple}x` : s.method, s.on || '–', s.thesis]),
      { hl: true, cells: ['**Median**', '', '', `**${n1(stMed)}**`, '', '', `Range ₹${Math.min(...ST.map(s => s.tp))}-${Math.max(...ST.map(s => s.tp))}`] },
    ], source: 'Broker notes and press reports as cited in the text (Trendlyne, Business Today 20-May-2026, Moneycontrol). Elara (Accumulate ₹195, 15-Feb-2026, DCF) is pre-war and not counted.' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['What the bulls say', 'What the bears say'], rows: CR.bull.map((x, i) => [x, CR.bear[i] || '']), source: CR.src } },
  ],
};

const sensRows = [
  ['Own median over the last 12 months (Oct-2025 on) × the same peer move', `${n1(r12Med)}x × ${kPe.toFixed(3)} → ${SENS.r12}x`, n0(at(SENS.r12))],
  ['Own median excluding the year priced on our crisis-hit FY27E EPS (Apr-2025 to Mar-2026)', `${n1(exFy27)}x × ${kPe.toFixed(3)} → ${SENSx27}x`, n0(at(SENSx27))],
  ['Street style: 13x standalone-equivalent Sep-28E EPS + ₹44 for the associates (Motilal Oswal\'s method)', `13x ₹${n1(saSep)} + ₹44`, n0(streetStyle)],
  ['Where the stock trades today (on our Sep-28E EPS)', `${n1(sepNow)}x`, n0(price)],
  ['CGD peers only (MGL, ATGL)', `move ${pc(sens.cgdPe)} → ${SENS.cgd}x`, n0(at(SENS.cgd))],
  ['CGD peers incl. Gujarat Energy (merger-distorted)', `move ${pc(sens.cgdGujPe)} → ${SENS.cgdGuj}x`, n0(at(SENS.cgdGuj))],
  ['Gas set without ATGL (its five-year median includes the 2022 bubble)', `move ${pc(sens.exAtglPe)} → ${SENS.exAtgl}x`, n0(at(SENS.exAtgl))],
  ['Full gas set incl. Gujarat Energy', `move ${pc(sens.allPe)} → ${SENS.all}x`, n0(at(SENS.all))],
  ['DCF (cash flows, Ke 11.9%, g 5%; associates at book)', 'See below', n0(mv('dcf').value)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS = {{dcf.tp|inr}}; the stock trades at ${n1(sepNow)}x, far below its own history`,
  blocks: [
    { h: 'Method' },
    { p: `The street values IGL on one-year-forward P/E, so do we. Our target is ${MULT.base}x Sep-28E EPS (half FY28E, half FY29E: ₹${n1(epsSep.base)}, consolidated, so it already includes MNGL and CUGL). EV/EBITDA and DCF are cross-checks only (PLAYBOOK §4). Cash is not added separately: its income is in EPS.` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since Apr-2021 (used)', `Price ÷ next full-year EPS (house forwardMedian, bonus-adjusted): median ${n1(FM.median)}x (25th-75th ${n1(peP25)}-${n1(peP75)}x). Trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'} (FY27E EPS ₹${n1(F.eps[0])} is above half the FY24 peak of ₹14.2). By forward year: ${Object.entries(byFyPe).map(([f, v]) => `${f} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. Is the history distorted?', `Partly. The Apr-2025 to Mar-2026 points are priced on our FY27E EPS, cut by the 2026 gas shock, which lifts them to ${n1(byFyPe.FY27)}x; without that year the median is ${n1(exFy27)}x. Over the last 12 months ${n1(r12Med)}x; since Oct-2023 ${n1(r3Med)}x. The rule catches only troughs below half of peak EPS, so we apply it as written and show the alternatives`, 'No change to the base (§7c)'],
      ['3. Sector move', `Peers' P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(mvTxt).join(', ')}; median ${pc(peMove)}. The CGD set has only two usable names (Gujarat Gas merged into Gujarat Energy in May-2026 and is distorted: ${pc(MV.GUJENERGY.pe)}), so per the thin-peer rule it widens to the gas group (GAIL, Petronet LNG), as in our GAIL and ATGL reports. IGL itself (${pc(MV.IGL.pe)}) is excluded`, `× ${kPe.toFixed(3)}`],
      ['4. Growth vs the price', `EPS ₹11.07 (FY26) → ₹${n1(F.eps[2])} (FY29E), ~${Math.round((Math.pow(F.eps[2] / 11.07, 1 / 3) - 1) * 100)}% a year from a depressed FY27E; volume ~6%`, 'Not added (§7c); shown in the text'],
      ['5. Peers', `Trailing P/E: ${USED.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; IGL ${n1(P.IGL.pe)}x`, 'IGL in line with MGL'],
      ['6. Returns', 'ROE ~11-14% FY27-29E against an 11.9% cost of equity; ~₹31 a share of cash earning ~6%', 'Not added (§7c)'],
      ['7. Result (nearest half-turn)', `${n1(FM.median)}x × ${kPe.toFixed(3)} = ${n1(FM.median * kPe)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(FM.median)}x); bear: own 25th percentile × move (${n1(peP25)}x × ${kPe.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT}; GAM estimates for FY27-28E EPS in the forward series` } },
    { pair: [
      { type: 'line', title: `Forward P/E since 2021: ${n1(fwdNow)}x FY28E now; median ${n1(FM.median)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E (weekly)', values: fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median since Apr-21: ${n1(FM.median)}x` }, { v: MULT.base, text: `Target: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS (bonus-adjusted), GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median', 'Street style (13x + JVs)', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), stMed, streetStyle, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr plus net treasury ₹${n0(ncSep)} cr (engine basis)`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, Ke {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (own forward median since 2021 ${n1(evMed)}x × the peers' ${pc(evMove)} = ${evMULT.base}x) agrees with the P/E target; today the stock trades at ~${n1(evNow)}x Sep-28E EBITDA net of cash. The DCF (₹${n0(mv('dcf').value)}) is lower because it values the associates at book (₹1,791 cr, ~₹13 a share, against ₹28-44 in broker SOTPs) and fades margins to ~₹6/scm. The street median (₹${n1(stMed)}) sits between. Our target is above the street because we apply IGL's own five-year multiple (less the sector move); the brokers apply 11-14x. The gap is a judgement about whether the market will pay IGL's history again once margins recover.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows, peer sub-sets and broker multiples are shown, not used for the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27 (cash, funds and associates at book, less leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF excludes treasury and associate income; the cost of equity is the discount rate (no debt). The engine\'s working capital moves with revenue, so the FY27E price rise releases ~₹850 cr of cash; actual release is likely smaller (customer deposits do not scale with gas prices).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers: city gas and gas (sector-move set) at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Five-year median P/E', 'P/E vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'IGL' ? '**Indraprastha Gas**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? ' (set)' : ''), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), n1(MED5[p.symbol].pe), pc(MV[p.symbol].pe), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Gujarat Energy's figures are restated for the May-2026 merger. GSPL (merged) and GSPL Transmission (new listing) not shown.` } },
  ],
};

module.exports = { street, valuation, streetStyle, exFy27, SENSx27, saSep };
