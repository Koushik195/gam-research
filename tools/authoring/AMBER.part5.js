// Amber Enterprises report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own
// one-year-forward P/E since Apr-2021 on EPS before one-offs and the five-year move of the widened EMS + appliances set;
// EV/EBITDA and DCF cross-checks; scenarios; peers).
const X = require('./AMBER.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, OWN, OWNW, OWN12, OWN24, FM, byFY, sector, subsets, k, dr5, P, PEERS, USED, EXCL, shortName,
  MULT, ALT, epsSep, EVS, evMULT, rating, ST, medTp, ASOF_TXT, trailAdj, trailPe, medOf, troughTest } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const peerPe = medOf(USED.map(s => P[s].pe));
const fyRow = [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');
const jun28 = F.eps[1] * 0.75 + F.eps[2] * 0.25;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: six Buys after Q1; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `After the Q1FY27 results (14-Aug-2026) six houses published views we could date, all Buy: PL ₹9,244, Kotak ₹8,600, Aditya Birla Money ₹8,550, ICICI Direct and BOB Capital ₹8,500, Motilal Oswal ₹8,250. The median target is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). Methods: P/E on FY28E or Jun-28E EPS (ICICI Direct 43x, BOB 40x), a sum-of-the-parts that implies 46x Mar-28E EPS (PL), and DCF (Motilal Oswal, Kotak). Brokers agree on the story (Electronics and PCBs, Oppo phones, railways) and on FY28E EPS of ₹182-201, all including Oppo.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const ourAt = s => { const m = String(s.multiple).match(/^(\d+(?:\.\d+)?)x$/); if (s.method !== 'P/E' || !m) return '–'; const e = /Jun-28/.test(s.on) ? jun28 : /FY28/.test(s.on) ? F.eps[1] : null; return e ? n0(Math.round(+m[1] * e / 5) * 5) : '–'; };
const sens = [
  ['Reported EPS instead of EPS before one-offs (house forwardMedian)', `Own median ${n1(FM.median)}x (FY25-26 forward years after the Shivaliks losses) × ${k.toFixed(3)} → ${ALT.reported}x`, tpAt(ALT.reported)],
  ['Last 12 months (since 1-Oct-2025)', `Own median ${n1(OWN12.med)}x × the used peers' move against their own 12-month medians (${pc1(subsets.used12)}) → ${ALT.last12}x`, tpAt(ALT.last12)],
  ['Last 24 months (since 1-Oct-2024)', `Own median ${n1(OWN24.med)}x × same-window peer move (${pc1(subsets.used24)}) → ${ALT.last24}x`, tpAt(ALT.last24)],
  ['Appliance peers only (widened set without PG Electroplast)', `${pc1(subsets.appl4)} → ${ALT.appl4}x`, tpAt(ALT.appl4)],
  ['Used set plus Dixon (one-off-distorted trailing EPS)', `${pc1(subsets.withDixon)} → ${ALT.withDixon}x`, tpAt(ALT.withDixon)],
  ['EMS peers only (PG Electroplast and Dixon)', `${pc1(subsets.emsTwo)} → ${ALT.emsTwo}x`, tpAt(ALT.emsTwo)],
  ['All ten names (Dixon, Kaynes, Syrma, Voltas, Crompton included)', `${pc1(subsets.allTen)} → ${ALT.allTen}x`, tpAt(ALT.allTen)],
  ['No sector move (the bull-case multiple)', `Own median ${n1(OWN.med)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
  ['Street multiples on our EPS', `43x FY28E (ICICI Direct) / 40x Jun-28E (BOB) / 46x Sep-28E (PL-implied)`, `${n0(Math.round(43 * F.eps[1] / 5) * 5)} / ${n0(Math.round(40 * jun28 / 5) * 5)} / ${tpAt(46)}`],
  ['Our multiple on street EPS', `${MULT.base}x on FY28E EPS of ₹${n1(ST.find(s => s.broker === 'ICICI Direct').eps.FY28E)} (ICICI Direct) / ₹${n1(ST.find(s => s.broker === 'Motilal Oswal').eps.FY28E)} (Motilal Oswal)`, `${n0(MULT.base * ST.find(s => s.broker === 'ICICI Direct').eps.FY28E)} / ${n0(MULT.base * ST.find(s => s.broker === 'Motilal Oswal').eps.FY28E)}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Amber' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s P/E multiple to our EPS for the same period.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Lower EPS than the street (minorities, interest) but the house rule\'s multiple, from Amber\'s own five-year history, is well above the street\'s 40-46x'] },
    ], source: 'PL, Motilal Oswal, ICICI Direct and BOB Capital reports read; Kotak Neo (published summary, 17-Aug-2026); Aditya Birla Money (Trendlyne listing). n.d. = method not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window', 'Apr-2021 to 30-Sep-2026 (the house window; listed 2018, no demerger)', 'Five and a half years'],
      ['2. Trough test', `Forward EPS vs half the prior three-year peak: ${troughTest.map(t => `FY${t.fy - 2000} ₹${n1(t.eps)} vs ₹${n1(t.half)}`).join('; ')}. No trough years (house forwardMedian also finds none)`, 'Full window kept'],
      ['3. Own forward P/E', `Price ÷ next full-year EPS on the house sampling (${OWN.n} points): median ${n1(OWN.med)}x on EPS before one-offs; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; every weekly close ${n1(OWNW.med)}x`, `**Starting point: ${n1(OWN.med)}x**`],
      ['4. One-offs (§4)', `FY25 and FY26 EPS are after Shivaliks JV losses and a loan write-off (₹${n1(X.epsAdj[2026] - X.epsRep[2026])} a share in FY26). Forecasts carry none, so the base uses EPS before them (₹${n1(X.epsAdj[2025])} and ₹${n1(X.epsAdj[2026])}). House forwardMedian on reported EPS: ${n1(FM.median)}x (sensitivity)`, 'EPS before one-offs used'],
      ['5. Sector move (five-year)', `Fewer than three EMS peers have a usable five-year P/E (Dixon's trailing EPS carries one-off gains; Kaynes and Syrma listed 2022), so the set is widened to the appliance and electrical set, as in the Dixon report: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${rup(D.peers.excluded[s].split(':')[0])})`).join('; ')}`, `× ${k.toFixed(3)}`],
      ['6. Growth vs the street', 'The street\'s 40-46x on FY28E / Jun-28E EPS already prices Oppo and PCB growth', 'No adjustment (§7c); see sensitivity'],
      ['7. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; Amber ${n1(trailPe)}x on reported and ${n1(trailAdj)}x on FY26 EPS before one-offs`, 'Amber trades far above peers on trailing earnings'],
      ['8. Returns', 'ROE to owners 5-11% (FY24-FY26) vs a 13.1% cost of equity; ~11% on our FY28E', 'Does not support a premium; not deducted (§7c)'],
      ['9. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['10. Bull / bear', `Bull: no sector move (${n1(OWN.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; company adjusted profit FY25-26; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Regime check and flag.** Amber's forward P/E has swung widely but without a one-way break: by fiscal year ${fyRow}. The low readings (FY24, and FY27 so far at ${n1(X.fwdNow)}x our FY28E EPS) came when the market doubted the next year's earnings; the highs when realised EPS fell short. So we find no structural break to start the window from (house rule of 1-Dec: publish on the rule; post-break windows as sensitivities). Note what the history measures: price ÷ the EPS that was actually delivered a year later. Today's ${n1(X.sepNow)}x Sep-28E is on our forecast, which assumes EPS more than doubles from FY26's ₹${n1(X.epsAdj[2026])}. Our ${MULT.base}x gives {{dcf.tp|inr}}, above every broker (₹8,250-9,244); at the street's 40-46x our Sep-28E EPS gives ~₹${tpAt(40)}-${tpAt(46)}. Read this ${rating} as a call on the rule and on Amber delivering its FY28 plan, not as certainty.` },
    { pair: [
      { type: 'line', title: `Forward P/E (EPS before one-offs): median ${n1(OWN.med)}x since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdAdj.filter(x => x[0] >= X.FROM).map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAdj.filter(x => x[0] >= X.FROM).map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling); EPS before one-offs FY25-26; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr less net debt', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA less engine net debt, which roughly equals company net debt plus leases plus minorities' book value) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: ${evMULT.base}x is Amber's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021, moved by the same ${pc1(sector)}. It is lower than the P/E result because EBITDA is forecast to grow less than EPS (operating leverage, falling one-offs) and the phone mix dilutes the margin. The DCF gives ₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target, at a ${n1(V.ke)}% cost of equity, 6% terminal growth and a 6.5% long-run margin; the terminal value is {{dcf.tvShare|pct}} of EV. Both cross-checks sit near the street, ~₹8,400-8,800, and below our P/E target.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the house rule on regime breaks, own windows, peer sub-sets, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash at Mar-27 (negative = net debt, engine basis)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Free cash flow is after tax and minorities (the tax line carries both); the engine discounts at the cost of equity.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed EMS, appliance and electrical peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'AMBER' ? '**Amber Enterprises**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Amber's trailing P/E is on depressed trailing EPS (two loss quarters). Dixon's trailing P/E includes the Aditya Infotech gains. Kaynes and Syrma: moves against medians since listing (2022), not five years.` } },
  ],
};

module.exports = { street, valuation };
