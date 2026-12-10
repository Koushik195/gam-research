// Kaynes Technology report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own
// one-year-forward P/E since 1-Dec-2022 and the same-window move of the widened EMS + appliances peer set; EV/EBITDA and
// DCF cross-checks; scenarios; peers).
const X = require('./KAYNES.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, OWN, OWN12, OWNLIST, OWNB, FM, byFY, sector, subsets, k, drL, dr5, medL, P, PEERS, USED, EXCL, shortName,
  MULT, ALT, epsSep, tpAt, EVS, evMULT, rating, ST, medTp, ASOF_TXT, trailPe, medOf, troughYears } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(drL[s])} (${n1(P[s].pe)}x vs ${n1(medL[s])}x)`;
const peerPe = medOf(USED.map(s => P[s].pe));
const fyRow = [2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');
const cur = ST.filter(s => s.current), read = cur.filter(s => s.read);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street after Q1: 14 targets from ₹2,790 to ₹5,000, median ₹${n0(medTp)}; split down the middle`,
  blocks: [
    { p: `Three notes we read in full: Motilal Oswal (Buy, ₹5,000, 8-Aug-2026, 40x FY28E EPS of ₹125.5), PL (Accumulate, ₹4,390, 10-Aug-2026, DCF implying 50x Mar-28E EPS of ₹87) and ICICI Direct (Hold, ₹3,590, 11-Aug-2026, 45x FY28E EPS of ₹80). A Business Today round-up on 10-Aug-2026 reported ten more: Jefferies Buy ₹4,480, IIFL Add ₹4,449, Axis Capital Add ₹4,136, Nomura Neutral ₹4,094, JM Financial Reduce ₹3,850, JPMorgan Neutral ₹3,600, CLSA Hold ₹3,580, Equirus Reduce ₹3,500, Nuvama Reduce ₹3,450 and Investec ₹2,790; Aditya Birla Money (Buy, ₹4,500) is on the Trendlyne listing. The median of the fourteen is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}. Brokers agree that core EMS is healthy; they disagree on how much to believe about metering cash and OSAT/PCB timing, and their FY28E EPS runs from ₹80 to ₹125.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const ourAt = s => { const m = String(s.multiple).match(/(\d+(?:\.\d+)?)x/); return /P\/E|DCF/.test(s.method || '') && m && /FY28E|Mar-28E/.test(s.on || '') ? n0(tpAt(+m[1])) : '–'; };
const sens = [
  ['Post-break window (since 1-Dec-2025, after the disclosure questions)', `Own median ${n1(OWNB.med)}x (${OWNB.n} weeks) × the used peers' move over the same window (${pc1(subsets.postBreak)}) → ${ALT.postBreak}x`, n0(tpAt(ALT.postBreak))],
  ['Last 12 months only (since 1-Oct-2025)', `Own median ${n1(OWN12.med)}x × the used peers' 12-month move (${pc1(subsets.last12)}) → ${ALT.last12}x`, n0(tpAt(ALT.last12))],
  ['Peers\' five-year move instead of the same-window move', `${n1(OWN.med)}x × (${pc1(subsets.five)}) → ${ALT.five}x`, n0(tpAt(ALT.five))],
  ['Syrma SGS added to the set (listed Aug-2022; same window)', `Set median ${pc1(subsets.withSyrma)} (Syrma ${pc1(drL.SYRMA)}) → ${ALT.withSyrma}x`, n0(tpAt(ALT.withSyrma))],
  ['Dixon added as reported', `Set median ${pc1(subsets.withDixon)} (Dixon ${pc1(drL.DIXON)}, inflated by one-off gains) → ${ALT.withDixon}x`, n0(tpAt(ALT.withDixon))],
  ['EMS names only (PG Electroplast, Syrma SGS)', `${pc1(subsets.emsOnly)} → ${ALT.emsOnly}x`, n0(tpAt(ALT.emsOnly))],
  ['House forwardMedian (every fifth weekly close)', `${n1(FM.median)}x × ${k.toFixed(3)} → ${ALT.house}x`, n0(tpAt(ALT.house))],
  ['Kaynes\' own move instead of the sector\'s (not allowed in the base, §7c)', `${n1(OWN.med)}x × (${pc1(drL.KAYNES)}) → ${X.half(OWN.med * (1 + drL.KAYNES / 100))}x`, n0(tpAt(X.half(OWN.med * (1 + drL.KAYNES / 100))))],
  ['Street multiples on our EPS', '40x (Motilal Oswal) / 45x (ICICI Direct) / 50x (PL\'s implied) on our Sep-28E EPS', `${n0(tpAt(40))} / ${n0(tpAt(45))} / ${n0(tpAt(50))}`],
  ['What the share price implies', `₹${n0(price)} ÷ our Sep-28E EPS of ₹${n2(epsSep.base)}`, `${n1(price / epsSep.base)}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Kaynes' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The brokers that disclose a method use P/E on one-year-forward EPS (Motilal Oswal, ICICI Direct; Nomura on EMS plus a value for OSAT/PCB) or a DCF that they express as a P/E (PL). The "At our EPS" column applies each broker\'s FY28E multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...cur.map(s => [`${s.broker} (${sd(s.date)})${s.roundup ? '*' : ''}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), rup(s.thesis)]),
      ...ST.filter(s => !s.current).map(s => [`${s.broker} (${sd(s.date)}, superseded)`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Core EMS worth its historical multiple; our EPS is far below the street, so the target sits near the street median'] },
    ], source: `Motilal Oswal, PL and ICICI Direct reports read; * = Business Today round-up of 10-Aug-2026 (secondary; methods mostly not stated); Aditya Birla Money from the Trendlyne listing. n.d. = not disclosed. Median of the ${cur.length} current targets: ₹${n0(medTp)}.` } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window', `Listed 22-Nov-2022, so less than five years of history. Recent-listing rule: since listing with the IPO month skipped, 1-Dec-2022 to ${ASOF_TXT}; the peers' move is measured over the same window (§7c, A21)`, 'Three years and ten months'],
      ['2. Own forward P/E', `Price ÷ next full-year EPS on every weekly close (${OWN.n} points; realised EPS, then ours for FY27E-FY29E): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x. Including the listing week: ${n1(OWNLIST.med)}x. House forwardMedian (every fifth week): ${n1(FM.median)}x`, `**Starting point: ${n1(OWN.med)}x**`],
      ['3. Trough years', `None: EPS ₹16.37 (FY23), ₹28.68 (FY24), ₹45.80 (FY25), ₹54.28 (FY26), our FY27E ₹${n2(F.eps[0])} (above half of FY26). Trough years: ${troughYears.length ? troughYears.join(', ') : 'none'}`, 'No exclusions'],
      ['4. Turnaround or regime break?', `Not a turnaround. By fiscal year: ${fyRow}. FY26's ${n1(byFY(2026).med)}x is high partly because our FY27E EPS (the "forward" year for those dates) is below what the market then expected. A de-rating break after Dec-2025: published on the rule, post-break window shown below (BRIEF, 1-Dec rule)`, 'Rule applied as written; flagged'],
      ['5. One-offs (§4)', 'Exceptional items small (FY26 −₹2.6 cr pre-tax); QIP interest income is recurring only while the cash lasts and is not excluded', 'Reported EPS used'],
      ['6. Sector move (same window)', `EMS peers are thin once Kaynes is left out (Dixon one-off gains, Amber trough, Syrma listed Aug-2022), so the set is widened to the appliance set, as in our Dixon, Amber, PG Electroplast and Syrma reports: ${USED.map(drTxt).join('; ')}; median ${pc1(sector)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${rup(D.peers.excluded[s].split(':')[0])})`).join('; ')}`, `× ${k.toFixed(3)}`],
      ['7. Growth vs the street', 'Brokers pay 40-50x FY28E EPS that is 30-100% above ours; our EPS already embeds a slower ramp', 'No adjustment (§7c); see sensitivities'],
      ['8. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; Kaynes ${n1(trailPe)}x on trailing EPS (₹${n2(X.trailEps)})`, 'Above most peers, as it has been since listing'],
      ['9. Returns', 'ROE 9.6% in FY26, {{F.roe.1|pct}} in FY28E, below a 13.4% cost of equity', 'Argues for caution; no discount added (§7c)'],
      ['10. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['11. Bull / bear', `Bull: no sector move (${n1(OWN.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Regime-break flag.** Kaynes de-rated after the December-2025 disclosure questions and the May-2026 guidance miss: on ${ASOF_TXT} it traded at ${n1(X.fwdNow)}x our FY28E EPS and ${n1(X.sepNow)}x Sep-28E, and its trailing P/E was ${pc1(drL.KAYNES)} below its own median since listing. The rule (own median × the sector's move, not the stock's own move) assumes that over 12 months the market pays Kaynes roughly what it has paid on average since listing, less the sector's ${pc1(sector)}. The post-break window gives a similar ${ALT.postBreak}x, because our lower EPS raises the recent forward P/E. The risk to this view is that the de-rating is permanent: the street's 40-45x on our EPS would give ₹${n0(tpAt(40))}-${n0(tpAt(45))}, below the share price.` },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median ${n1(OWN.med)}x since Dec-2022; ${n1(X.fwdNow)}x at 30-Sep-2026`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every weekly close); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street 45x on our EPS', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(45), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr less net debt', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA, the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Dec-2022 moved by the same ${pc1(sector)}) gives ₹${n0(mv('ev').value)}, close to the target. The DCF gives only ₹${n0(mv('dcf').value)}: the engine holds working capital at FY26's ~57% of sales (inventory, receivables including metering, GST balances, less payables), so every rupee of growth needs ~57 paise of working capital and free cash flow stays negative for years. That is the honest bear case on cash: the P/E target is only worth it if working capital falls back towards the core EMS business's ~53 days, as management promises.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, other windows, peer sub-sets, the stock\'s own move, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash (debt) at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Net debt is small at Mar-2026, so the cost of equity is the discount rate (beta 1.15).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed EMS, appliance and electrical peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs median since Dec-22', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'KAYNES' ? '**Kaynes Technology**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', drL[p.symbol] != null ? pc(drL[p.symbol]) : 'n.a.', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Dixon's trailing P/E includes Aditya Infotech gains. Kaynes and Syrma listed in 2022: their five-year columns cover listing to date.` } },
  ],
};

module.exports = { street, valuation };
