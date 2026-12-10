// Syrma SGS report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own
// one-year-forward P/E since 1-Dec-2022 and the same-window move of the widened EMS + appliances peer set; EV/EBITDA and
// DCF cross-checks; scenarios; peers).
const X = require('./SYRMA.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, OWN, OWN12, OWNLIST, FM, byFY, sector, subsets, k, drL, dr5, medL, P, PEERS, USED, EXCL, shortName,
  MULT, ALT, epsSep, tpAt, EVS, evMULT, rating, ST, medTp, ASOF_TXT, trailPe, medOf, troughYears } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(drL[s])} (${n1(P[s].pe)}x vs ${n1(medL[s])}x)`;
const peerPe = medOf(USED.map(s => P[s].pe));
const fyRow = [2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');
const cur = ST.filter(s => s.current);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buys and two Holds after Q1; median target ₹${n0(medTp)}, below the share price`,
  blocks: [
    { p: `Four brokers published after the Q1FY27 results: Motilal Oswal (Buy, ₹1,770, 30-Jul-2026), ICICI Direct (Buy, ₹1,680, 31-Jul-2026, 52x FY28E EPS), BOB Capital (Hold, ₹1,460, 31-Jul-2026, 45x Jun-28E EPS) and PL (Hold, ₹1,409, 30-Jul-2026, 45x FY28E EPS). The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}: the stock rose ~20% in September and closed above every published target. ${rup(D.street.unverified)} Brokers agree on the story (exports, ODM, MedTech, PCB) and on FY28E revenue of ~₹9,000 cr; they disagree on what to pay (45-52x).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const ourAt = s => { const m = String(s.multiple).match(/(\d+(?:\.\d+)?)x/); return s.method === 'P/E' && m ? n0(tpAt(+m[1])) : '–'; };
const sens = [
  ['Last 12 months only (since 1-Oct-2025)', `Own median ${n1(OWN12.med)}x × the used peers' 12-month move (${pc1(subsets.last12)}) → ${ALT.last12}x`, n0(tpAt(ALT.last12))],
  ['Peers\' five-year move instead of the same-window move', `${n1(OWN.med)}x × (${pc1(subsets.five)}) → ${ALT.five}x`, n0(tpAt(ALT.five))],
  ['Kaynes added to the set (listed Nov-2022; same window)', `Set median ${pc1(subsets.withKaynes)} (Kaynes ${pc1(drL.KAYNES)}) → ${ALT.withKaynes}x`, n0(tpAt(ALT.withKaynes))],
  ['Dixon added as reported', `Set median ${pc1(subsets.withDixon)} (Dixon ${pc1(drL.DIXON)}, inflated by one-off gains) → ${ALT.withDixon}x`, n0(tpAt(ALT.withDixon))],
  ['EMS names only (PG Electroplast, Kaynes)', `${pc1(subsets.emsOnly)} → ${ALT.emsOnly}x`, n0(tpAt(ALT.emsOnly))],
  ['House forwardMedian (every fifth weekly close)', `${n1(FM.median)}x × ${k.toFixed(3)} → ${ALT.house}x`, n0(tpAt(ALT.house))],
  ['No sector move (the bull-case multiple)', `Own median ${n1(OWN.med)}x → ${MULT.bull}x`, n0(tpAt(MULT.bull))],
  ['Street multiples on our EPS', '45x (PL, BOB Capital) / 52x (ICICI Direct) on our Sep-28E EPS', `${n0(tpAt(45))} / ${n0(tpAt(52))}`],
  ['What the share price implies', `₹${n0(price)} ÷ our Sep-28E EPS of ₹${n2(epsSep.base)}`, `${n1(price / epsSep.base)}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Syrma SGS' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). Every broker that discloses a method uses P/E on one-year-forward EPS. The "At our EPS" column applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...cur.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), rup(s.thesis)]),
      ...ST.filter(s => !s.current).map(s => [`${s.broker} (${sd(s.date)}, superseded or stale)`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Strong growth and a better mix, but the price already pays far more than the stock\'s own history and its peers'] },
    ], source: 'PL, BOB Capital and ICICI Direct reports read; Motilal Oswal, Geojit and earlier notes from the Trendlyne listing (method not visible). n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window', `Listed 26-Aug-2022, so less than five years of history. Recent-listing rule: since listing with the IPO months skipped, 1-Dec-2022 to ${ASOF_TXT}; the peers' move is measured over the same window (§7c, A21)`, 'Three years and ten months'],
      ['2. Own forward P/E', `Price ÷ next full-year EPS on every weekly close (${OWN.n} points): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x. Including the IPO months: ${n1(OWNLIST.med)}x. House forwardMedian (every fifth week): ${n1(FM.median)}x`, `**Starting point: ${n1(OWN.med)}x**`],
      ['3. Trough years', `None: EPS ₹6.75 (FY23), ₹6.04 (FY24), ₹9.53 (FY25), ₹16.48 (FY26); FY24 is above half of FY23. Trough years: ${troughYears.length ? troughYears.join(', ') : 'none'}`, 'No exclusions'],
      ['4. Turnaround or regime break?', `Not a turnaround (EPS positive throughout). By fiscal year: ${fyRow}. The forward P/E is low in FY25-26 because realised EPS then jumped; the multiple paid on the earnings the market expected at the time was higher`, 'No break rule applied; see sensitivities'],
      ['5. One-offs (§4)', 'Exceptional items are small (FY25 +₹15 cr, FY26 −₹5 cr after tax); minorities are excluded from EPS throughout', 'Reported EPS used'],
      ['6. Sector move (same window)', `EMS peers are thin once Syrma is left out (Dixon one-off gains, Amber trough, Kaynes listed Nov-2022), so the set is widened to the appliance set, as in our Dixon, Amber and PG Electroplast reports: ${USED.map(drTxt).join('; ')}; median ${pc1(sector)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${rup(D.peers.excluded[s].split(':')[0])})`).join('; ')}`, `× ${k.toFixed(3)}`],
      ['7. Growth vs the street', 'Brokers pay 45-52x one-year-forward EPS for 30%+ growth; our forecasts are close to theirs', 'No adjustment (§7c); see sensitivities'],
      ['8. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; Syrma ${n1(trailPe)}x on trailing EPS (₹${n2(X.trailEps)})`, 'Already far above peers'],
      ['9. Returns', 'ROE 13.8% in FY26 (owners), {{F.roe.1|pct}} in FY28E, vs a 13.1% cost of equity', 'No premium warranted (§7c: not added)'],
      ['10. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['11. Bull / bear', `Bull: no sector move (${n1(OWN.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Re-rating flag.** On ${ASOF_TXT} Syrma traded at ${n1(X.fwdNow)}x our FY28E EPS and ${n1(X.sepNow)}x Sep-28E, against a since-listing forward median of ${n1(OWN.med)}x and a last-12-months median of ${n1(OWN12.med)}x; the price rose ~20% in September alone. The rule's ${MULT.base}x assumes the market goes back to what it has paid on average since listing, adjusted for the ${pc1(sector)} move in the peers. The last-12-months window gives a similar ${ALT.last12}x (~₹${n0(tpAt(ALT.last12))}), so the result does not hinge on the window: it is the September price that sits far above both. The street's own multiples (45-52x) on our EPS give ₹${n0(tpAt(45))}-${n0(tpAt(52))}, around the price.` },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median ${n1(OWN.med)}x since Dec-2022; ${n1(X.fwdNow)}x at 30-Sep-2026`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every weekly close); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Last 12 months', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(ALT.last12), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr plus net cash', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: ${evMULT.base}x is the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Dec-2022, moved by the same ${pc1(sector)}. It counts the minorities' share of EBITDA as Syrma's (the engine has no deduction; minorities are ~8% of profit), so it slightly flatters the value. The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity and 6% terminal growth: the engine holds working capital at FY26's share of sales and we count PCB capex gross of subsidies, so free cash flow stays thin through FY29E. Both cross-checks sit below the P/E target, not above it.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, other windows, peer sub-sets, growth and returns views are shown, not added to the base multiple.' } },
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
    ], source: 'GAM Research. Net cash at Mar-2026, so the cost of equity is the discount rate. Minorities are inside the tax line of the forecast, so free cash flow is roughly Syrma\'s share.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed EMS, appliance and electrical peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs median since Dec-22', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'SYRMA' ? '**Syrma SGS**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', drL[p.symbol] != null ? pc(drL[p.symbol]) : 'n.a.', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Dixon's trailing P/E includes Aditya Infotech gains. Kaynes and Syrma listed in 2022: their five-year columns cover listing to date.` } },
  ],
};

module.exports = { street, valuation };
