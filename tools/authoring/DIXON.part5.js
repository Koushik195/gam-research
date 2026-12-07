// Dixon Technologies report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own
// one-year-forward P/E since Apr-2021 on EPS before one-off gains and the five-year move of the widened EMS + appliances set;
// EV/EBITDA and DCF cross-checks; scenarios; peers).
const X = require('./DIXON.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, OWN, OWNW, OWNREP, OWN12, OWN24, FM, byFY, sector, subsets, k, dr5, P, PEERS, USED, EXCL, shortName,
  MULT, ALT, epsSep, EVS, evMULT, rating, ST, medTp, ASOF_TXT, aditya, trailAdj, trailPe, medOf } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const peerPe = medOf(USED.map(s => P[s].pe));
const ic = ST.find(s => s.broker === 'ICICI Direct'), em = ST.find(s => s.broker === 'Emkay');
const fyRow = [2022, 2023, 2024, 2025, 2026].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: six Buys and three Holds after Q1; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `After the Q1FY27 results (31-Jul-2026) nine houses published views we could date: Anand Rathi, Emkay, ICICI Direct, Aditya Birla Money, Keynote and Motilal Oswal at Buy (₹16,100-17,800), DAM Capital, Nirmal Bang and BOB Capital at Hold (₹14,000-15,450). The median target is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). Methods: P/E on FY28E or Jun-28E EPS (Anand Rathi 55x, raised from 45x; BOB 45x; ICICI Direct's target is 55x its FY28E EPS) and a two-year-forward DCF (Motilal Oswal). Brokers broadly agree on the story (Vivo, PLI 2.0, components, exports) and disagree on FY28E EPS, ₹257-347.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const ourAt = s => { const m = String(s.multiple).match(/(\d+(?:\.\d+)?)x/); return s.method === 'P/E' && m ? tpAt(+m[1]) : '–'; };
const sens = [
  ['Reported EPS instead of EPS before one-offs (house forwardMedian)', `Own median ${n1(FM.median)}x (FY25-26 forward years include the Aditya gains) × ${k.toFixed(3)} → ${ALT.reported}x`, tpAt(ALT.reported)],
  ['Post-break window: last 12 months (since 1-Oct-2025)', `Own median ${n1(OWN12.med)}x × the used peers' move against their own 12-month medians (${pc1(subsets.used12)}) → ${ALT.last12}x`, tpAt(ALT.last12)],
  ['Last 24 months (since 1-Oct-2024)', `Own median ${n1(OWN24.med)}x × ${k.toFixed(3)} → ${ALT.last24}x`, tpAt(ALT.last24)],
  ['Appliance peers only (natural widened set without PG Electroplast)', `${pc1(subsets.appl4)} → ${ALT.appl4}x`, tpAt(ALT.appl4)],
  ['EMS peers only (PG Electroplast and Amber)', `${pc1(subsets.emsOnly)} → ${ALT.emsOnly}x`, tpAt(ALT.emsOnly)],
  ['All ten names (Amber, Kaynes, Syrma, Voltas, Crompton included)', `${pc1(subsets.allTen)} → ${ALT.allTen}x`, tpAt(ALT.allTen)],
  ['No sector move (the bull-case multiple)', `Own median ${n1(OWN.med)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
  ['Street multiples on our EPS', '55x (Anand Rathi, ICICI implied) / 45x (BOB) on our Sep-28E EPS', `${tpAt(55)} / ${tpAt(45)}`],
  ['Our multiple on street EPS', `${MULT.base}x on FY28E EPS of ₹${n1(ic.eps.FY28E)} (ICICI Direct) / ₹${n1(em.eps.FY28E)} (Emkay)`, `${n0(MULT.base * ic.eps.FY28E)} / ${n0(MULT.base * em.eps.FY28E)}`],
  ['Add the Aditya Infotech stake', `~₹${n0(aditya.valueCr)} cr at the 30-Sep close, ~₹${n0(aditya.perShare)} a share before tax; outside our EPS`, `+${n0(aditya.perShare)}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Dixon' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Volume and partners carry FY28; margins recover only partly; the house rule\'s five-year multiple is well above the recent past'] },
    ], source: 'BOB Capital, Emkay, ICICI Direct and Motilal Oswal (reports read); Anand Rathi, Motilal Oswal post-Q1 (DSIJ summaries); Aditya Birla Money and Keynote (Trendlyne listing); DAM Capital and Nirmal Bang (Business Standard round-up, 3-Aug-2026, via search summaries). n.d. = method not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window', 'Apr-2021 to 30-Sep-2026 (the house window; no listing or demerger since)', 'Five and a half years'],
      ['2. Own forward P/E', `Price ÷ next full-year EPS on the house sampling (${OWN.n} points): median ${n1(OWN.med)}x on EPS before one-off gains; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; every weekly close ${n1(OWNW.med)}x. No trough years (EPS never fell below half its prior peak)`, `**Starting point: ${n1(OWN.med)}x**`],
      ['3. One-offs (§4)', `FY25 and FY26 EPS include Aditya Infotech and lighting gains (₹${n1(X.epsRep[2026] - X.epsAdj[2026])} a share in FY26). Our forecasts carry none, so the base uses the company's adjusted EPS (₹${n1(X.epsAdj[2025])} and ₹${n1(X.epsAdj[2026])}). House forwardMedian on reported EPS: ${n1(FM.median)}x (sensitivity)`, 'Adjusted EPS used'],
      ['4. Sector move (five-year)', `Fewer than three EMS peers have five years of usable P/E (Kaynes and Syrma listed 2022; Amber trough-distorted), so the set is widened to the appliance and electrical set (LGEINDIA): ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${rup(D.peers.excluded[s].split(':')[0])})`).join('; ')}`, `× ${k.toFixed(3)}`],
      ['5. Growth vs the street', 'The street\'s 45-55x on FY28E EPS already assumes the Vivo and PLI 2.0 recovery', 'No adjustment (§7c); see sensitivity'],
      ['6. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; Dixon ${n1(trailPe)}x on reported and ${n1(trailAdj)}x on adjusted trailing EPS`, 'Dixon trades above peers on real earnings: no extra signal'],
      ['7. Returns', 'ROE 28% (FY26, company adjusted) and ~23% in Q1FY27 vs a 12.5% cost of equity', 'Supports a premium; not added (§7c)'],
      ['8. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['9. Bull / bear', `Bull: no sector move (${n1(OWN.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; company adjusted profit FY25-26; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Regime-break flag (house rule for breaks in a stock's own history: publish on the rule as written, show the post-break window as a sensitivity).** Dixon's forward P/E has moved in regimes: by fiscal year ${fyRow}, and ${n1(X.fwdNow)}x at the as-of date. The five-year median mixes the 2021 and 2024-25 peaks, when PLI 1.0 was paying and the Vivo deal was first announced, with the post-PLI period. Since 1-Oct-2025 the median is ${n1(OWN12.med)}x; with the same-window peer move that gives ${ALT.last12}x and ~₹${tpAt(ALT.last12)}, close to the street median. We publish the rule's ${MULT.base}x and flag that the target depends on the market returning to its five-year habit.` },
    { pair: [
      { type: 'line', title: `Forward P/E (adjusted EPS): median ${n1(OWN.med)}x since Apr-2021; last 12 months ${n1(OWN12.med)}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdAdj.filter(x => x[0] >= X.FROM).map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAdj.filter(x => x[0] >= X.FROM).map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling); adjusted EPS FY25-26; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr plus net cash', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: ${evMULT.base}x is Dixon's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 (operating EBITDA, excluding other income), moved by the same ${pc1(sector)}. It agrees with the P/E because both rest on the same history. The DCF gives ₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target and below the share price, at a ${n1(V.ke)}% cost of equity, 6% terminal growth and an EBITDA margin rising only to 4.5%. At 3-4% margins even fast growth throws off little cash after minorities, so most of the value in any price above ~₹${n0(mv('dcf').value)} is a bet on margins rising further or growth lasting longer than 15 years.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the house rule on regime breaks, own windows, peer sub-sets, growth and returns views are shown, not added to the base multiple.' } },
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
    ], source: 'GAM Research. Net cash, so the cost of equity is the discount rate; free cash flow is after tax and minorities (the tax line carries both).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed EMS, appliance and electrical peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'DIXON' ? '**Dixon Technologies**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Dixon's trailing P/E and EV/EBITDA include the Aditya Infotech gains. Kaynes and Syrma: moves against medians since listing (2022), not five years.` } },
  ],
};

module.exports = { street, valuation };
