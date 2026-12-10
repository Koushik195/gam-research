// Finolex Cables report, part 5: the street and the valuation (SOTP: core P/E on Sep-28E core EPS + the Finolex Industries
// stake at market less 20%; core multiple from the stock's own core forward P/E since Apr-2021 x the cables and electricals
// peers' five-year move; EV/EBITDA and DCF cross-checks; sensitivities; scenarios; peers).
const X = require('./FINCABLES.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, HA, FM, CO, CO40, CO0, COP, BREAK, sector, sectorB, SUB, k, dr5, P, PEERS, USED, EXCL, shortName, MED5,
  MULT, ALT, altTp, SOTP, EPS, divSep, stakePs, stakeMkt, stakeVal, filClose, FIL, DISC, shares, evMed, evMULT, rest, ttmEbitda, ebitdaSep28, rating, ST, latest, medTp, ASOF_TXT,
  coreByFy, plainByFy, own5, ownMed5, trailPe, coreSep, coreSepNow } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(MED5[s])}x)`;
const B = SOTP.base;
const ourAt = s => (s.broker === 'Geojit' ? n0(Math.round((24 * F.eps[1] + 113) / 10) * 10) : s.broker === 'Anand Rathi' ? n0(Math.round((20 * (F.eps[1] - divSep) + 150) / 10) * 10) : '–');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: thin coverage; two post-Q1 targets (₹1,410-1,494), both above ₹${n0(price)}`,
  blocks: [
    { p: `Finolex Cables is thinly covered. In our sources only two brokers published a target after the Q1FY27 results (12-Aug-2026) and before ${ASOF_TXT}: Geojit (Accumulate, ₹1,494, 21-Aug) and Jefferies (Buy, ₹1,410, raised from ₹1,200 on 12-Aug; method not disclosed in the summaries we could read). Their median is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}: the stock rose ~13% after the results and kept going in September. Both brokers that disclose a method use a sum of the parts: core (standalone) EPS on P/E plus the Finolex Industries stake after a holding discount. Geojit uses 24x FY28E EPS (₹1,380) plus ₹113 for the stake; Anand Rathi (14-Feb, ₹1,037, not updated since in our sources) used 20x FY28E core profit plus the stake at a 40% discount. Neither adds the treasury separately: its income sits in EPS. Before the results, S&P's consensus (31-Jul) was a ₹1,204 mean target from six analysts.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [r]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const sens = [
  ['Street method: 24x core + stake at a 40% discount (Geojit)', `24x Sep-28E EPS + the stake at ₹${n0(filClose)} less 40%`, n0(altTp.street24)],
  [`Re-rating window (own core median since ${sd(BREAK)})`, `Own core forward median ${n1(COP.med)}x × peers' move vs their medians over the same window (${pc1(sectorB)}) → ${ALT.post}x`, n0(altTp.post)],
  ['Plain forward P/E on total EPS, no separate stake (house forwardMedian)', `${n1(FM.median)}x × ${k.toFixed(3)} → ${ALT.plain}x Sep-28E EPS ₹${n2(B.eps)}`, n0(altTp.plainNoStake)],
  ['Stake at a 40% discount (history restated the same way)', `Core median ${n1(CO40.med)}x × move → ${ALT.d40}x; stake at 60% of market`, n0(altTp.d40)],
  ['Stake at market, no discount (history restated the same way)', `Core median ${n1(CO0.med)}x × move → ${ALT.d0}x; stake at 100% of market`, n0(altTp.d0)],
  ['Cable peers only (Polycab, KEI, Apar)', `${pc1(SUB.cables)} → ${ALT.cables}x`, n0(altTp.cables)],
  ['Cable peers + R R Kabel (median since Jan-2024)', `${pc1(SUB.cablesRr)} → ${ALT.cablesRr}x`, n0(altTp.cablesRr)],
  ['Appliances and electricals alone (Havells, Blue Star, Whirlpool)', `${pc1(SUB.appl)} → ${ALT.appl}x`, n0(altTp.appl)],
  ['Finolex Cables\' own re-rating instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.FINCABLES.pe)}x vs ${n1(ownMed5)}x five-year median (${pc1(own5)}) → ${ALT.ownMove}x`, n0(altTp.ownMove)],
  ['No sector move (the bull-case multiple)', `Own core forward median ${n1(CO.med)}x → ${MULT.bull}x`, n0(altTp.noMove)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x core EPS plus the pipes stake gives {{dcf.tp|inr}}; the market pays ${n1(coreSepNow)}x for the core`,
  blocks: [
    { h: 'How the street values Finolex Cables' },
    { p: 'We use the street\'s method so our target is comparable: a sum of the parts. The cable business is valued on P/E of its standalone earnings excluding the Finolex Industries dividend ("core" EPS) for the twelve months to September 2028 (Sep-28E: half FY28E, half FY29E); the 32.39% stake in Finolex Industries is added at its market value less a discount. The treasury stays inside core EPS, as the brokers do. The "At our EPS" column applies each broker\'s method to our EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.current ? '' : ' – stale'}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP (P/E)**', `**${MULT.base}x core + stake**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A steady cable franchise with a fibre windfall; the house multiple, drawn from five years in which the market paid 9-27x for the core, sees the price well ahead of value'] },
    ], source: 'Geojit 21-Aug-2026 and Anand Rathi 14-Feb-2026 (full notes); Jefferies 12-Aug-2026 (Informist summary). n.d. = not disclosed. Sources in the research file.' } },
    { h: `The sum of the parts` },
    { exhibit: { type: 'table', title: 'Sum of the parts (₹ per share)', head: ['Part', 'Basis', 'Base', 'Bull', 'Bear'], rows: [
      ['Core cable business', `Sep-28E core EPS ₹${n2(B.coreEps)} (standalone EPS ₹${n2(B.eps)} less the FIL dividend ₹${n2(divSep)}) × ${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, n0(B.core), n0(SOTP.bull.core), n0(SOTP.bear.core)],
      ['Finolex Industries stake', `${n2(FIL.sharesHeldCr)} cr shares × ₹${n2(filClose)} (30-Sep close) = ₹${n0(stakeMkt)} cr, less ${DISC}% = ₹${n0(stakeVal)} cr ÷ ${n2(shares)} cr shares`, n0(stakePs), n0(stakePs), n0(stakePs)],
      { hl: true, cells: ['**Value per share**', '', `**${n0(B.perShare)}**`, `**${n0(SOTP.bull.perShare)}**`, `**${n0(SOTP.bear.perShare)}**`] },
      ['Implied multiple of standalone Sep-28E EPS (carried into the model)', 'SOTP ÷ standalone EPS', `${n2(B.implied)}x`, `${n2(SOTP.bull.implied)}x`, `${n2(SOTP.bear.implied)}x`],
    ], source: 'GAM Research; FIL shares held: AR FY26 note 6; FINPIPE close: NSE. The engine cannot add a listed stake to a P/E, so the SOTP is carried as an implied multiple of standalone EPS (KIRLOSENG precedent); the Excel model reproduces it.' } },
    { h: `Our core multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own core forward P/E since Apr-2021', `At each fifth weekly close (${CO.n} points, the house grid): (price − the FIL stake at that week's FINPIPE close less 20%) ÷ (next full-year EPS − the FIL dividend per share). Median ${n1(CO.med)}x (25th-75th percentile ${n1(CO.p25)}-${n1(CO.p75)}x; range ${n1(CO.min)}-${n1(CO.max)}x). By forward year: ${Object.entries(coreByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}. Without restating, the plain forward P/E median is ${n1(FM.median)}x, but that counts the stake twice. No trough years; exceptional items small.`, `**Starting point: ${n1(CO.med)}x**`],
      ['2. Sector move (five years)', `Cables and electricals peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. The set matches the published KEI and R R Kabel reports. Excluded: ${Object.entries(EXCL).map(([s, r]) => `${shortName(s)} (${r.split(':')[0].split(' (')[0]})`).join('; ')}`, `× ${k.toFixed(3)}`],
      ['3. Growth vs the street', `Our FY28E EPS ₹${n2(F.eps[1])} vs Geojit ₹57.5; the street applies 20-24x to core EPS`, 'No adjustment (§7c); see sensitivities'],
      ['4. Peers', `Used peers' median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; Finolex Cables ${n1(P.FINCABLES.pe)}x trailing standalone, ${n1(trailPe)}x on the four quarters to Jun-2026`, 'Finolex trades at a discount to faster-growing peers, but well above its own history'],
      ['5. Returns', 'Standalone ROE 10-15% (treasury-heavy balance sheet); core ROCE 27% in FY26 vs a 12.2% cost of equity', 'Supports no premium (§7c)'],
      ['6. Result (nearest half-turn)', `${n1(CO.med)}x × ${k.toFixed(3)} = ${n1(CO.med * k)}x`, `**${MULT.base}x Sep-28E core EPS of ₹${n2(B.coreEps)}**`],
      ['7. Bull / bear', `Bull: no sector move (${n1(CO.med)}x). Bear: 25th-percentile core forward P/E with the move (${n1(CO.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and standalone EPS to ${ASOF_TXT}; FINPIPE weekly prices (Screener.in); FIL dividends from FCL annual reports; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E` } },
    { callout: `**Why the house multiple is so far below the street's 20-24x.** Through FY22-FY24 the market paid only ~9-11x for Finolex Cables' core business once the pipes stake is taken out (by forward year: FY23 ${n1(coreByFy.FY23)}x, FY24 ${n1(coreByFy.FY24)}x), during the worst of the family dispute and before cables re-rated. It then paid ${n1(coreByFy.FY25)}-${n1(coreByFy.FY26)}x in 2024-25, fell back to ~${n1(coreByFy.FY27)}x in 2025-26 and has climbed to ${n1(coreSepNow)}x on our Sep-28E core EPS after the Q1 fibre windfall. The rule takes the whole five years, so the base assumes part of the old discount returns. **Regime flag:** on the window since April 2023 alone (the cables re-rating) the same method gives ${ALT.post}x and ₹${n0(altTp.post)}, still ${pc((altTp.post / price - 1) * 100)}. Even the street's 24x core multiple with a 40% stake discount gives only ₹${n0(altTp.street24)} on our EPS, about today's price.` },
    { pair: [
      { type: 'line', title: `Core forward P/E: ${n1(CO.med)}x median since 2021; ${n1(X.core.at(-1)[1])}x at the last point`, unit: 'Price less the FIL stake ÷ next-year core EPS (x)', x: X.core.map(x => x[0]), series: [{ name: 'Core forward P/E', values: X.core.map(x => x[1]), fmt: 'x', thin: true }, { name: 'Plain forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: CO.med, text: `Core median: ${n1(CO.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; standalone EPS to FY26, GAM estimates FY27-28E; FIL stake at FINPIPE weekly closes less 20%' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['SOTP (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'SOTP (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**SOTP**', '**Target**', `Sep-28E EPS ₹${n2(B.eps)}`, `${n2(B.implied)}x implied (core ${MULT.base}x + stake)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net treasury`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus the net treasury) gives ₹${n0(mv('ev').value)}: ${evMULT.base}x is Finolex Cables' ${n1(evMed)}x five-year median trailing EV/EBITDA, moved by the same ${pc1(sector)} and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26) to Sep-28E EBITDA (× ${rest.toFixed(3)}). It carries the FIL stake at cost (₹152 cr), not market, so it understates by ~₹${n0((stakeVal - FIL.costCr) / shares)} a share on our 20% discount. The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity and 5.5% terminal growth, also before the stake's market value. All three methods sit well below the price.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, own moves, sub-windows, peer sub-sets, other stake discounts and street multiples are shown, not blended into the base.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Core multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x core EPS + stake.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Core multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research. The stake is held at the 30-Sep value less 20% in all three.' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net treasury at Mar-27 (FIL at cost)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. No debt, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed cable and electricals peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'FINCABLES' ? '**Finolex Cables (standalone)**' : shortName(p.symbol) + (EXCL[p.symbol] ? ' (excluded)' : USED.includes(p.symbol) ? '' : ' (sensitivity only)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. R R Kabel vs its median since Jan-2024; LG Electronics India since Jan-2026. Used in the sector move: ${USED.map(shortName).join(', ')}.` } },
  ],
};

module.exports = { street, valuation };
