// Aequs report, part 5: the street and the valuation (EV/EBITDA on Sep-28E EBITDA; multiple = own forward EV/EBITDA median on every
// daily close from 1-Jan-2026 (recently-listed rule, listing month skipped) x the defence/aerospace peers' move; EV/Sales and DCF cross-checks).
const X = require('./AEQUS.ctx');
const { D, F, V, AJ, n0, n1, n2, pc, pc1, price, shares, mvM, EVW, EVL, EVA, EVQ4, EVSW, secEv, kEv, secMs, kMs, SUB, P, PEERS, USED, EXCL, SENS, evMv, evMed, peMax, msMv,
  shortName, evMULT, evsMULT, tpEv, ALT, ebitdaSep, salesSep, pickTreas, streetMultAt, rating, ST, latest, medTp, ASOF_TXT, evSepNow, evFy28Now, evFy29Now, OWC_ALT, tpOwc, dcfOwc, treasOwc, wTp, W, wCr } = X;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };
const mvTxt = s => `${shortName(s)} ${pc1(evMv[s])}`;
const WHY = D.peers.excluded;
const row = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpEv(mult))}`];
const earlier = ST.filter(s => !s.latest);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${latest.length} dated views, targets ₹${Math.min(...latest.map(s => s.tp))}-${Math.max(...latest.map(s => s.tp))}, median ₹${n0(medTp)}; two above our {{dcf.tp|inr}}, one below`,
  blocks: [
    { p: `${D.street.methodSummary} ${D.street.consensus} The median of the latest views is ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}. JM Financial and Kotak were book-running lead managers of the IPO, as was IIFL Capital.` },
    { h: 'Latest view per broker' },
    { bullets: latest.map(s => `**${s.broker} (${shortDate(s.date)}, ${s.rating} ₹${n0(s.tp)}${s.prev && s.prev !== s.tp ? `, from ₹${n0(s.prev)}` : ''}):** ${s.thesis}. Method: ${s.method}${s.multiple && s.multiple !== 'n.d.' ? ` (${s.multiple})` : ''}.`) },
    { h: 'Earlier notes (superseded)' },
    { bullets: earlier.map(s => `**${s.broker} (${shortDate(s.date)}, ${s.rating} ₹${n0(s.tp)}):** ${s.thesis}`) },
  ],
};

const sensRows = [
  row('**Since listing** (Dec-2025 included)', ALT.listed, `Median ${n1(EVL.med)}x since 10-Dec-2025 (${EVL.n} closes) × peers' move since then (${pc1(SUB.listed)})`),
  row('From 1-Apr-2026 only (FY28E as the forward year throughout)', ALT.apr, `Median ${n1(EVA.med)}x (${EVA.n} closes) × peers' move since 1-Apr (${pc1(SUB.apr)}). Jan-Mar 2026 ran at ${n1(EVQ4.med)}x FY27E EBITDA`),
  row('Street\'s listed aerospace suppliers instead', ALT.aero, `Move ${pc1(SUB.aero)}: ${D.peers.aero.map(mvTxt).join(', ')}. Azad, PTC, MTAR, Unimech and Data Patterns all had P/E above 100x in the window`),
  row('JM\'s EMS names instead (consumer segment)', ALT.ems, `Move ${pc1(SUB.ems)}: ${D.peers.ems.map(mvTxt).join(', ')}`),
  row('JM\'s full eight-name set', ALT.jm, `Move ${pc1(SUB.jm)}: ${D.peers.jm.map(shortName).join(', ')}`),
  row('The multiple the market pays today', ALT.now, `₹${n1(price)} → ${n1(evSepNow)}x Sep-28E EBITDA (${n1(evFy28Now)}x FY28E, ${n1(evFy29Now)}x FY29E)`),
  [`**Working capital at ${G125()} days** (company plan) instead of ~${Math.round(F.owcPct)}% of revenue (Mar-26)`, `~${OWC_ALT}% of revenue. Net debt lower at Sep-28E: ₹${n0(-treasOwc)} cr vs ₹${n0(-pickTreas)} cr`, `${evMULT.base}x → ₹${n0(tpOwc)}; DCF ~₹${n0(dcfOwc)}`],
  [`Promoter warrants converted (₹${n0(W.amountCr)} cr, ${n1(wCr)} cr shares at ₹${W.pricePerWarrant})`, 'Cash in, more shares; approved by the board on 25-Sep-2026, EGM in October', `${evMULT.base}x → ₹${n0(wTp(V.tp))}`],
];
function G125() { return X.G.nwcDays; }

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the cash-flow test fails`,
  blocks: [
    { h: 'How the street values Aequs' },
    { p: `JM Financial values Aequs on EV/EBITDA (26x FY30E, discounted back to a 12-month target; 22x at initiation). Nuvama uses a 30-year DCF at a 16% WACC with 3% terminal growth, in which free cash flow turns positive only in FY33E. IIFL does not disclose its method in what we found. P/E cannot be used: the group lost money in every year to FY26 and we forecast a small profit only from FY28E. A DCF cannot be derived from the house rule, so EV/EBITDA on Sep-28E (half FY28E, half FY29E) is primary and the DCF is a cross-check.` },
    { exhibit: { type: 'table', title: 'How the street values the stock (latest view per broker)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Implied on our Sep-28E EBITDA'], rows: [
      ...latest.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', `${n1(streetMultAt(s.tp))}x`]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA**', `**${evMULT.base}x**`, '**Sep-28E**', `**${evMULT.base}x**`] },
    ], source: 'Broker notes as reported (see Street view); GAM calculation of the multiple each target implies on our Sep-28E EBITDA and net debt' } },
    { h: `Our target multiple: ${evMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; recently-listed rule)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window', `Listed 10-Dec-2025, so there is no five-year history. The listing month is skipped (the stock opened 22% above the ₹124 issue price; Meesho, listed the same day, used the same start). The window runs from 1-Jan-2026 to ${ASOF_TXT}: ${EVW.n} daily closes`, '**1-Jan to 30-Sep-2026, daily**'],
      ['2. Own forward EV/EBITDA', `EV (price × ${n1(shares)} cr shares plus net debt: ₹${n0(X.BS.netDebt)} cr Mar-26, ₹${n0(X.J.netDebt)} cr from the Q1 results on 29-Jul) ÷ next full-year EBITDA (FY27E to March, FY28E from April): median ${n1(EVW.med)}x (25th-75th percentile ${n1(EVW.p25)}-${n1(EVW.p75)}x; range ${n1(EVW.min)}-${n1(EVW.max)}x)`, `**Starting point: ${n1(EVW.med)}x**`],
      ['3. Sector move (same window)', `The settled defence/aerospace set (HAL.ctx.js) on ${ASOF_TXT} vs each name's median since 1-Jan-2026: ${USED.map(mvTxt).join(', ')}; median ${pc1(secEv)}. Not in the set: ${EXCL.map(s => `${s} (${WHY[s]})`).join('; ')}`, `× ${kEv.toFixed(3)}`],
      ['4. Result (nearest half-turn)', `${n1(EVW.med)}x × ${kEv.toFixed(3)} = ${n1(EVW.med * kEv)}x`, `**${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr**`],
      ['5. Bull / bear', `Bull: no sector move (${n1(EVW.med)}x). Bear: 25th percentile, moved (${n1(EVW.p25)}x × ${kEv.toFixed(3)})`, `${evMULT.bull}x / ${evMULT.bear}x`],
      ['6. Net debt at the target date', `Sep-28E net debt ₹${n0(-pickTreas)} cr in our model (capex ₹${F.capex.map(n0).join(' / ')} cr; no new equity assumed)`, `₹${n0(-pickTreas / shares)} a share deducted`],
    ], source: `Screener.in daily closes and peers' EV/EBITDA series to ${ASOF_TXT}; GAM estimates for FY27-29E EBITDA` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(EVQ4.med)}x FY27E in Jan-Mar, ${n1(EVA.med)}x FY28E since April`, unit: 'EV ÷ next full-year EBITDA (x)', x: X.fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in daily closes; GAM EBITDA FY27E-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'EV/Sales', 'Since listing', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mvM('ev').value), Math.round(mvM('evs').value), tpEv(ALT.listed), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: `GAM Research; broker notes. DCF (₹${n0(mvM('dcf').value)}) not shown: negative` },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr less net debt`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/Sales', 'Cross-check', `Sep-28E revenue ₹${n0(salesSep)} cr; own median ${n2(EVSW.med)}x × peers' market-cap-to-sales move ${pc1(secMs)}`, `${evsMULT.base}x`, '{{dcf.blend.methods.1.value|num}}', pc(mvM('evs').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, cost of capital {{dcf.wacc|n1}}%, g 6%, less net debt', '–', '{{dcf.blend.methods.2.value|num}}', pc(mvM('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/Sales (₹${n0(mvM('evs').value)}) is ${pc(mvM('evs').vsTarget)} vs the target. The DCF is negative (₹${n0(mvM('dcf').value)} a share): on our forecasts free cash flow stays negative through FY29E (₹${F.fcf.map(n0).join(' / ')} cr), and with growth fading to ${AJ.dcf.fadeGrowthTo}%, margins to ${AJ.dcf.fadeMarginTo}% and capex to ${AJ.dcf.fadeCapexPctTo}% of revenue by FY42E, the cash generated later does not repay the cash consumed now at a ${n1(V.wacc)}% cost of capital. Holding working capital at the company's ${X.G.nwcDays} days instead of the Mar-26 ratio improves it only to ~₹${n0(dcfOwc)}. We read this as a failed cash-flow test, not as a value: today's price depends on margins and returns well above what the group has shown, which Nuvama's ₹${n0(X.sb('Nuvama').tp)} DCF assumes (FCFF positive from FY33E).` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows, peer sets, today\'s multiple and items outside the engine are shown, not added to the base.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${evMULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; consumer EBITDA breakeven in FY28E; ${evMULT.base}x Sep-28E EBITDA.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${evMULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash (negative = net debt) at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] },
    ], source: `GAM Research. Beta ${AJ.dcf.beta}; growth fades to ${AJ.dcf.fadeGrowthTo}%, the EBITDA margin to ${AJ.dcf.fadeMarginTo}% and capex to ${AJ.dcf.fadeCapexPctTo}% of revenue by FY42E; operating working capital ~${Math.round(F.owcPct)}% of revenue (Mar-26 balance sheet).` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'Median since 1-Jan-26', 'vs median', 'Max P/E in window'], rows: PEERS.map(p => [p.symbol === 'AEQUS' ? '**Aequs**' : shortName(p.symbol) + (USED.includes(p.symbol) ? '' : ' (sensitivity)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.evEbitda > 0 ? n1(p.evEbitda) : '–', evMed[p.symbol] != null ? n1(evMed[p.symbol]) : '–', evMv[p.symbol] != null ? pc(evMv[p.symbol]) : '–', peMax[p.symbol] > 0 ? n1(peMax[p.symbol]) : 'loss']), source: `Screener.in, trailing multiples at the close on ${ASOF_TXT}; medians and maxima of Screener's series from 1-Jan-2026. Aequs' trailing figures are Screener's; our own series above is forward.` } },
  ],
};

module.exports = { street, valuation, tpOwc, dcfOwc };
