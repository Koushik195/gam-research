// Lloyds Metals report, part 5: the street and the valuation (sum of the parts on Sep-28E EV/EBITDA; one multiple derived
// from the stock's own forward EV/EBITDA since the Apr-2023 turnaround break and the widened mining + steel peers' move over
// the same window; P/E and DCF cross-checks; scenarios; peers).
const X = require('./LLOYDSME.ctx');
const { D, F, V, SC, A, n0, n1, n2, pc, pc1, price, shares, mv, MULT, peMULT, OWN, OWN5, OWNACQ, PEOWN, PEOWN5, FM, evByFy, evSeries, evMove, peMove, kEv, kPe, sens, MV, P, PEERS, SET, EXCL, WIDE, shortName,
  ebitdaSep, ncSep, epsSep, valAt, segSep, NCI, MIN, parts, rating, ST, medTp, medPost, half, ASOF_TXT, evNowFy28, evNowSep, peNowFy28, CU_ND26, TEIPL_ND25, ndBy } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const fe = segSep('ferrous', 'base'), md = segSep('mdo', 'base'), cu = segSep('copper', 'base');
const atOur = (mF, mM, mC) => Math.round((mF * fe + mM * md + mC * cu + ncSep - NCI.teipl * (mM * md - NCI.teiplNd) - NCI.cu * (mC * cu - NCI.cuNd)) / shares);
const OUR = { 'JM Financial': atOur(9, 11, 12), 'Choice Institutional': atOur(14, 8, 0), Nomura: atOur(8, 8, 12), 'ICICI Securities': atOur(8, 10, 10) };
const CR = D.critiques, mvTxt = s => `${shortName(s)} ${pc1(MV[s].ev)}`;
const at = mv0 => half(OWN.med * (1 + mv0 / 100));
const m5 = half(OWN5.med * (1 + sens.ev5 / 100)), mAcq = half(OWNACQ.med * (1 + sens.evAcq / 100));
const cwip = A.cwip[A.labels.indexOf('FY26')], ps = v => Math.round(v / shares);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: split between Buy and Hold, median target ₹${n0(medTp)}, all on EV/EBITDA sums of the parts`,
  blocks: [
    { p: `Five brokers had a standing view on ${ASOF_TXT}. After Q1FY27 JM Financial (Buy, ₹2,380: 9x core, 11x MDO, 12x copper on FY29E plus 50% of CWIP) and Choice (Buy, ₹2,390: 14x standalone and 8x Thriveni on FY28E) raised targets; Nomura downgraded to Neutral (₹1,950: 8.3x blended on Jun-28E, plus CWIP) and I-Sec stayed at Hold (₹1,948: 8-10x FY28E, plus CWIP at 50%). Anand Rathi (Buy, ₹2,030) last published in June. The median target is ₹${n0(medTp)} (post-Q1 ₹${n0(medPost)}), ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}. ${D.street.consensus}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['What the bulls say', 'What the bears say'], rows: CR.bull.map((x, i) => [x, CR.bear[i] || '']), source: 'Broker notes and the Q1FY27 call (Aug-2026); GAM Research' } },
  ],
};

const sensRows = [
  ['Since-2021 window (the turnaround rule\'s reference row) × five-year peer move', `${n2(OWN5.med)}x × ${(1 + sens.ev5 / 100).toFixed(3)} → ${m5}x`, n0(valAt(m5))],
  ['Post-acquisition window only (from Jul-2025) × same-window peer move', `${n2(OWNACQ.med)}x × ${(1 + sens.evAcq / 100).toFixed(3)} → ${mAcq}x`, n0(valAt(mAcq))],
  ['Mining peers only (NMDC, Coal India)', `move ${pc1(sens.miningOnly)} → ${at(sens.miningOnly)}x`, n0(valAt(at(sens.miningOnly)))],
  ['Steel set only (JSWSTEEL.ctx.js set)', `move ${pc1(sens.steelOnly)} → ${at(sens.steelOnly)}x`, n0(valAt(at(sens.steelOnly)))],
  ['Set plus the distorted names (GMDC, Jindal Steel)', `move ${pc1(sens.withDistorted)} → ${at(sens.withDistorted)}x`, n0(valAt(at(sens.withDistorted)))],
  ['Set plus non-ferrous metals (Hindalco, Vedanta, NALCO, Hindustan Zinc)', `move ${pc1(sens.metals)} → ${at(sens.metals)}x`, n0(valAt(at(sens.metals)))],
  [`Add 50% of Mar-26 CWIP (₹${n0(cwip)} cr), as JM and I-Sec do`, 'Double counts debt-funded projects whose EBITDA is partly in Sep-28E', n0(valAt(MULT.base) + ps(cwip / 2))],
  ['Chemaf debt cut by 45% in the restructuring (~₹3,400 cr less net debt; 49% ours)', 'Management expects 40-50%; not closed on 30-Sep', n0(valAt(MULT.base) + ps(3400 * 0.49))],
  ['Minorities at Mar-26 book (₹395 cr) instead of at value', 'Ignores the outside shareholders\' share of TEIPL and copper value', n0(valAt(MULT.base) + ps(-MIN.base.total - 395))],
  ['Street multiples on our numbers (JM / Nomura / I-Sec / Choice)', 'Their segment multiples, our Sep-28E EBITDA, net debt and minorities', `${OUR['JM Financial']} / ${OUR.Nomura} / ${OUR['ICICI Securities']} / ${OUR['Choice Institutional']}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA, less net debt and minorities, gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'How the street values LMEL' },
    { p: 'We use the street\'s method so the target is comparable: a sum of the parts on EV/EBITDA, on the EBITDA the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), less net debt at that date (Sep-27E) and the outside shareholders\' share of TEIPL and copper. The "At our numbers" column puts each broker\'s segment multiples on our Sep-28E EBITDA, net debt and minorities.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple, s.on, OUR[s.broker] ? n0(OUR[s.broker]) : '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP EV/EBITDA**', `**${MULT.base}x all parts**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Superb ore-and-pellet business, debt-funded diversification, related-party risk; price above our value'] },
    ], source: 'JM Financial, Nomura, Choice (11-Aug-2026), I-Sec (12-Aug-2026) notes; Anand Rathi via Trendlyne (13-Jun-2026). n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c, turnaround rule)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward EV/EBITDA since the break (used)', `Every weekly close from 1-Apr-2023: market value (price x shares then) plus net debt (last published March balance sheet) ÷ next full-year EBITDA (realised, then ours). Pro forma for acquisitions: standalone EBITDA and debt before TEIPL (1-Jul-2025); then + TEIPL (EBITDA and ₹${n0(TEIPL_ND25)} cr net debt); from Jan-2026 + copper (₹${n0(CU_ND26)} cr net debt); from Jun-2026 the Mar-26 consolidated balance sheet. Median ${n2(OWN.med)}x (25th-75th ${n2(OWN.p25)}-${n2(OWN.p75)}x, ${OWN.n} weeks). By forward year: ${Object.entries(evByFy).map(([f, v]) => `${f} ${n1(X.medOf(v))}x`).join(', ')}`, `**Starting point: ${n2(OWN.med)}x**`],
      ['2. Why the window starts in Apr-2023', `EBITDA went ₹11 cr (FY21) → ₹146 cr (FY22) → ₹814 cr (FY23) → ₹1,729 cr (FY24) as Surjagarh scaled. The trough rule cannot catch an upward break, and in 2021-23 the price (₹11-285) did not foresee it: forward multiples of ${n1(X.medOf(evByFy.FY23))}x and ${n1(X.medOf(evByFy.FY24))}x. Since Apr-2021 the median is ${n2(OWN5.med)}x (sensitivity row); P/E house function since 2021 ${n1(FM.median)}x`, 'Turnaround rule (FORCEMOT precedent)'],
      ['3. Sector move (same window)', `Peers' trailing EV/EBITDA on ${ASOF_TXT} vs their own medians since 1-Apr-2023: ${SET.map(mvTxt).join(', ')}; median ${pc1(evMove)}. Mining (NMDC, Coal India) is the natural set, but GMDC is distorted, so per the thin-peer rule we widen to the steel set used for JSW Steel. Excluded as distorted: GMDC (EBITDA a third of its FY23 peak; rare-earth story in the price) and Jindal Steel (flat EBITDA while debt-funded Angul expansion sits in EV), as in NMDC.ctx.js and JSWSTEEL.ctx.js. LMEL itself (${pc1(MV.LLOYDSME.ev)}; trailing EV/EBITDA ${n1(P.LLOYDSME.evEbitda)}x) is not used`, `× ${kEv.toFixed(3)}`],
      ['4. Growth vs the street', 'Our EBITDA grows ~35% a year FY26-29E (acquisitions, pellets, steel, copper); the street\'s 8-12x comes with 5-20% higher FY28-29E EBITDA and CWIP added back', 'No adjustment (§7c); see sensitivity'],
      ['5. Peers', `Trailing EV/EBITDA: ${SET.map(s => `${shortName(s)} ${n1(P[s].evEbitda)}x`).join(', ')}`, 'LMEL at a premium to miners, in line with steel'],
      ['6. Returns', 'ROE ~37% in FY27E falling to ~25% by FY29E in our model as capital work piles up; cost of equity ~13%', 'No adjustment'],
      ['7. Result (nearest half-turn)', `${n2(OWN.med)}x × ${kEv.toFixed(3)} = ${n2(OWN.med * kEv)}x, applied to all three parts (the history is on consolidated EBITDA)`, `**${MULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr, less ₹${n0(-ncSep)} cr net debt (Sep-27E) and ₹${n0(-MIN.base.total)} cr minorities**`],
      ['8. Bull / bear', `Bull = own median without the de-rating (${n2(OWN.med)}x); bear = 25th percentile × move (${n2(OWN.p25)}x × ${kEv.toFixed(3)}), as in the metals set`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices, balance sheets and EBITDA to ${ASOF_TXT}; company decks (standalone and TEIPL); GAM estimates for FY27-28E EBITDA in the forward series; peers from Screener at the NSE close` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since 2021: ${n1(evNowFy28)}x FY28E now; median ${n1(OWN.med)}x since Apr-2023`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; company decks; GAM estimates' },
      { type: 'waterfall', title: 'From the parts to {{dcf.tp|inr}} a share', unit: '₹ per share (base case)', x: ['Ferrous', 'TEIPL (100%)', 'Copper (100%)', 'Net debt Sep-27E', 'Minorities', 'Value'], series: [{ name: '₹/share', values: [...parts.map(p => Math.round(p.perShare)), Math.round(mv('sotp').value)] }], fmt: 'num', totalFmt: 'num', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Sum of the parts (₹ crore unless stated)', head: ['Part', 'Sep-28E EBITDA', 'Multiple', 'Value', '₹/share', 'Bull ₹/share', 'Bear ₹/share'], rows: [
      ...parts.slice(0, 3).map((p, i) => [p.name, n0(p.metric), `${p.mult}x`, n0(p.value), n0(p.perShare), n0(MULT.bull * segSep(['ferrous', 'mdo', 'copper'][i], 'bull') / shares), n0(MULT.bear * segSep(['ferrous', 'mdo', 'copper'][i], 'bear') / shares)]),
      [parts[3].name, '', '', n0(parts[3].value), n0(parts[3].perShare), '', ''],
      [parts[4].name, '', '', n0(parts[4].value), n0(parts[4].perShare), n0(MIN.bull.total / shares), n0(MIN.bear.total / shares)],
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(mv('sotp').value * shares)}**`, '**{{dcf.tp|inr}}**', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: `GAM Research. Minorities: TEIPL 24.38% x (multiple x MDO EBITDA − ₹${n0(NCI.teiplNd)} cr TEIPL net debt) and copper partners ~51% x (multiple x copper EBITDA − ~₹${n0(NCI.cuNd)} cr copper net debt), Jun-26. Bull/bear net debt differs with the scenario's cash flow.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**SOTP EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr, net debt ₹${n0(-ncSep)} cr, minorities`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${peMULT.base}x (bull ${peMULT.bull}x, bear ${peMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** P/E (${peMULT.base}x: own forward P/E median since Apr-2023 on EPS before exceptional items, ${n2(PEOWN.med)}x, moved by the same peers' P/E change of ${pc1(peMove)}; ${n2(PEOWN5.med)}x since 2021) gives ₹${n0(mv('pe').value)}, close to the target. The DCF gives only ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% WACC: capex of ₹12,000-15,000 cr a year (38% of FY29E revenue) means free cash flow is negative for years and ${Math.round(V.tvShare)}% of the value sits in the terminal year; it says the build-out has to earn well above our FY29E margins to justify today's price. All three methods sit below ₹${n0(price)}.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows, sub-sets and street practices are shown, not added to the base.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E EBITDA less net debt at Sep-27E and minorities.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF; the engine discounts at rf + beta x ERP, so beta 0.95 is set to give our ~12.2% WACC (13.1% cost of equity, ~6.8% post-tax debt, ~15% debt).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers: mining and steel (set), distorted names and non-ferrous metals (sensitivity)', head: ['Company', 'Market value (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs median*', 'EV/EBITDA (x)', 'EV/EBITDA vs median*', 'ROE'], rows: PEERS.map(p => [p.symbol === 'LLOYDSME' ? '**Lloyds Metals**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : SET.includes(p.symbol) ? ' (set)' : ' (sensitivity)'), n0(p.mcapCr), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), pc(MV[p.symbol].pe), n1(p.evEbitda), pc(MV[p.symbol].ev), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the ${ASOF_TXT} NSE close. *vs each stock's own median since 1-Apr-2023.` } },
  ],
};

module.exports = { street, valuation };
