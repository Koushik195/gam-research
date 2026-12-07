// Blue Star report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own forward
// P/E since Apr-2021 on EPS before one-offs and the appliance and electrical peers' move against five-year medians;
// EV/EBITDA and DCF cross-checks; regime-break and other sensitivities; scenarios; peers).
const X = require('./BLUESTARCO.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, PE, PEB, FM, byYear, sector5, sector5All, sector5xW, sectorB, k, dr5, drB, P, PEERS, USED, EXCL, shortName,
  MULT, ALT, epsSep, evMed, evMULT, rest, ttmEbitda, ebitdaSep28, rating, ST, latest, medTp, ASOF_TXT, trailPe, epsAdj } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const peerPe = medOf => medOf(USED.map(s => P[s].pe));
const pl = ST.find(s => s.broker === 'PL Capital'), bob = ST.find(s => s.broker === 'BOBCAPS');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street after Q1: three Buys, one Accumulate, two Holds; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Brokers cut estimates by 5-19% after the Q1FY27 miss and split on what it means. Emkay (Buy, ₹1,900), Nirmal Bang (Buy, ₹1,834) and HSBC (upgraded to Buy, ₹1,780) see a one-off and buy the data-centre story; BOBCAPS (to Hold, ₹1,700), PL Capital (to Accumulate, ₹1,653) and Motilal Oswal (Neutral, ₹1,580) see lasting price competition in room ACs. The median of the six post-Q1 targets is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). Every house that shows its method uses **P/E on FY28E or Jun-28E EPS**, mostly as a sum of segment P/Es: Motilal Oswal 45x Unitary / 40x projects / 25x PEIS; Emkay 60x / 45x / 15x; BOBCAPS 45x for the whole company; PL's sum of the parts equals 40x. ICICI Securities' May note (Add, ₹1,990, DCF) predates Q1 and is not in the median.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes as cited; company filings; GAM Research' } },
  ],
};

// Single P/E multiple: apply it to our EPS for the same year; SOTP of segment P/Es: implied FY28E P/E (target ÷ the broker's
// FY28E EPS) on our FY28E EPS.
const ourAt = s => {
  if (!/P\/E/.test(s.method || '')) return '–';
  const one = String(s.multiple).match(/^(\d+(?:\.\d+)?)x$/);
  if (one) return n0(Math.round(+one[1] * (/Jun-28/.test(s.on) ? F.eps[1] * 0.75 + F.eps[2] * 0.25 : F.eps[1]) / 5) * 5);
  return s.eps?.FY28E ? n0(Math.round(s.tp / s.eps.FY28E * F.eps[1] / 5) * 5) : '–';
};
const sens = [
  ['Post-2024 window (regime break; flagged)', `Own forward median since 1-Apr-2024 ${n1(PEB)}x × peers' move vs medians since 1-Apr-2024 (${pc1(sectorB)}) → ${ALT.postBreak}x`, tpAt(ALT.postBreak)],
  ['Reported EPS (house forwardMedian, one-offs kept)', `Own forward median ${n1(FM.median)}x × ${k.toFixed(3)} → ${ALT.reported}x`, tpAt(ALT.reported)],
  ['Sector move on all five peers (Voltas and Crompton in)', `${pc1(sector5All)} instead of ${pc1(sector5)} → ${ALT.allFive}x`, tpAt(ALT.allFive)],
  ['Sector move without Whirlpool', `${pc1(sector5xW)} (Havells, Polycab) → ${ALT.exWhirl}x`, tpAt(ALT.exWhirl)],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(PE.med)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
  ['Blue Star\'s own move instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.BLUESTARCO.pe)}x vs its five-year median (${pc1(dr5.BLUESTARCO)}) → ${ALT.ownMove}x`, tpAt(ALT.ownMove)],
  ['Street multiple on our EPS', '45x (BOBCAPS; Motilal Oswal\'s Unitary multiple) on our Sep-28E EPS', tpAt(45)],
  ['Our multiple on street EPS', `${MULT.base}x on FY28E EPS of ₹${n1(bob.eps.FY28E)} (BOBCAPS) / ₹${n1(pl.eps.FY28E)} (PL)`, `${n0(MULT.base * bob.eps.FY28E)} / ${n0(MULT.base * pl.eps.FY28E)}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Blue Star' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). We value the company as a whole rather than by segment, because segment EPS is not reported and the brokers\' segment multiples are not derived from any history. The "At our EPS" column applies each broker\'s P/E to our EPS for the same year; for a sum of the parts it uses the implied P/E (target ÷ the broker\'s FY28E EPS) on our FY28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.current ? '' : ' – before Q1FY27'}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Growth is real; margins are a contractor\'s; the price assumes the 2024-25 multiple returns'] },
    ], source: 'Emkay, BOBCAPS, Motilal Oswal, PL Capital, ICICI Securities (reports read); HSBC and Nirmal Bang (press report, 22-Aug-2026); n.d. = not disclosed. Sources and dates in the research file.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (used)', `Price ÷ next full-year EPS from 1-Apr-2021 to ${ASOF_TXT}, every 5th weekly close (house sampling), on EPS before exceptional items: median ${n1(PE.med)}x, 25th-75th percentile ${n1(PE.p25)}-${n1(PE.p75)}x, range ${n1(PE.min)}-${n1(PE.max)}x (all weekly closes: ${n1(PE.medWeekly)}x). No trough years`, `**Starting point: ${n1(PE.med)}x**`],
      ['2. One-offs', `FY23 EPS ₹20.79 includes the land-sale gain (₹${n1(epsAdj[2023])} before it); FY26 ₹25.66 is after the Labour-Code charge (₹${n1(epsAdj[2026])} before it). On reported EPS the house median is ${n1(FM.median)}x. Forecast years carry no one-offs, so we use EPS before them (A18 batch practice)`, 'Sensitivity row'],
      ['3. Regime break', `By year of price: ${byYear.map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}. The stock re-rated in 2024 with the heatwave and data-centre story. House rule on regime breaks: publish on the rule as written, show the post-break window as a sensitivity (${ALT.postBreak}x) and flag it`, 'Flagged'],
      ['4. Sector move', `Appliance and electrical peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector5)}. Excluded as distorted: ${EXCL.map(s => `${shortName(s)} (${pc1(dr5[s])}; ${rup(D.peers.excluded[s].split(':')[0])})`).join('; ')}; with them ${pc1(sector5All)}. Blue Star itself is not used (its own move is ${pc1(dr5.BLUESTARCO)})`, `× ${k.toFixed(3)}`],
      ['5. Growth vs the street', `The street's 40-50x comes with FY28E EPS of ₹35.8-41 vs our ₹${n2(F.eps[1])}`, 'No adjustment (§7c); see sensitivity'],
      ['6. Peers', `Used peers' median trailing P/E ${n1(peerPe(X.medOf))}x; Blue Star ${n1(P.BLUESTARCO.pe)}x trailing with ROE of 16% (FY26)`, 'Blue Star already trades above peers: no extra signal'],
      ['7. Result (nearest half-turn)', `${n1(PE.med)}x × ${k.toFixed(3)} = ${n1(PE.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(PE.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(PE.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; AR FY24 and Q4FY26 call (one-offs); peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E before one-offs: median ${n1(PE.med)}x since 2021, ${n1(PEB)}x since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdAdjW.map(x => x[0]), yearTicks: true, yearStep: 1, series: [{ name: 'Forward P/E', values: X.fwdAdjW.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: PE.med, text: `Median: ${n1(PE.med)}x` }], source: 'Screener.in weekly prices; FY27-28E EPS GAM estimates' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: ${evMULT.base}x is Blue Star's ${n1(evMed)}x median trailing EV/EBITDA since April 2021, moved by the same ${pc1(sector5)} and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26) to Sep-28E EBITDA (× ${rest.toFixed(3)}). The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity and 6% terminal growth with the margin held at ~8%: on cash flows, today's ₹${n0(price)} needs a margin step-up the company has never delivered. Neither cross-check argues for a higher target; only the post-2024 multiple does.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the house rule on regime breaks, sub-windows, own moves, peer sub-sets and street views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Debt is small and seasonal, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed appliance and electrical peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'vs median since Apr-24', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'BLUESTARCO' ? '**Blue Star**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : p.symbol === 'LGEINDIA' ? ' (listed Oct-25; not used)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', drB[p.symbol] != null ? pc(drB[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Excluded from the sector move: Voltas (trough earnings) and Crompton (FY26 loss). Havells and Polycab are mainly electrical goods and cables; Voltas is the closest business peer.` } },
  ],
};

module.exports = { street, valuation };
