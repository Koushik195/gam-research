// Whirlpool of India report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own
// forward P/E since Apr-2021 on EPS before one-offs, FY23 left out as a trough, and the appliance and electrical peers' move
// against five-year medians; EV/EBITDA and DCF cross-checks; regime-break and other sensitivities; scenarios; peers).
const X = require('./WHIRLPOOL.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, PE, PEB, PEL, PE27, FM, byYear, sector5, sector5All, sector5Lg, sectorB, sectorL, k, dr5, drB, P, PEERS, USED, EXCL, shortName,
  MULT, ALT, epsSep, evMed, evMULT, rest, ttmEbitda, ebitdaSep28, rating, ST, latest, medTp, ASOF_TXT, epsAdj, troughAdj, coreSep, cashPs28, iciciVal, nbVal } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const poll = D.street.poll;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: thin and bearish; two current targets average ₹${n0(medTp)}`,
  blocks: [
    { p: `Coverage is thin and mostly cautious. ICICI Securities (Sell, ₹730, 4-Sep-2026) values only the core business at 48x earnings excluding interest income, plus cash, because other income is ~47% of profit before tax. Jefferies cut its target to ₹850 (Hold) after Q4FY26. Nirmal Bang's last note (Hold, ₹858, 20x Dec-27E EPS) predates the war-cost shock and is not in our median. A pre-results poll (${sd(poll.date)}) found ${poll.text.replace(/^Informist pre-Q1 poll: /, '').replace(/; brokers not named$/, '')} (brokers not named). The median of the two current named targets is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); the stock jumped above both after the stake-sale reports of 23-Sep-2026. No broker had published a target that assumes a control sale or open offer.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes as cited; company filings; GAM Research' } },
  ],
};

const sens = [
  ['Post-break window: since the parent announced its exit (1-Feb-2025; flagged)', `Own forward median ${n1(PEB)}x × peers' move vs their medians over the same window (${pc1(sectorB)}) → ${ALT.postBreak}x`, tpAt(ALT.postBreak)],
  ['Last 12 months (from 1-Oct-2025)', `Own forward median ${n1(PEL)}x × peers' same-window move (${pc1(sectorL)}) → ${ALT.last12}x`, tpAt(ALT.last12)],
  ['Reported EPS (house forwardMedian; FY23 and FY24 both troughs)', `Own forward median ${n1(FM.median)}x × ${k.toFixed(3)} → ${ALT.reported}x`, tpAt(ALT.reported)],
  ['FY27E also treated as a trough year', `Median without the weeks priced on FY27E EPS ${n1(PE27)}x × ${k.toFixed(3)} → ${ALT.ex27}x`, tpAt(ALT.ex27)],
  ['All years, troughs included', `Own forward median ${n1(PE.medAll)}x × ${k.toFixed(3)} → ${ALT.allYears}x`, tpAt(ALT.allYears)],
  ['Sector move on all five peers (Voltas and Crompton in)', `${pc1(sector5All)} instead of ${pc1(sector5)} → ${ALT.allFive}x`, tpAt(ALT.allFive)],
  ['Sector move with LG Electronics India (vs its median since listing)', `${pc1(sector5Lg)} → ${ALT.withLg}x`, tpAt(ALT.withLg)],
  ['Whirlpool\'s own de-rating instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.WHIRLPOOL.pe)}x vs its five-year median (${pc1(dr5.WHIRLPOOL)}) → ${ALT.ownMove}x`, tpAt(ALT.ownMove)],
  ['ICICI Securities\' method on our numbers', `48x Sep-28E core EPS ₹${n2(coreSep)} (EPS less after-tax other income) + net cash ₹${n0(cashPs28)} a share (Mar-28E)`, n0(Math.round(iciciVal / 5) * 5)],
  ['Nirmal Bang\'s multiple on our numbers', `20x our Dec-27E EPS (¼ FY27E + ¾ FY28E)`, n0(Math.round(nbVal / 5) * 5)],
  ['Failed Advent proposal (Nov-2025, reported)', 'Up to ₹9,683 cr for 57%: ~₹1,339 a share, before the FY27 margin shock', '1,339'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the house rule gives ${MULT.base}x Sep-28E EPS and {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Whirlpool of India' },
    { p: 'We use P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), as most brokers use P/E. ICICI Securities values core earnings plus cash; our EV/EBITDA cross-check does the same separation. No broker values the stake-sale optionality.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.current ? '' : ' – before Q4FY26'}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ['Unnamed (Informist poll)', '2 Buy / 1 Hold / 1 Sell', '1,201 / 931 / 730', 'n.d.', '–', '–', 'Pre-Q1FY27 poll'],
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E (house rule)**', `**${MULT.base}x**`, '**Sep-28E**', 'Own five-year history and the peers\' move; flagged as a regime-break case'] },
    ], source: 'ICICI Securities (Trendlyne summaries, 6-Aug and 4-Sep-2026); Jefferies (MarketScreener headline); Nirmal Bang (report read); Informist (24-Jul-2026); n.d. = not disclosed' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (used)', `Price ÷ next full-year EPS before exceptional items, 1-Apr-2021 to ${ASOF_TXT}, every 5th weekly close (house sampling): median ${n1(PE.med)}x, 25th-75th percentile ${n1(PE.p25)}-${n1(PE.p75)}x, range ${n1(PE.min)}-${n1(PE.max)}x; ${PE.n} points`, `**Starting point: ${n1(PE.med)}x**`],
      ['2. Trough years left out', `${troughAdj.join(', ')}: EPS ₹${n1(epsAdj[2023])} is below half of FY20's ₹${n1(epsAdj[2020])}, so the Apr-2021 to Mar-2022 weeks (forward P/E ~124x) are excluded. FY24 (₹${n1(epsAdj[2024])}) is above half of FY21's ₹${n1(epsAdj[2021])}; FY27E (₹${n1(F.eps[0])}) above half of FY25's ₹${n1(epsAdj[2025])}`, 'Rule applied as written'],
      ['3. One-offs', `FY22 EPS ₹44.64 includes the Elica remeasurement gain (₹${n1(epsAdj[2022])} before it); FY24-FY26 carry small items. On reported EPS the house median is ${n1(FM.median)}x (FY23 and FY24 both troughs). Forecasts carry no one-offs, so the base uses EPS before them (A18 batch practice)`, 'Sensitivity row'],
      ['4. Regime break (flagged)', `By year of price: ${byYear.map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}. Until Feb-2024 the parent held 75% (25% float) and earnings were depressed; after the exit plan (Jan-2025) and the Nov-2025 sale the float is 60% and the stock trades on ~30x forward. House rule on regime breaks: publish on the rule as written, show the post-break window (${ALT.postBreak}x) as a sensitivity and flag it`, 'Flagged'],
      ['5. Sector move', `Appliance and electrical peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector5)}. Excluded as distorted: ${EXCL.map(s => `${shortName(s)} (${pc1(dr5[s])}; ${rup(D.peers.excluded[s].split(':')[0])})`).join('; ')}; with them ${pc1(sector5All)}. Whirlpool itself is not used (its own move is ${pc1(dr5.WHIRLPOOL)})`, `× ${k.toFixed(3)}`],
      ['6. Growth and returns', `Sep-28E EPS ₹${n2(epsSep.base)} is a recovery from FY27E's ₹${n2(F.eps[0])}; ROE {{F.roe.1|pct0}} in FY28E is below a ~12% cost of equity because of the cash`, 'No adjustment (§7c); see the cross-checks'],
      ['7. Result (nearest half-turn)', `${n1(PE.med)}x × ${k.toFixed(3)} = ${n1(PE.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(PE.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(PE.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices, EPS and exceptional-item schedules to ${ASOF_TXT}; AR FY22-FY26; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E before one-offs: median ${n1(PE.med)}x since 2021 (ex FY23), ${n1(PEB)}x since Feb-2025`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdAdjW.map(x => x[0]), yearTicks: true, yearStep: 1, series: [{ name: 'Forward P/E', values: X.fwdAdjW.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: PE.med, text: `Median: ${n1(PE.med)}x` }], source: 'Screener.in weekly prices; FY27-28E EPS GAM estimates. Apr-2021 to Mar-2022 weeks (priced on FY23 EPS) are excluded from the median as a trough' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: ${evMULT.base}x is Whirlpool's ${n1(evMed)}x median trailing EV/EBITDA since April 2021, moved by the same ${pc1(sector5)} and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26) to Sep-28E EBITDA (× ${rest.toFixed(3)}). The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity and 6% terminal growth with the margin rising to 7.5%. Both sit above the share price but well below the P/E target: the P/E route capitalises interest income at ${MULT.base}x and inherits multiples from years when the parent held 75%. That gap is why we flag the result.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the house rule on regime breaks, sub-windows, own moves, peer sub-sets and street views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research. None of the scenarios assumes a control sale or open offer.' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. No debt beyond lease liabilities, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed appliance and electrical peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'vs median since Feb-25', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'WHIRLPOOL' ? '**Whirlpool of India**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : p.symbol === 'LGEINDIA' ? ' (listed Oct-25; sensitivity only)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', dr5[p.symbol] != null && p.symbol !== 'LGEINDIA' ? pc(dr5[p.symbol]) : 'n.a.', drB[p.symbol] != null && p.symbol !== 'LGEINDIA' ? pc(drB[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Excluded from the sector move: Voltas (trough earnings) and Crompton (FY26 loss). LG Electronics India is the closest business peer (refrigerators, washers, ACs) but has no five-year history.` } },
  ],
};

module.exports = { street, valuation };
