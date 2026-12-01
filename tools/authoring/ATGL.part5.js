// Adani Total Gas report, part 5: the street and the valuation (P/E on Sep-28E EPS, multiple derived from the stock's own
// forward P/E history since Apr-2021 and the gas peers' move; EV/EBITDA and DCF cross-checks; sensitivities; peers).
const X = require('./ATGL.ctx');
const { D, F, V, n0, n1, pc, price, mv, MULT, evMULT, SENS, FM, peP25, peP75, byFyPe, preShare, postMed, r12Med, fwdWeekly, peMove, evMove, kPe, kEv, sens, MV, MVP, P, PEERS, USED, EXCL, PR, shortName,
  epsSep, ebitdaSep, ndSep, at, rating, ST, ASOF_TXT, evMed, evP25, evPost, evNow, fwdNow, sepNow, trailPe } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = s => `${shortName(s)} ${pc(MV[s].pe)}`;
const CR = D.critiques;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no current coverage of ATGL; city gas peers are valued at 11-15x forward P/E',
  blocks: [
    { p: `${D.street.summary} ${D.street.unverified}` },
    { exhibit: { type: 'table', title: 'How the street values the listed city gas companies (method evidence)', head: ['Broker and stock', 'Method and target'], wide: [1], rows: D.street.cgdMethods, source: D.street.cgdMethodsSrc } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['What the bulls say', 'What the bears say'], rows: CR.bull.map((x, i) => [x, CR.bear[i] || '']), source: CR.src } },
  ],
};

const sensRows = [
  ['Own median since Apr-2023 (after the Hindenburg crash) × peers\' move over the same window', `${n1(postMed)}x × ${(1 + sens.postPe / 100).toFixed(3)} (peers ${pc(sens.postPe)} vs their medians since Apr-2023) → ${SENS.post}x`, n0(at(SENS.post))],
  ['Own median over the last 12 months (Oct-2025 on)', `${n1(r12Med)}x × ${kPe.toFixed(3)} → ${SENS.r12}x`, n0(at(SENS.r12))],
  ['Where the stock trades today (on our Sep-28E EPS)', `${n1(sepNow)}x`, n0(price)],
  ['CGD peers only (IGL, MGL)', `move ${pc(sens.cgdPe)} → ${SENS.cgd}x`, n0(at(SENS.cgd))],
  ['CGD peers incl. Gujarat Energy (merger-distorted)', `move ${pc(sens.cgdGujPe)} → ${SENS.cgdGuj}x`, n0(at(SENS.cgdGuj))],
  ['Full gas set incl. Gujarat Energy', `move ${pc(sens.allPe)} → ${SENS.all}x`, n0(at(SENS.all))],
  ['City gas peers\' multiple (IGL/MGL trade at ~15x trailing; brokers use 11-15x forward)', '15x Sep-28E EPS', n0(at(15))],
  ['DCF (cash flows, Ke 12.8%, g 6%)', 'See below', n0(mv('dcf').value)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the house rule gives ${MULT.base}x Sep-28E EPS = {{dcf.tp|inr}}; almost every other yardstick says far less`,
  blocks: [
    { h: 'Method' },
    { p: `With no current broker coverage, we use the method the street applies to the listed city gas companies: P/E on one-year-forward EPS. Our target is ${MULT.base}x Sep-28E EPS (half FY28E, half FY29E: ₹${n1(epsSep.base)}). EV/EBITDA and DCF are cross-checks only (PLAYBOOK §4).` },
    { exhibit: { type: 'table', title: 'ATGL notes on file (both stale on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Thesis'], wide: [5], rows: [
      ...ST.map(s => [s.broker, sd(s.date), s.rating, n0(s.tp), s.method, s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${sd('2026-09-30')}**`, `**${rating}**`, '**{{dcf.tp|num}}**', `**P/E ${MULT.base}x Sep-28E**`, 'House rule as written; see the sensitivities: the result rests on what the market paid in 2021-23'] },
    ], source: 'Trendlyne research-report list for ATGL (stale notes shown, not used for a median)' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since Apr-2021 (used)', `Price ÷ next full-year EPS (house forwardMedian): median ${n1(FM.median)}x (25th-75th ${n1(peP25)}-${n1(peP75)}x). Trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'} (EPS never fell below half its prior three-year high). By forward year: ${Object.entries(byFyPe).map(([f, v]) => `${f} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. Is the history distorted?', `Yes. ${Math.round(preShare * 100)}% of the points are from before the Hindenburg report (Apr-2021 to Jan-2023), when the stock traded at 200-640x forward EPS. Since Apr-2023 the median is ${n1(postMed)}x; over the last 12 months ${n1(r12Med)}x. The rule has no test for a valuation (rather than earnings) break, so per our brief we apply it as written and show the alternatives as sensitivity rows`, 'No change to the base (§7c)'],
      ['3. Sector move', `Peers' P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(mvTxt).join(', ')}; median ${pc(peMove)}. The CGD set has only two usable names (Gujarat Gas merged into Gujarat Energy in May-2026 and is distorted: ${pc(MV.GUJENERGY.pe)}), so per the thin-peer rule it widens to the gas group (GAIL, Petronet LNG). ATGL itself (${pc(MV.ATGL.pe)}) is excluded`, `× ${kPe.toFixed(3)}`],
      ['4. Growth vs the price', `Our EPS grows from ₹5.96 (FY26) to ₹${n1(F.eps[2])} (FY29E), ~${Math.round((Math.pow(F.eps[2] / 5.96, 1 / 3) - 1) * 100)}% a year; a ${MULT.base}x multiple is a PEG of ~${n1(MULT.base / ((Math.pow(F.eps[2] / 5.96, 1 / 3) - 1) * 100))}`, 'Not added (§7c); shown in the text'],
      ['5. Peers', `Trailing P/E: ${USED.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; ATGL ${n1(P.ATGL.pe)}x`, 'ATGL at 7-10x its peers'],
      ['6. Returns', 'ROE 14% in FY26 and 12-13% FY27-29E, about equal to our 12.8% cost of equity: no excess return to capitalise', 'Not added (§7c)'],
      ['7. Result (nearest half-turn)', `${n1(FM.median)}x × ${kPe.toFixed(3)} = ${n1(FM.median * kPe)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(FM.median)}x); bear: own 25th percentile × move (${n1(peP25)}x × ${kPe.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT}; GAM estimates for FY27-28E EPS in the forward series` } },
    { pair: [
      { type: 'line', title: `Forward P/E since 2021: ${n1(fwdNow)}x FY28E now; median ${n1(FM.median)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E (weekly)', values: fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median since Apr-21: ${n1(FM.median)}x` }, { v: postMed, text: `Since Apr-23: ${n1(postMed)}x` }], source: 'Screener.in weekly prices; reported EPS, GAM estimates FY27-28E. The 2022 spike (500x+) is the pre-Hindenburg valuation.' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'Post-2023 P/E window', 'DCF', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), at(SENS.post), Math.round(mv('dcf').value), price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr less net debt (engine basis)`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (own forward median since 2021 ${n1(evMed)}x × the peers' ${pc(evMove)} = ${evMULT.base}x) agrees with the P/E target because it is built on the same 2021-23 history. Everything else disagrees. The DCF, which needs no history, gives ₹${n0(mv('dcf').value)}: to justify even today's price, cash flows would have to grow far faster and for far longer than any Indian gas distributor has managed. On the post-Hindenburg window the rule gives ${SENS.post}x and ₹${n0(at(SENS.post))}; at peers' 15x, ₹${n0(at(15))}. The rule-based target therefore assumes the market goes back to paying for ATGL what it paid on average since 2021, a period that includes the 2022 bubble.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows, peer sub-sets and peer multiples are shown, not used for the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27 (engine basis: JV equity less debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF excludes treasury income; the cost of equity is used as the discount rate (net debt is ~3% of market value).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers: city gas and gas (sector-move set) at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ATGL' ? '**Adani Total Gas**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? ' (set)' : ''), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), pc(MV[p.symbol].pe), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Gujarat Energy's FY26 figures are restated for the May-2026 merger. GSPL (merged) and GSPL Transmission (new listing) not shown.` } },
  ],
};

module.exports = { street, valuation };
