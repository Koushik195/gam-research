// R R Kabel report, part 5: the street and the valuation (P/E on Sep-28E EPS; recently listed: multiple from the stock's own
// forward P/E since 1-Jan-2024 x the cables and electricals peers' move over the same window, excluding R R Kabel; EV/EBITDA
// and DCF cross-checks; sensitivities incl. the 12-month and since-listing windows; scenarios; peers).
const X = require('./RRKABEL.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, PEW, PE12, PEL, FMH, sector, SUB, k, drW, P, PEERS, USED, TND, EXCL, shortName, MEDW, dr5,
  MULT, ALT, epsSep, evMed, evMULT, rest, ttmEbitda, ebitdaSep28, rating, ST, latest, medTp, ASOF_TXT, medByFy, own, ownMed, trailPe, tpAt } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(drW[s])} (${n1(P[s].pe)}x vs ${n1(MEDW[s])}x)`;
const ourAt = s => { const m = String(s.multiple || '').match(/(\d+(?:\.\d+)?)x/); if (!m || !s.on) return '–'; return n0(Math.round(+m[1] * F.eps[1] / 5) * 5); };
const lo = Math.min(...latest.map(s => s.tp)), hi = Math.max(...latest.map(s => s.tp));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street after Q1: three Buys, an Outperform, a Hold and a Reduce; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Six houses published a view on R R Kabel between the Q1FY27 results (27-Jul-2026) and ${ASOF_TXT} in our sources (targets ₹${n0(lo)}-${n0(hi)}). The two that disclose a multiple use P/E on FY28E: Motilal Oswal 35x (Buy, ₹2,960) and PL Capital 35x Mar-28 EPS (Hold, ₹2,596, up from 30x). Choice values the stock on a DCF (₹2,930), which it says implies 40x FY28E EPS. CLSA initiated at Outperform (₹2,850) and Citi raised its target to ₹3,000 (Buy) on the results; neither summary gave a method. On 2-Sep JM Financial cut the stock to Reduce (₹2,750) on slowing industry volume, peaking margins and new entrants. Before Q1, Kotak had a Sell with a ₹1,850 fair value (22-Jun-2026). The median current target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n0(price)}: most notes were written at ~₹2,520, and the stock rose to ₹2,919 in August before falling back on the Ultravolt start and JM's downgrade.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [r]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const sens = [
  ['12-month window (own median since 1-Oct-2025)', `Own forward median ${n1(PE12.med)}x × peers' move vs their 12-month medians (${pc1(SUB.r12)}) → ${ALT.r12}x`, tpAt(ALT.r12)],
  ['Since listing (IPO months included)', `Own forward median ${n1(PEL.med)}x × ${k.toFixed(3)} → ${ALT.listing}x`, tpAt(ALT.listing)],
  ['House function (every fifth weekly close since Jan-2024)', `forwardMedian ${n1(FMH.median)}x × ${k.toFixed(3)} → ${ALT.house}x`, tpAt(ALT.house)],
  ['Peers\' five-year move instead of the same-window move', `${pc1(SUB.five)} → ${ALT.five}x`, tpAt(ALT.five)],
  ['Street multiples on our EPS', '35x (Motilal Oswal, PL) / 40x (implied by Choice\'s DCF) on our Sep-28E EPS', `${tpAt(35)} / ${tpAt(40)}`],
  ['Cable peers only (Polycab, KEI, Finolex Cables, Apar)', `${pc1(SUB.cables)} → ${ALT.cables}x (Apar's and Finolex's re-rating outweigh Polycab's and KEI's de-rating)`, tpAt(ALT.cables)],
  ['Appliances and electricals alone (Havells, Blue Star, Whirlpool)', `${pc1(SUB.appl)} → ${ALT.appl}x`, tpAt(ALT.appl)],
  ['Capital-goods / T&D set (BHEL report)', `${pc1(SUB.tnd)} → ${ALT.tnd}x`, tpAt(ALT.tnd)],
  ['Both sets together', `${pc1(SUB.both)} → ${ALT.both}x`, tpAt(ALT.both)],
  ['R R Kabel\'s own de-rating instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.RRKABEL.pe)}x vs ${n1(ownMed)}x median since Jan-2024 (${pc1(own)}) → ${ALT.ownMove}x`, tpAt(ALT.ownMove)],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(PEW.med)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values R R Kabel' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our FY28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.current ? '' : ' – before Q1FY27'}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Earnings are moving the right way, but the stock now trades above its own post-listing history while a deep-pocketed entrant arrives in its best product'] },
    ], source: 'Motilal Oswal, PL Capital, Choice (reports read); CLSA (Communications Today), Citi (Trade Brains), JM Financial and Kotak (Business Today) summaries; n.d. = not disclosed. Sources and dates in the research file.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; recently listed)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since 1-Jan-2024', `Listed 20-Sep-2023: no five-year history, so we use the window since 1-Jan-2024 (IPO months skipped) on every weekly close (${PEW.n} points): price ÷ next full-year EPS, reported to FY26 and ours for FY27-28E. Median ${n1(PEW.med)}x (25th-75th percentile ${n1(PEW.p25)}-${n1(PEW.p75)}x; range ${n1(PEW.min)}-${n1(PEW.max)}x). No trough years. One-offs (labour-code items, ~₹1-2 a share) too small to strip. Medians by forward year: ${Object.entries(medByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(PEW.med)}x**`],
      ['2. Sector move (same window)', `Cables and electricals peers' trailing P/E on ${ASOF_TXT} vs their own medians since 1-Jan-2024: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. The set matches the published KEI and Apar reports, with R R Kabel dropped. Excluded: ${Object.entries(EXCL).map(([s, r]) => `${shortName(s)} (${r.split(':')[0].split(' (')[0]})`).join('; ')}`, `× ${k.toFixed(3)}`],
      ['3. Growth vs the street', `Street FY28E EPS ₹72.9-84.8 vs our ₹${n0(F.eps[1])}; the street applies 35-40x`, 'No adjustment (§7c); see sensitivities'],
      ['4. Peers', `Used peers' median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; R R Kabel ${n1(P.RRKABEL.pe)}x trailing (${n1(trailPe)}x on the four quarters to Jun-2026)`, 'R R Kabel trades above Polycab and KEI on trailing earnings'],
      ['5. Returns', 'ROE 16-21% in FY24-FY26, ~25% in our forecasts vs a 12.5% cost of equity', 'Supports the business, not a premium to its own history (§7c)'],
      ['6. Result (nearest half-turn)', `${n1(PEW.med)}x × ${k.toFixed(3)} = ${n1(PEW.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['7. Bull / bear', `Bull: no sector move (${n1(PEW.med)}x). Bear: 25th-percentile forward P/E of the window with the move (${n1(PEW.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { callout: `**Re-rating flag.** The window holds three very different regimes: ~53x forward EPS in early 2024 (just after listing), ~20x through FY26 (the UltraTech/Adani scare, then earnings that beat everyone's forecasts) and ${n1(medByFy.FY28)}x since April 2026. Because forward P/E here uses realised EPS, the 2025 period looks cheap partly with hindsight. The rule uses the whole window, so the base (${MULT.base}x) sits below the current ${n1(X.house.at(-1)[1])}x. On the 12-month window the rule gives an even lower ${ALT.r12}x; including the IPO months, ${ALT.listing}x (₹${tpAt(ALT.listing)}). At the street's 35-40x our EPS gives ₹${tpAt(35)}-${tpAt(40)}. Every own-history window we tested lands below the share price; only the cable-peers-only move or the street's multiples get above it.` },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(PEW.med)}x median since Jan-2024`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: PEW.med, text: `Median: ${n1(PEW.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS to FY26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: ${evMULT.base}x is R R Kabel's ${n1(evMed)}x trailing EV/EBITDA median since Jan-2024, moved by the same ${pc1(sector)} and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26) to Sep-28E EBITDA (× ${rest.toFixed(3)}). The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity and 6% terminal growth, ~${Math.round(mv('dcf').value / price * 100)}% of the share price: with a ~10% EBITDA margin and working capital that grows with revenue, free cash flow is thin. Both cross-checks sit below the price.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, other windows, own moves, peer sub-sets and street multiples are shown, not blended into the base multiple.' } },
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
    ], source: 'GAM Research. Little net debt, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed cable, electricals and capital-goods peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs median since Jan-24', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'RRKABEL' ? '**R R Kabel**' : shortName(p.symbol) + (EXCL[p.symbol] ? ' (excluded)' : USED.includes(p.symbol) ? '' : TND.includes(p.symbol) ? ' (T&D sensitivity)' : ' (sensitivity only)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', drW[p.symbol] != null ? pc(drW[p.symbol]) : 'n.a.', p.symbol !== 'RRKABEL' && dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. LG Electronics India vs its median since Jan-2026. Used in the sector move: ${USED.map(shortName).join(', ')}.` } },
  ],
};

module.exports = { street, valuation };
