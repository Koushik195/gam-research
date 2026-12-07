// Crompton Greaves Consumer Electricals report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple from the
// stock's own forward P/E since Apr-2021 on EPS before exceptional items x the appliance and electrical peers' five-year move,
// excluding Crompton and Voltas; EV/EBITDA and DCF cross-checks; sensitivities incl. the post-de-rating window; scenarios; peers).
const X = require('./CROMPTON.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, HA, HR, FM, POST, sector, sector12, sectorAll, sectorLg, k, dr5, P, PEERS, USED, EXCL, shortName, MED5,
  MULT, ALT, epsSep, evMed, evMULT, rest, ttmEbitda, ebitdaSep28, rating, ST, latest, medTp, ASOF_TXT, medByFy, own5, ownMed5, EPS_ADJ26, EPS_REP26, trailPeAdj, troughAdj } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(MED5[s])}x)`;
const ourAt = s => { const m = String(s.multiple).match(/(\d+(?:\.\d+)?)x/); return m ? tpAt(+m[1]) : '–'; };
const fyMed = Object.entries(medByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street after Q1: Buys everywhere, median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Six houses published targets after the Q1FY27 results (6-Aug-2026) in our sources: Elara (Buy, ₹410, 32x Jun-28E EPS), Motilal Oswal (Buy, ₹340, 30x FY28E), PL Capital (Buy, ₹330, 28x Mar-28E), JM Financial (Buy, ₹325), ICICI Securities (Buy, ₹315) and JPMorgan (₹290, described as "more cautious"). The median is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n0(price)}. The stock fell from ~₹270 on the results day to ~₹245-252 after the Investor Day and ₹${n0(price)} by 30-Sep: the market did not buy the FY29-FY31 goals. Targets have drifted down for a year: PL ₹430 (Aug-2025) → ₹375 (Nov) → ₹320 (May-2026) → ₹330; ICICI Direct ₹375 (Nov-2025) → ₹350 (May-2026).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const sens = [
  ['Post-de-rating window (12 months from 1-Oct-2025)', `Own forward median ${n1(POST.med)}x × peers' move vs their 12-month medians (${pc1(sector12)}) → ${ALT.post12}x`, tpAt(ALT.post12)],
  ['Street multiples on our EPS', '28x (PL) / 30x (Motilal Oswal) / 32x (Elara) on our Sep-28E EPS', `${tpAt(28)} / ${tpAt(30)} / ${tpAt(32)}`],
  ['Reported EPS (house forwardMedian; FY26 loss points drop out)', `Median ${n1(HR.med)}x (house function ${n1(FM.median)}x) × ${k.toFixed(3)} → ${ALT.reported}x`, tpAt(ALT.reported)],
  ['Sector move on all five other names (Voltas included)', `${pc1(sectorAll)} → ${ALT.allFive}x`, tpAt(ALT.allFive)],
  ['LG Electronics India added to the peers', `${pc1(sectorLg)} → ${ALT.withLg}x`, tpAt(ALT.withLg)],
  ['Crompton\'s own de-rating instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.CROMPTON.pe)}x vs ${n1(ownMed5)}x five-year median (${pc1(own5)}) → ${ALT.ownMove}x`, tpAt(ALT.ownMove)],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(HA.med)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Crompton' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.current ? '' : ' – before Q1FY27'}`, s.rating || 'n.d.', n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.multiple ? ourAt(s) : '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A leading fans-and-pumps franchise at the lowest multiple in its history; earnings recover from a clean-up year; the house multiple assumes the market pays nearer Crompton\'s own history again'] },
    ], source: 'PL Capital (report read); Motilal Oswal (InvestmentGuru summary); Elara and JM Financial (Business Today, 25-Aug-2026); ICICI Securities and JPMorgan (Whalesbook, 21-Aug-2026); Geojit, ICICI Direct, BOB Capital (Trendlyne listing); n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since Apr-2021, reported EPS', `Price ÷ next full-year EPS, every fifth weekly close (house forwardMedian): median ${n1(FM.median)}x. FY26 reported EPS (−₹${n2(-EPS_REP26)}) is a loss, so the Apr-2024 to Mar-2025 points (forward year FY26) are a trough under the rule and drop out`, 'Reported basis: sensitivity only'],
      ['2. One-offs (§4; batch practice: EPS before exceptional items in the base)', `FY26 EPS before the ₹756 cr of exceptional items is ₹${n2(EPS_ADJ26)}; FY22 ₹9.34 before the Butterfly acquisition cost. On these, no year is a trough (${troughAdj.length ? troughAdj.join(', ') : 'FY26 ₹7.70 is above half of FY25\'s ₹8.64'}), and the median since Apr-2021 is ${n1(HA.med)}x (25th-75th percentile ${n1(HA.p25)}-${n1(HA.p75)}x; range ${n1(HA.min)}-${n1(HA.max)}x). By forward year: ${fyMed}`, `**Starting point: ${n1(HA.med)}x**`],
      ['3. Sector move (five years)', `Appliance and electrical peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. Excluded: Crompton itself (${pc1(dr5.CROMPTON)}) and, as distorted, ${EXCL.map(s => `${shortName(s)} (${rup(D.peers.excluded[s].split(':')[0])})`).join(', ')}`, `× ${k.toFixed(3)}`],
      ['4. Growth vs the street', `Street FY28E EPS ~₹11.3-11.7 vs our ₹${n2(F.eps[1])}; the street applies 28-32x`, 'No adjustment (§7c); see sensitivities'],
      ['5. Peers', `Used peers' trailing P/E ${USED.map(s => n1(P[s].pe) + 'x').join(', ')}; Crompton ${n1(trailPeAdj)}x trailing on EPS before exceptional items`, 'Crompton trades at a discount to every peer, unlike its history'],
      ['6. Returns', 'ROE 15-18% in FY23-FY25 (dragged by Butterfly goodwill) and ~19-21% in our forecasts after the impairment vs an 11.9% cost of equity; ROCE 16-19% (Screener)', 'Supports a premium, not a growth uplift'],
      ['7. Result (nearest half-turn)', `${n1(HA.med)}x × ${k.toFixed(3)} = ${n1(HA.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(HA.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(HA.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; AR FY22 and FY26 for EPS before exceptional items; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { callout: `**Regime-break flag (GAM decision of 1-Dec on re-ratings and de-ratings).** Crompton has de-rated hard: its forward P/E was mostly 35-60x between April 2021 and March 2025 (while earnings were going nowhere) and has been 19-31x since April 2025. The house rule measures the sector, not the stock, so the base multiple (${MULT.base}x) assumes the market will again pay close to Crompton's own history, more than the street's 28-32x. On the 12 months since October 2025 the same method gives ${ALT.post12}x (₹${tpAt(ALT.post12)}); at the street's 28-32x our EPS gives ₹${tpAt(28)}-${tpAt(32)}. All of these are above today's price; we publish the rule's number and flag that the upside is mostly re-rating.` },
    { pair: [
      { type: 'line', title: `Forward P/E (EPS before exceptional items): ${n1(HA.med)}x median since 2021, ${n1(X.fwdAdj.at(-1)[1])}x now`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HA.med, text: `Median: ${n1(HA.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before exceptional items (FY26 ₹7.70), GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: ${evMULT.base}x is Crompton's ${n1(evMed)}x five-year median trailing EV/EBITDA, moved by the same ${pc1(sector)} and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26) to Sep-28E EBITDA (× ${rest.toFixed(3)}). The DCF gives ₹${n0(mv('dcf').value)} at an ${n1(V.ke)}% cost of equity and 6% terminal growth. Both sit well above the share price and below the P/E target: the cash flows support a BUY, but not the full re-rating the house multiple assumes. Minorities: the tax line includes the Butterfly minority share (~1.7% of pre-tax profit), so EPS and FCFF are Crompton's share; the 25% of Butterfly's ~₹170 cr of cash that belongs to minorities (~₹0.7 a share) is not deducted.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, own moves, sub-windows, peer sub-sets and street multiples are shown, not blended into the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash at Mar-27 (cash + investments less lease liabilities)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. No debt, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed appliance and electrical peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'CROMPTON' ? '**Crompton Greaves Consumer**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : p.symbol === 'LGEINDIA' ? ' (sensitivity; vs median since Jan-26)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close (Crompton's on Screener's basis). Excluded from the sector move: Crompton (self) and Voltas (trough earnings).` } },
  ],
};

module.exports = { street, valuation };
