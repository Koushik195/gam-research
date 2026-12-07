// Titan report, part 5: the street and the valuation (P/E on Sep-28E EPS, multiple derived from the stock's own forward P/E
// history and the de-rating of listed jewellery and retail peers; EV/EBITDA and DCF cross-checks; scenarios; peers).
const X = require('./TITAN.ctx');
const { D, F, V, n0, n1, pc, price, mv, HA, FM, byFy, medExOneOff, two, sectorDr, sens, k, derate, P, PEERS, USED, EXCL, shortName,
  MULT, epsSep, evMed, evMULT, evConv, ttmEbitda, ebitdaSep28, rating, ST, postQ1, medTp, ASOF_TXT, medOf, half, MED5, eps26x, eps27x, A, b } = X;
const r10 = v => Math.round(v / 10) * 10;
const drTxt = s => `${shortName(s)} ${pc(derate[s])}`;
const peerPe = medOf(USED.map(s => P[s].pe));
const tpAt = m => n0(r10(m * epsSep.base));
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return `${+dd}-${mon}-${y.slice(2)}`; };
const fac = d => (1 + d / 100);
const row = (label, d) => [label, `Sector ${pc1(d)}: ${n1(HA.med)}x × ${fac(d).toFixed(3)} = ${half(HA.med * fac(d))}x`, tpAt(half(HA.med * fac(d)))];
const pc1 = X.pc1;
const streetPe = s => (s.method === 'P/E' ? parseFloat(s.multiple) : null);
const lo = Math.min(...postQ1.map(s => s.tp)), hi = Math.max(...postQ1.map(s => s.tp));
const pos = postQ1.filter(s => /Buy|Add|Overweight|Accumulate|Outperform/.test(s.rating)).length;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street after Q1: ${pos} of ${postQ1.length} positive, targets ₹${n0(lo)}-${n0(hi)}, median ₹${n0(medTp)}`,
  blocks: [
    { p: `After the Q1FY27 results (7-Aug-2026) most brokers raised estimates and targets, and the stock hit a record ₹5,121 on 10 August. Motilal Oswal has the highest target (₹6,000, 60x Sep-28E EPS); ICICI Direct uses 70x FY28E; Emkay raised its multiple from 54x to 60x Jun-28E; Geojit uses 63x FY28E. Elara cut its rating to Accumulate after the run-up, Jefferies stayed at Hold (₹5,000) and HDFC Institutional at Reduce (₹4,350, DCF), arguing that tough comparables and competition will weigh on the second half. The median of the ${postQ1.length} post-result targets is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n0(price)}: the stock fell ${Math.abs(Math.round((price / 5165 - 1) * 100))}% from its late-August level during September, a slide that began with the Prime Minister's second appeal on gold (1-Sep-2026).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Company documents and broker notes as cited; GAM Research' } },
  ],
};

const sensRows = [
  ['EPS before one-time items', `FY26 EPS ₹${n1(eps26x)} (before the labour-code charge) and FY27E ₹${n1(eps27x)} (before the duty gain): median ${n1(medExOneOff)}x × ${k.toFixed(3)} = ${half(medExOneOff * k)}x`, tpAt(half(medExOneOff * k))],
  row('Jewellery peer alone (Kalyan Jewellers)', sens.jewellery),
  row('Retail peers alone (without Kalyan)', sens.retail),
  row('Thangamayil added (profit tripled in FY26 on gold gains)', sens.withThanga),
  ['Only the last two years (since Oct-2024)', `Median ${n1(two)}x, de-rated ${half(two * k)}x`, tpAt(half(two * k))],
  ['No sector de-rating (our bull multiple)', `${MULT.bull}x on base EPS`, tpAt(MULT.bull)],
  ['Titan\'s own de-rating instead of the sector\'s', `Titan's trailing P/E is ${pc(derate.TITAN)} vs its five-year median: ${half(HA.med * fac(derate.TITAN))}x`, tpAt(half(HA.med * fac(derate.TITAN)))],
  ['Street multiples (60x, 63x, 70x)', 'Applied to our Sep-28E EPS', `${tpAt(60)} / ${tpAt(63)} / ${tpAt(70)}`],
  ['Growth and returns', `EPS growth ~${Math.round(X.epsCagrFwd)}% a year FY26-29E; ROE {{F.roe.1|pct}} in FY28E vs an 11.9% cost of equity. Both are already in Titan's own history`, 'not applied'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Titan' },
    { p: 'Every broker that shows its working values Titan on a price-to-earnings multiple of FY28E, Jun-28E or Sep-28E EPS (60-70x); Prabhudas Lilladher uses a sum of the parts that values CaratLane and TEAL separately, and HDFC Institutional a DCF. We use P/E on Sep-28E EPS (half FY28E, half FY29E), the year the market will be looking at in September 2027.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', streetPe(s) ? tpAt(streetPe(s)) : '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Best jeweller in India; FY26-27 growth is the gold price; margin capped near 11%; multiple should follow the de-rated sector'] },
    ], source: 'Broker notes and press summaries as cited in our research file (7-Jul to 17-Aug-2026); n.d. = not disclosed to us. July rows followed the quarterly business update and are not in the median.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (base)', `One-year-forward P/E since Apr-2021 on reported EPS (our FY27-28E for the latest forward years; forwardMedian): median ${n1(HA.med)}x (25th-75th percentile ${n1(HA.p25)}-${n1(HA.p75)}x; range ${n1(HA.min)}-${n1(HA.max)}x). Trough years left out: ${FM.troughYears.join(', ') || 'none (forward EPS never a loss or below half the prior peak)'}. By forward year: ${Object.entries(byFy).map(([f, v]) => `FY${String(f).slice(2)} ${n1(medOf(v))}x`).join(', ')}`, `**Starting point: ${n1(HA.med)}x**`],
      ['2. One-offs (§4)', `FY26 EPS carries a ₹101 cr exceptional charge (₹${n1(A.eps[b])} reported, ₹${n1(eps26x)} before) and our FY27E EPS a ₹407 cr duty gain (₹${n1(F.eps[0])}, ₹${n1(eps27x)} before). The median on EPS before both is ${n1(medExOneOff)}x`, 'Small and partly offsetting; base stays on reported EPS (house function); the other is a sensitivity row'],
      ['3. Sector de-rating', `One usable jewellery peer is too thin, so the set is widened to the listed retail set (thin-peer-set rule). Trailing P/E on ${ASOF_TXT} vs five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sectorDr)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${D.peers.excluded[s].split(/[:.]/)[0]})`).join('; ')}. Titan itself (${pc(derate.TITAN)}) is not used`, `× ${k.toFixed(3)}`],
      ['4. Growth vs the street', `The street's 60-70x assumes 20-25% profit growth to FY28E; ours is ~${Math.round(X.epsCagrFwd)}% a year over FY26-29E, with gold flat`, 'No adjustment (§7c); see sensitivity'],
      ['5. Peers', `Peer median trailing P/E ${n1(peerPe)}x; Titan ${n1(P.TITAN.pe)}x (Screener basis at the 30-Sep close); Kalyan Jewellers ${n1(P.KALYANKJIL.pe)}x`, 'Titan trades at a premium to every peer but DMart and Trent'],
      ['6. Returns vs cost of capital', 'ROE 37% in FY26 and {{F.roe.2|pct}} in FY29E vs an 11.9% cost of equity', 'Supports a premium multiple; already in the history'],
      ['7. Result (nearest half-turn)', `${n1(HA.med)}x × ${k.toFixed(3)} = ${n1(HA.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no de-rating (${n1(HA.med)}x). Bear: 25th-percentile forward P/E, de-rated (${n1(HA.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT}; peer multiples at the NSE close; GAM estimates for FY27-28E EPS in the forward series` } },
    { pair: [
      { type: 'line', title: `Forward P/E since 2021: median ${n1(HA.med)}x; our ${MULT.base}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.HS.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.HS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: HA.med, text: `Median ${n1(HA.med)}x`, color: '#6b7280' }], source: 'Screener.in prices and EPS; GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E after lease payments, cost of equity {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.1.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr less net debt incl. leases (gold on loan excluded)`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.2.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)}: ${evMULT.base}x is Titan's ${n1(evMed)}x median trailing EV/EBITDA since 2021, cut by the same ${Math.abs(sectorDr).toFixed(1)}% and restated from trailing EBITDA (₹${n0(ttmEbitda)} cr, year to Jun-26) to Sep-28E (× ${evConv.toFixed(3)}). It lands close to the P/E value. The DCF gives only ₹${n0(mv('dcf').value)}: a jeweller's growth is absorbed by inventory, so little of the profit is free cash, and 15 years of growth fading from 14% to 10% at an 11.9% discount rate explain well under half of today's price. The DCF is rough here (the model sizes working capital on revenue including bullion), but the message is the same as the P/E: the price needs the boom to continue. That is why we rate Valuation RED.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, peer sub-sets, own-history windows, own de-rating, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector de-rating).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue incl. bullion {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EPS {{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, de-rated).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt incl. leases at Mar-27, gold on loan excluded (negative = debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Free cash flow to the firm after capex and lease payments; beta 0.9, cost of equity 11.9% used as the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed jewellery and retail peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'TITAN' ? '**Titan**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', MED5[p.symbol] != null ? n1(MED5[p.symbol]) : '–', derate[p.symbol] != null ? pc(derate[p.symbol]) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year median trailing P/E from Oct-2021 (later where the listing or positive earnings start later). Page Industries and Thangamayil are on a standalone basis.` } },
  ],
};

module.exports = { street, valuation };
