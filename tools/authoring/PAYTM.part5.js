// Paytm report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple = own forward P/E median on weekly closes from
// 1-Apr-2026 (turnaround rule) x the platform and capital-market peers' P/E move; EV/EBITDA and DCF cross-checks).
const X = require('./PAYTM.ctx');
const { D, F, V, AS, n0, n1, n2, pc, pc1, price, shares, mvM, PEW, PE12, PEB, PEM, PEpre, EVW, secPe, kPe, secEv, PSUB, P, PEERS, USEDPE, EXCL, SENS, peMv, evMv, peMed, evMed, peMax,
  shortName, peMULT, evMULT, tpPe, PALT, ebitdaSep, epsSep, pickTreas, rating, ST, latest, medTp, ASOF_TXT, peSepNow, evSepNow } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };
const mvTxt = s => `${shortName(s)} ${pc1(peMv[s])}`;
const WHY = D.peers.excluded;
const row = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpPe(mult))}`];
const earlier = ST.filter(s => !s.latest);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${latest.length} brokers, targets ₹${n0(Math.min(...latest.map(s => s.tp)))}-${n0(Math.max(...latest.map(s => s.tp)))}, median ₹${n0(medTp)}; every one above our {{dcf.tp|inr}}`,
  blocks: [
    { p: rs(`${D.street.methodSummary} ${D.street.consensus} The median of the latest views is ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}: most targets were set before the stock's September rally. Goldman Sachs kept a Buy with a ₹1,500 target below the price on 16-Sep.`) },
    { h: 'Latest view per broker' },
    { bullets: latest.map(s => rs(`**${s.broker} (${shortDate(s.date)}, ${s.rating} ₹${n0(s.tp)}${s.prev && s.prev !== s.tp ? `, from ₹${n0(s.prev)}` : ''}):** ${s.thesis}`)) },
    { h: 'Earlier 2026 notes (superseded)' },
    { bullets: earlier.map(s => rs(`**${s.broker} (${shortDate(s.date)}, ${s.rating} ₹${n0(s.tp)}):** ${s.thesis}`)) },
    { p: rs(`**Conflicts in the sources:** ${D.conflicts.join(' ')}`) },
  ],
};

const sensRows = [
  row('**After the MDR news** (15-Sep to 30-Sep-2026, regime break)', PALT.mdr, `Median of the ${PEM.n} weekly closes since NPCI's announcement: ${n1(PEM.med)}x, no sector move (too few points for one)`),
  row('**Since Bernstein put MDR in its base case** (10-Aug-2026)', PALT.brk, `Median ${n1(PEB.med)}x (${PEB.n} closes) × peers' P/E move over the same window (${pc1(PSUB.brk)})`),
  row('Before any MDR talk (1-Apr to 9-Aug-2026)', PALT.pre, `Median ${n1(PEpre.med)}x (${PEpre.n} closes) × the window move (${pc1(secPe)})`),
  row('12-month window (from 1-Oct-2025)', PALT.m12, `Median ${n1(PE12.med)}x × peers' 12-month move (${pc1(PSUB.m12)}); the Oct-Mar points divide by FY27E EPS, which is still small, so this is high`),
  row('Platforms only (Info Edge, IndiaMART)', PALT.plat, `Move ${pc1(PSUB.plat)}: ${X.PS.platforms.map(mvTxt).join(', ')}`),
  row('Capital-market platforms only (CDSL, CAMS, KFin)', PALT.capm, `Move ${pc1(PSUB.capm)}: ${X.PS.capmkt.map(mvTxt).join(', ')}`),
  row('Set plus Pine Labs (closest payments business)', PALT.withPine, `Move ${pc1(PSUB.withPine)}; Pine Labs ${pc1(peMv.PINELABS)} (P/E up to ${n1(peMax.PINELABS)}x in the window)`),
  row('Set plus BSE and MCX (exchanges)', PALT.withExch, `Move ${pc1(PSUB.withExch)}: BSE ${pc1(peMv.BSE)}, MCX ${pc1(peMv.MCX)}`),
  row('Paytm\'s own move instead of the sector\'s', PALT.own, `Paytm's trailing P/E ${pc1(peMv.PAYTM)} vs its window median, applied to its own forward median`),
  row('Macquarie\'s multiple on our EPS', PALT.macq, '45x FY28E EPS is Macquarie\'s method; on our Sep-28E EPS'),
  row('The multiple the market pays today', PALT.now, `₹${n0(price)} → ${n1(peSepNow)}x Sep-28E EPS`),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; EV/EBITDA and DCF cross-checks at ₹${n0(mvM('ev').value)} and ₹${n0(mvM('dcf').value)}`,
  blocks: [
    { h: 'How the street values Paytm' },
    { p: `Of the four brokers whose method we could find, two use P/E (Macquarie 45x FY28E EPS; Motilal Oswal 20x FY32E profit discounted to FY28E), one EV/EBITDA (JM Financial 40x FY28E) and one a DCF (Emkay, with the present value of UPI MDR on top). P/E is the most common, so it is primary, on Sep-28E (half FY28E, half FY29E) EPS; EV/EBITDA and DCF are cross-checks. P/E also captures Paytm's interest income, which is still a large part of profit.` },
    { exhibit: { type: 'table', title: 'How the street values the stock (latest view per broker)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On'], rows: [
      ...latest.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–']),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${peMULT.base}x**`, '**Sep-28E**'] },
    ], source: 'Broker notes as reported by the press and aggregators (see Street view); n.d. = not disclosed in what we found' } },
    { h: `Our target multiple: ${peMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; turnaround rule)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window', `Paytm made losses every year to FY25 (EPS −₹10.3) and FY26 was its first full profit year (EPS ₹8.6), a structural break from loss to profit. Settled practice starts the own window on the 1 April after the first full recovery year: 1-Apr-2026. Listed in Nov-2021, so the recently-listed rule does not bind. ${PEW.n} weekly closes (every one, not the engine's every-fifth)`, '**1-Apr to 30-Sep-2026, weekly**'],
      ['2. Own forward P/E', `Price ÷ next full-year EPS (FY28E for every date in the window): median ${n1(PEW.med)}x (25th-75th percentile ${n1(PEW.p25)}-${n1(PEW.p75)}x; range ${n1(PEW.min)}-${n1(PEW.max)}x). On EV/EBITDA the median is ${n1(EVW.med)}x`, `**Starting point: ${n1(PEW.med)}x**`],
      ['3. Sector move (same window)', `Peers' P/E on ${ASOF_TXT} vs their own medians since 1-Apr-2026: ${USEDPE.map(mvTxt).join(', ')}; median ${pc1(secPe)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${WHY[s]})`).join('; ')}`, `× ${kPe.toFixed(3)}`],
      ['4. Result (nearest half-turn)', `${n1(PEW.med)}x × ${kPe.toFixed(3)} = ${n1(PEW.med * kPe)}x`, `**${peMULT.base}x Sep-28E EPS of ₹${n2(epsSep)}**`],
      ['5. Bull / bear', `Bull: no sector move (${n1(PEW.med)}x). Bear: 25th percentile, moved (${n1(PEW.p25)}x × ${kPe.toFixed(3)})`, `${peMULT.bull}x / ${peMULT.bear}x`],
      ['6. Regime break (flag)', `NPCI's 15-Sep-2026 MDR notification re-rated the stock: since then it has traded at ${n1(PEM.med)}x our FY28E EPS (which already includes our MDR revenue). Per the 1-Dec rule we publish on the rule as written and show the post-break multiple as a sensitivity row`, `Post-break ${PALT.mdr}x → ₹${n0(tpPe(PALT.mdr))}`],
    ], source: `Screener.in weekly closes and peers' P/E series to ${ASOF_TXT}; GAM estimates for FY28E-29E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E since Oct-2025: ${n1(PEW.med)}x median since 1-Apr-2026`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdPe.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdPe.map(x => x[1]), fmt: 'x' }], labels: 'last', lines: [{ v: peMULT.base, text: `Our multiple: ${peMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; GAM EPS FY27E (to Mar-26) and FY28E (from Apr-26)' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Post-MDR multiple', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mvM('pe').value), Math.round(mvM('ev').value), Math.round(mvM('dcf').value), tpPe(PALT.mdr), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep)}`, `${peMULT.base}x (bull ${peMULT.bull}x, bear ${peMULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr + net cash; own median ${n1(EVW.med)}x × peers' move ${pc1(secEv)}`, `${evMULT.base}x`, '{{dcf.blend.methods.1.value|num}}', pc(mvM('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, cost of equity {{dcf.ke|n1}}%, g 6%, plus own net cash', '–', '{{dcf.blend.methods.2.value|num}}', pc(mvM('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (₹${n0(mvM('ev').value)}, ${pc(mvM('ev').vsTarget)}) and the DCF (₹${n0(mvM('dcf').value)}, ${pc(mvM('dcf').vsTarget)}) bracket the target, and none of the three methods reaches the price. The DCF lets the margin rise to 25% by FY42E but holds operating working capital at ~${Math.round(F.owcPct)}% of revenue (the Mar-26 ratio once customers' money is taken out of cash), which drains cash as revenue grows. The street's ₹${n0(medTp)} needs more MDR than we model and a higher multiple; the market's ${n1(peSepNow)}x today prices MDR at something like Macquarie's ₹1,000 cr and keeps the post-break multiple. Neither is unreasonable; neither is what the rule measures.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows, peer sub-sets, own moves and today\'s multiple are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${peMULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; ${peMULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${peMULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: own net cash at Mar-27E (customers\' money excluded)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Beta ${AS.dcf.beta}; growth fades to ${AS.dcf.fadeGrowthTo}% and the EBITDA margin rises to ${AS.dcf.fadeMarginTo}% by FY42E; capex ${AS.dcf.fadeCapexPctTo}% of revenue; operating working capital ~${Math.round(F.owcPct)}% of revenue; tax 20%.` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E median since 1-Apr-26', 'vs median', 'EV/EBITDA (x)', 'Max P/E in window'], rows: PEERS.map(p => [p.symbol === 'PAYTM' ? '**Paytm**' : shortName(p.symbol) + (SENS.includes(p.symbol) ? ' (excluded; sensitivity)' : EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe > 0 ? n1(p.pe) : '–', peMed[p.symbol] != null ? n1(peMed[p.symbol]) : '–', peMv[p.symbol] != null ? pc(peMv[p.symbol]) : '–', p.evEbitda > 0 ? n1(p.evEbitda) : '–', peMax[p.symbol] > 0 ? n1(peMax[p.symbol]) : 'loss']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; medians and maxima of Screener's series from 1-Apr-2026. Paytm's trailing figures are Screener's; our own series above is forward.` } },
  ],
};

module.exports = { street, valuation };
