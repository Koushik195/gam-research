// Polycab India report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple from the stock's own forward P/E
// since Apr-2021 x the cables and electricals peers' five-year move, excluding Polycab; EV/EBITDA and DCF cross-checks;
// sensitivities incl. the post-re-rating window; scenarios; peers).
const X = require('./POLYCAB.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, HA, FM, POST, sector, sectorB, SUB, k, dr5, P, PEERS, USED, EXCL, shortName, MED5, BREAK,
  MULT, ALT, epsSep, evMed, evMULT, rest, ttmEbitda, ebitdaSep28, rating, ST, latest, medTp, ASOF_TXT, medByFy, own5, ownMed5, trailPe, tpAt } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(MED5[s])}x)`;
const ourAt = s => { const m = String(s.multiple).match(/(\d+(?:\.\d+)?)x/); if (!m) return '–'; const e = /Jun-28/.test(s.on) ? F.eps[1] * 0.75 + F.eps[2] * 0.25 : F.eps[1]; return n0(Math.round(+m[1] * e / 5) * 5); };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street after Q1: six Buys and one Hold; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Seven houses published after the Q1FY27 results (16-Jul-2026) in our sources. Five disclose the method and all use P/E: Motilal Oswal 45x FY28E (₹11,900), BOB Capital 44x Jun-28E (Hold, ₹10,200), JM Financial 42x Jun-28E (₹10,700), PL Capital 40x FY28E (₹10,764) and Nuvama 40x Jun-28E (₹10,510); Jefferies (₹11,100) and HSBC (₹10,160) did not disclose a multiple in the reports we saw. The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n0(price)}: the stock was ₹9,215 when most notes were written and fell 13% by 30-Sep, most of it in the week UltraTech's Ultravolt started production. Jefferies notes the stock then traded at 42x FY27E against a 37x five-year average.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [r]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const sens = [
  [`Post-re-rating window (own median since ${sd(BREAK)})`, `Own forward median ${n1(POST.med)}x × peers' move vs their medians over the same window (${pc1(sectorB)}) → ${ALT.post}x`, tpAt(ALT.post)],
  ['Street multiples on our EPS', '40x (PL, Nuvama) / 42x (JM) / 45x (Motilal Oswal) on our Sep-28E EPS', `${tpAt(40)} / ${tpAt(42)} / ${tpAt(45)}`],
  ['Cable peers only (KEI, Finolex Cables)', `${pc1(SUB.cables)} → ${ALT.cables}x`, tpAt(ALT.cables)],
  ['Cable peers + R R Kabel (median since Jan-2024)', `${pc1(SUB.cablesRr)} → ${ALT.cablesRr}x`, tpAt(ALT.cablesRr)],
  ['KEI, Finolex Cables, Havells (narrowest widening)', `${pc1(SUB.kfh)} → ${ALT.kfh}x`, tpAt(ALT.kfh)],
  ['Appliances and electricals set alone (Havells, Blue Star, Whirlpool)', `${pc1(SUB.appl)} → ${ALT.appl}x`, tpAt(ALT.appl)],
  ['HFCL\'s widened set (Vindhya Telelinks, KEI, Finolex Cables)', `${pc1(SUB.hfcl)} → ${ALT.hfcl}x`, tpAt(ALT.hfcl)],
  ['Polycab\'s own de-rating instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.POLYCAB.pe)}x vs ${n1(ownMed5)}x five-year median (${pc1(own5)}) → ${ALT.ownMove}x`, tpAt(ALT.ownMove)],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(FM.median)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Polycab' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for the year it uses.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.current ? '' : ' – before Q1FY27'}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.multiple ? ourAt(s) : '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'The cable leader, with growth flattered by metal prices and new rivals arriving; the house multiple, drawn from five years that include the pre-2023 rating, is well below today\'s'] },
    ], source: 'PL Capital, JM Financial and BOB Capital (reports read); Motilal Oswal (InvestmentGuru summary); Nuvama, Jefferies, HSBC, Anand Rathi and Citi (Business Today summaries); n.d. = not disclosed. Sources and dates in the research file.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since Apr-2021', `Price ÷ next full-year EPS (reported to FY26, ours for FY27-28E), every fifth weekly close (${HA.n} points): median ${n1(FM.median)}x (25th-75th percentile ${n1(HA.p25)}-${n1(HA.p75)}x; range ${n1(HA.min)}-${n1(HA.max)}x). No trough years: EPS rose every year. No one-offs to strip. Medians by forward year: ${Object.entries(medByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. Sector move (five years)', `Cables and electricals peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. Only two cable makers have five years of history, so the set is widened with the published appliances and electricals set (thin-peer rule); KEI, Finolex and Havells alone give the same ${pc1(SUB.kfh)}. Excluded: ${Object.entries(EXCL).map(([s, r]) => `${shortName(s)} (${r.split(':')[0].split(' (')[0]})`).join('; ')}`, `× ${k.toFixed(3)}`],
      ['3. Growth vs the street', `Street FY28E EPS ₹227-268 vs our ₹${n0(F.eps[1])}; the street applies 40-45x`, 'No adjustment (§7c); see sensitivities'],
      ['4. Peers', `Used peers' median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; Polycab ${n1(P.POLYCAB.pe)}x trailing (${n1(trailPe)}x on the last four quarters to Jun-2026)`, 'Polycab trades in line with the cable peers'],
      ['5. Returns', 'ROE 20-24% in FY23-FY26 and ~23-25% in our forecasts vs a 12.2% cost of equity', 'Supports a premium, not an uplift (§7c)'],
      ['6. Result (nearest half-turn)', `${n1(FM.median)}x × ${k.toFixed(3)} = ${n1(FM.median * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['7. Bull / bear', `Bull: no sector move (${n1(FM.median)}x). Bear: 25th-percentile forward P/E with the move (${n1(HA.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { callout: `**Regime-break flag (house rule for re-ratings).** Polycab re-rated inside the window: its forward P/E was ~22-28x in FY22-FY23 (median ${n1(medByFy.FY23)}x and ${n1(medByFy.FY24)}x by forward year) and ~34-38x from April 2023 as FMEG turned, Project Spring was launched and share gains showed. The rule uses the whole window, so the base (${MULT.base}x) assumes part of the old rating returns. On the window since April 2023 the same method gives ${ALT.post}x (₹${tpAt(ALT.post)}), because the peers have de-rated more over that window (${pc1(sectorB)}). At the street's 40-45x our EPS gives ₹${tpAt(40)}-${tpAt(45)}. Only the street multiples are above today's price.` },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(FM.median)}x median since 2021; ~35x since 2023`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS to FY26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: ${evMULT.base}x is Polycab's ${n1(evMed)}x five-year median trailing EV/EBITDA, moved by the same ${pc1(sector)} and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26) to Sep-28E EBITDA (× ${rest.toFixed(3)}). The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity and 6% terminal growth, ~${Math.round(mv('dcf').value / price * 100)}% of the share price: today's price needs growth well above 15% for longer than our 15-year horizon. Both cross-checks are below the price.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, own moves, sub-windows, peer sub-sets and street multiples are shown, not blended into the base multiple.' } },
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
    ], source: 'GAM Research. Almost no debt, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed cable and electricals peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'POLYCAB' ? '**Polycab India**' : shortName(p.symbol) + (EXCL[p.symbol] ? ' (excluded)' : USED.includes(p.symbol) ? '' : ' (sensitivity only)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. R R Kabel vs its median since Jan-2024; LG Electronics India since Jan-2026. Used in the sector move: ${USED.map(shortName).join(', ')}.` } },
  ],
};

module.exports = { street, valuation };
