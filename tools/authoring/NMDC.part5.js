// NMDC report, part 5: the street and the valuation (EV/EBITDA on Sep-28E; multiple derived from the stock's own forward
// EV/EBITDA since the Oct-2022 demerger and the widened mining + steel peers' move over the same window; P/E and DCF
// cross-checks; scenarios; peers).
const X = require('./NMDC.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, shares, mv, MULT, peMULT, OWN, OWN5, PEOWN, PEOWNX, PEOWN5, FM, evByFy, evTrough5, evTroughWin, evSeries, evMove, peMove, kEv, kPe, sens, MV, MED, P, PEERS, SET, EXCL, WIDE, shortName,
  ebitdaSep, ncSep, epsSep, evAt, evAtWc, rating, ST, medTp, medPost, half, ASOF_TXT, evNowFy28, evNowSep, peNowFy28, owcAdd } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const ourAt = s => { const m = String(s.multiple || '').match(/(\d+(?:\.\d+)?)x/); return s.method === 'EV/EBITDA' && m ? n0(evAt(+m[1])) : s.method === 'P/E' && m ? n0(+m[1] * F.eps[1]) : '–'; };
const mvTxt = s => `${shortName(s)} ${pc1(MV[s].ev)}`;
const CR = D.critiques;
const m5 = half(OWN5.med * (1 + sens.ev5 / 100));
const at = mv0 => half(OWN.med * (1 + mv0 / 100));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: mostly positive, median target ₹${n0(medTp)}, on 5.5-6.5x FY28E EV/EBITDA`,
  blocks: [
    { p: `Six brokers had a standing view on ${ASOF_TXT}. After Q1FY27 MOSL (Buy, ₹98, 6.5x FY28E EV/EBITDA), Nuvama (upgraded to Buy, ₹97, 9x FY28E P/E) and ICICI Direct (Hold, ₹90, 6x) updated; PL (Accumulate, ₹97, 5.5x), Kotak (Add, ₹100) and JM Financial (Reduce, ₹86, 6x; Reduce reiterated after Q1) last published targets in June. The median target is ₹${n0(medTp)} (post-Q1 notes ₹${n0(medPost)}), ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}: the stock fell ~12% from ₹86.8 at the end of August as prices were cut and sales lagged. The bulls lean on volume growth and "prices have bottomed"; the cautious houses on range-bound prices and the capex step-up.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['What the bulls say', 'What the bears say'], rows: CR.bull.map((x, i) => [x, CR.bear[i] || '']), source: 'Broker notes and press as cited (Jun-Sep 2026); GAM Research' } },
  ],
};

const sensRows = [
  ['Own median since Apr-2021 (FY23 trough left out) × five-year peer move', `${n2(OWN5.med)}x × ${(1 + sens.ev5 / 100).toFixed(3)} → ${m5}x`, n0(evAt(m5))],
  ['Mining peer only (Coal India)', `move ${pc1(sens.miningOnly)} → ${at(sens.miningOnly)}x`, n0(evAt(at(sens.miningOnly)))],
  ['Mining incl. GMDC (distorted)', `move ${pc1(sens.miningGmdc)} → ${at(sens.miningGmdc)}x`, n0(evAt(at(sens.miningGmdc)))],
  ['Steel set only (JSWSTEEL.ctx.js set)', `move ${pc1(sens.steelOnly)} → ${at(sens.steelOnly)}x`, n0(evAt(at(sens.steelOnly)))],
  ['Set plus the distorted names (GMDC, Jindal Steel, Lloyds)', `move ${pc1(sens.withDistorted)} → ${at(sens.withDistorted)}x`, n0(evAt(at(sens.withDistorted)))],
  ['Set plus non-ferrous metals (Hindalco, Vedanta, NALCO, Hindustan Zinc)', `move ${pc1(sens.metals)} → ${at(sens.metals)}x`, n0(evAt(at(sens.metals)))],
  ['Working capital held flat (engine builds ₹' + n0(owcAdd) + ' cr FY27-29E)', `${MULT.base}x, net cash higher`, n0(evAtWc(MULT.base))],
  ['Street multiples (5.5x / 6x / 6.5x)', 'On our Sep-28E EBITDA and net cash', `${n0(evAt(5.5))} / ${n0(evAt(6))} / ${n0(evAt(6.5))}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EV/EBITDA gives {{dcf.tp|inr}}; the stock is at fair value`,
  blocks: [
    { h: 'How the street values NMDC' },
    { p: 'We use the street\'s method so our target is comparable: EV/EBITDA on the EBITDA the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), plus net cash (or less net debt) at that date. The "At our numbers" column applies each broker\'s multiple to our Sep-28E EBITDA and net cash (Nuvama\'s P/E to our FY28E EPS).' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', ourAt(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Volume growth real but logistics-bound; flat prices; capex absorbs the cash; fair on its own history'] },
    ], source: 'DSIJ summaries of MOSL, ICICI Direct and PL notes; JM Financial PDF (1-Jun-2026); Business Today (Nuvama 17-Aug, Kotak 17-Jun-2026); Goodreturns (17-Aug-2026). n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward EV/EBITDA (used)', `Every weekly close from the NMDC Steel demerger (28-Oct-2022; §4 starts the window at a demerger): market value less net cash (cash + investments − borrowings, last March balance sheet) ÷ next full-year EBITDA (realised, then ours). Median ${n2(OWN.med)}x (25th-75th ${n2(OWN.p25)}-${n2(OWN.p75)}x, ${OWN.n} weeks); trough years in the window: ${evTroughWin.length ? evTroughWin.join(', ') : 'none'}. By forward year: ${Object.entries(evByFy).map(([f, v]) => `${f} ${n1(X.medOf(v))}x`).join(', ')}`, `**Starting point: ${n2(OWN.med)}x**`],
      ['2. Longer window (sensitivity)', `Since Apr-2021 the median is ${n2(OWN5.med)}x with ${evTrough5.join(', ')} left out as a trough year (forward EBITDA below half of FY22's after the 2022 export duty); the pre-demerger price also included the steel plant`, 'Sensitivity row'],
      ['3. Sector move (same window)', `Peers' trailing EV/EBITDA on ${ASOF_TXT} vs their own medians since 28-Oct-2022: ${SET.map(mvTxt).join(', ')}; median ${pc1(evMove)}. The mining set (Coal India, GMDC) is thin and GMDC is distorted, so per the thin-peer rule we widen to the steel set used in the JSW Steel initiation. Excluded: ${EXCL.map(s => `${shortName(s)} (${(t => t[0].toLowerCase() + t.slice(1))(D.peers.excluded[s].split(':')[0])})`).join('; ')}. NMDC itself (${pc1(MV.NMDC.ev)}) is not used`, `× ${kEv.toFixed(3)}`],
      ['4. Growth vs the street', 'Our EBITDA grows ~14% a year FY26-29E (volume); MOSL\'s 6.5x and ICICI\'s 6x come with similar EBITDA but positive net cash, because brokers do not grow working capital with revenue', 'No adjustment (§7c); see sensitivity'],
      ['5. Peers', `Trailing EV/EBITDA: ${SET.map(s => `${shortName(s)} ${n1(P[s].evEbitda)}x`).join(', ')}; NMDC ${n1(P.NMDC.evEbitda)}x (Screener basis)`, 'NMDC near Coal India, below steel'],
      ['6. Returns', 'ROE 23% in FY26 and ~21-24% FY27-29E vs a 12.5% cost of equity; falling as capex builds', 'No adjustment'],
      ['7. Result (nearest half-turn)', `${n2(OWN.med)}x × ${kEv.toFixed(3)} = ${n2(OWN.med * kEv)}x`, `**${MULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr ${ncSep >= 0 ? '+' : '−'} ₹${n0(Math.abs(ncSep))} cr net ${ncSep >= 0 ? 'cash' : 'debt'}**`],
      ['8. Bull / bear', `Bull = own median without the de-rating (${n2(OWN.med)}x); bear = 25th percentile × move (${n2(OWN.p25)}x × ${kEv.toFixed(3)}), as in the metals set (JSWSTEEL.ctx.js)`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices, balance sheets and EBITDA to ${ASOF_TXT}; GAM estimates for FY27-28E EBITDA in the forward series; peers from Screener at the NSE close` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since the demerger: ${n1(evNowFy28)}x FY28E now`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('ev').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr, net ${ncSep >= 0 ? 'cash' : 'debt'} ₹${n0(Math.abs(ncSep))} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|n1}}**', '–', '{{scen.bull.blend.methods.0.value|n1}}', '{{scen.bear.blend.methods.0.value|n1}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${peMULT.base}x (bull ${peMULT.bull}x, bear ${peMULT.bear}x)`, '{{dcf.blend.methods.1.value|n1}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|n1}}', '{{scen.bear.blend.methods.1.value|n1}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, Ke {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|n1}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|n1}}', '{{scen.bear.blend.methods.2.value|n1}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** P/E (${peMULT.base}x: own forward P/E median since the demerger, ${n2(PEOWN.med)}x, the same on pre-exceptional EPS at ${n2(PEOWNX.med)}x; ${n2(FM.median)}x since 2021 per the house function; moved by the peers' P/E change of ${pc1(peMove)}) gives ₹${n0(mv('pe').value)}, above the target because P/E ignores the net debt we project by Sep-2028. The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity: heavy capex in FY28-29E pushes ${Math.round(V.tvShare)}% of the value into the terminal year. Both say the same thing as the target: around today's price.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows, sub-sets and engine-limit views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E EBITDA ${ncSep >= 0 ? 'plus net cash' : 'less net debt'} at Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF excludes treasury income; cost of equity used as the discount rate (net cash at the start).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers: mining and steel (set), distorted names and non-ferrous metals (sensitivity)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs median*', 'EV/EBITDA (x)', 'EV/EBITDA vs median*', 'ROE'], rows: PEERS.map(p => [p.symbol === 'NMDC' ? '**NMDC**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : SET.includes(p.symbol) ? ' (set)' : ' (sensitivity)'), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), pc(MV[p.symbol].pe), n1(p.evEbitda), pc(MV[p.symbol].ev), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. *Median since 28-Oct-2022 (the window of NMDC's own multiple).` } },
  ],
};

module.exports = { street, valuation };
