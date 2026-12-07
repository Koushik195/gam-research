// Voltas report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own forward P/E
// since Apr-2021 on EPS before exceptional items, trough years left out, and the appliance and electrical peers' five-year move;
// EV/EBITDA and DCF cross-checks; sensitivities; scenarios; peers).
const X = require('./VOLTAS.ctx');
const { D, F, V, AJ, n0, n1, n2, pc, pc1, price, mv, HB, HR, HT, HALL, H23, FM, troughU, sectorDr, sens: SN, k, derate, MED5, P, PEERS, USED, EXCL, shortName,
  MULT, ALT, epsSep, evMed, evP25, evMULT, ebitdaSep28, rating, ST, latest, medTp, ASOF_TXT, byFy, epsUnd } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const ourAt = s => { const m = String(s.multiple || '').match(/^(\d+(?:\.\d+)?)x$/); if (s.method !== 'P/E' || !m) return '–'; const e = /Jun-28/.test(s.on) ? F.eps[1] * 0.75 + F.eps[2] * 0.25 : F.eps[1]; return n0(+m[1] * e); };
const pl = ST.find(s => s.broker === 'Prabhudas Lilladher'), mo = ST.find(s => s.broker === 'Motilal Oswal'), bob = ST.find(s => s.broker === 'BOB Capital Markets');
const peerPe = X.medOf(USED.map(s => P[s].pe));
// Street-style SOTP on our FY28E segment profit (MOSL multiples): UCP 45x, EMPS + engineering 25x, Voltbek Rs20/sh; tax 25.5%
const segEps = key => F.seg[key].adjEbitda[1] * (1 - 0.255) / F.shares;
const sotpMo = 45 * segEps('ucp') + 25 * (segEps('emps') + segEps('eps')) + 20 + (AJ.unallocNet[1] - F.interest[1]) * (1 - 0.255) / F.shares * 25;
const fyRow = Object.entries(byFy).map(([f, v]) => `FY${String(f).slice(2)} ${n1(X.medOf(v))}x`).join(', ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: mostly Hold after Q1, but every target is above today's price; median ₹${n0(medTp)}`,
  blocks: [
    { p: `Nine brokers updated after the Q1FY27 results (14-Aug-2026) or later. Two rate the stock Buy (UBS ₹1,560, Citi ₹1,550), five Hold/Neutral/Accumulate (BOB Capital ₹1,440, Elara ₹1,410, Nomura ₹1,357, PL ₹1,308, MOSL ₹1,290, Nuvama ₹1,220 after upgrading from Reduce on 23-Sep) and one Underperform (CLSA ₹1,160). The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n0(price)}: the targets were set when the stock traded at ₹1,270-1,320 and the price has since fallen ~17%. Methods: **P/E on Jun-28E** (Elara 37x, BOB Capital 45x) or a **SOTP** with UCP on P/E (MOSL 45x FY28E, Nuvama 38x Sep-27E), projects and engineering at 25x and Voltbek at ₹20 a share or 1.5x sales; PL's SOTP implies 43x FY28E. Most brokers cut FY27-28E EPS after Q1 (PL −4% / −2%, MOSL −6% / −7%, Nuvama −10% / −9%).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const sens = [
  ['House forwardMedian on reported EPS (FY23 also a trough year)', `Median ${n1(FM.median)}x (trough years ${FM.troughYears.join(', ')}) × ${k.toFixed(3)} → ${ALT.reported}x`, tpAt(ALT.reported)],
  ['FY23 add-back after Screener\'s tax figure (FY23 EPS ₹7.35: a trough year)', `Median ${n1(HT.med)}x × ${k.toFixed(3)} → ${ALT.scrTax}x`, tpAt(ALT.scrTax)],
  ['Window since Apr-2023 (after the 2021-22 consumer-durables peak; regime-break row)', `Median ${n1(H23.med)}x × ${k.toFixed(3)} → ${ALT.since23}x`, tpAt(ALT.since23)],
  ['No trough rule at all (reported EPS, every week kept)', `Median ${n1(HALL.med)}x × ${k.toFixed(3)} → ${ALT.all}x`, tpAt(ALT.all)],
  ['Sector move without Whirlpool (its P/E rose because profit fell)', `${pc1(SN.exWhirl)} → ${ALT.exWhirl}x`, tpAt(ALT.exWhirl)],
  ['No sector move (the bull-case multiple)', `${n1(HB.med)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
  ['Street P/E multiples on our EPS', 'Elara 37x / BOB Capital 45x on our Jun-28E EPS', `${ourAt(ST.find(s => s.broker === 'Elara Securities'))} / ${ourAt(bob)}`],
  ['Our multiple on street EPS', `${MULT.base}x on FY28E EPS of ₹${n1(pl.eps.FY28E)} (PL) / ₹${n1(mo.eps.FY28E)} (MOSL) / ₹${n1(bob.eps.FY28E)} (BOB)`, `${n0(MULT.base * pl.eps.FY28E)} / ${n0(MULT.base * mo.eps.FY28E)} / ${n0(MULT.base * bob.eps.FY28E)}`],
  ['MOSL-style SOTP on our FY28E segment profit', 'UCP 45x, projects and engineering 25x, Voltbek ₹20 a share', n0(Math.round(sotpMo / 5) * 5)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the result hangs on one year of history`,
  blocks: [
    { h: 'How the street values Voltas' },
    { p: 'We use the street\'s method so the target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The SOTP houses also value the core room-AC business on P/E, so P/E is the common denominator. The "At our EPS" column applies each P/E broker\'s multiple to our EPS for the same period.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Share gains are real; margin recovers to 7% by FY29E; the stock has de-rated more than the earnings risk'] },
    ], source: 'PL, MOSL, BOB Capital Markets (reports read); Elara, Nuvama (report summaries); UBS, Citi, Nomura, CLSA (CNBC-TV18, 17-Aug-2026); n.d. = method not disclosed. Sources and dates in the research file.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window and series', `One-year-forward P/E (price ÷ next full year's EPS; FY27E-28E our estimates) on every 5th weekly close from Apr-2021 to ${ASOF_TXT}, as the house series`, 'Apr-2021 to Sep-2026'],
      ['2. One-offs (§4)', `FY23 EPS carries a ₹243.8 cr provision on two terminated overseas contracts (no tax credit): ₹4.08 reported, ₹${n2(epsUnd[2023])} before it. FY26 carries the ₹26.5 cr Labour Codes charge (₹${n2(epsUnd[2026])} before it). Following batch practice (A18; BRITANNIA, DABUR) the base uses EPS before exceptional items; forecasts carry none`, 'EPS before exceptional items'],
      ['3. Trough years (§4)', `Forward EPS below half the best of the previous three years: ${troughU.join(' and ')} (₹7.62 vs half of ₹15.87; ₹${n2(epsUnd[2026])} vs half of ₹25.43). FY23 before the provision (₹${n2(epsUnd[2023])}) is above half of FY21 (₹7.94) and stays in; on reported EPS it would be a trough too (house forwardMedian: ${FM.troughYears.join(', ')})`, `${troughU.join(', ')} left out`],
      ['4. Own forward P/E (used)', `Median ${n1(HB.med)}x on ${HB.n} points; 25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; by forward year: ${fyRow}. The FY23 weeks (Apr-2021 to Mar-2022, ~104x) lift the median; house forwardMedian on reported EPS ${n1(FM.median)}x`, `**Starting point: ${n1(HB.med)}x**`],
      ['5. Sector move (five years)', `Appliance and electrical peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(derate[s])}`).join(', ')}; median ${pc1(sectorDr)} (the set in LGEINDIA.ctx.js). Excluded: ${EXCL.map(s => `${shortName(s)} (${rup(D.peers.excluded[s].split(':')[0])})`).join('; ')}; LG Electronics India (no five-year history). Voltas itself ${pc1(derate.VOLTAS)} (not used, §7c)`, `× ${k.toFixed(3)}`],
      ['6. Growth vs the street', `Our FY28E EPS (₹{{F.eps.1|n2}}) is 10-16% below PL, MOSL and BOB Capital; their 37-45x multiples sit on higher EPS`, 'No adjustment (§7c); see sensitivity'],
      ['7. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; Voltas ${n1(P.VOLTAS.pe)}x on trough FY26-Q1FY27 earnings`, 'No extra signal'],
      ['8. Result (nearest half-turn)', `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['9. Bull / bear', `Bull: no sector move (${n1(HB.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(HB.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; AR FY24 and FY26 for exceptional items; peers' P/E from Screener.in at the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { callout: `**Read this before using the target.** The base multiple is the rule's answer, but it depends on one judgement. Adding back the FY23 provision keeps the Apr-2021 to Mar-2022 weeks in the history, when the stock traded at ~104x the EPS that FY23 actually delivered; those weeks are nearly a third of the sample and lift the median from ~${n1(FM.median)}x to ${n1(HB.med)}x. Treat FY23 as reported (a trough year) or start the window in Apr-2023, and the multiple is ${ALT.reported}x and the value ₹${tpAt(ALT.reported)}, a HOLD. We publish the rule as written and flag the break, as GAM Research decided for regime breaks on 1-Dec.` },
    { pair: [
      { type: 'line', title: `Forward P/E outside trough years: median ${n1(HB.med)}x; ${n1(X.fwdNow)}x FY28E today`, unit: 'Price ÷ next full-year EPS (x)', x: X.HS.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.HS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; EPS before exceptional items; FY24 and FY26 forward years left out' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)} (${pc(mv('ev').vsTarget)} vs the target): ${evMULT.base}x is Voltas's own one-year-forward EV/EBITDA median since Apr-2021 (${n1(evMed)}x, EBITDA after the JV share, the same trough years left out) moved by the same ${pc1(sectorDr)}; it agrees with the P/E because it is built from the same history. The DCF gives ₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target and well below the share price, at an ${n1(V.ke)}% cost of equity, 6% terminal growth and an EBITDA margin fading to 7%: on cash flows, Voltas has never earned what its multiples imply, because working capital absorbs much of the profit. The DCF is the strongest argument against the base case.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, own moves, sub-windows, peer sub-sets, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; UCP margin {{as.segments.0.marginPct.0|pct}} → {{as.segments.0.marginPct.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash and investments at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Net cash, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed appliance and electrical peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Five-year median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'VOLTAS' ? '**Voltas**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : p.symbol === 'LGEINDIA' ? ' (no five-year history)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', MED5[p.symbol] != null ? n1(MED5[p.symbol]) : 'n.a.', derate[p.symbol] != null ? pc(derate[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Crompton excluded (Q4FY26 loss). Havells and Polycab are mainly electrical goods and cables.` } },
  ],
};

module.exports = { street, valuation };
