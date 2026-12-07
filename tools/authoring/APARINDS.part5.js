// Apar Industries report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple from the stock's own forward P/E
// since Apr-2021 x the cables peers' five-year move, excluding Apar; EV/EBITDA and DCF cross-checks; sensitivities incl. the
// post-re-rating windows and the T&D set; scenarios; peers).
const X = require('./APARINDS.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, HA, FM, POST, POST2, sector, sectorB, sectorB2, SUB, k, dr5, P, PEERS, USED, TND, EXCL, shortName, MED5, BREAK, BREAK2,
  MULT, ALT, epsSep, evMed, evMULT, rest, ttmEbitda, ebitdaSep28, rating, ST, medTp, medAll, ASOF_TXT, medByFy, own5, ownMed5, trailPe, tpAt, qipPerShare } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(MED5[s])}x)`;
const plBlend = 14720 / ((6713 + 7196 + 2182) / 10 / 4.0174); // PL target ÷ its Mar-28E segment PAT per share = blended P/E
const ourAt = s => { if (s.broker === 'PL Capital') return n0(Math.round(plBlend * F.eps[1] / 5) * 5); const m = String(s.multiple || '').match(/(\d+(?:\.\d+)?)x/); return m ? n0(Math.round(+m[1] * F.eps[1] / 5) * 5) : '–'; };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: every target we found is below the price; post-Q1 median ₹${n0(medTp)}`,
  blocks: [
    { p: `Two houses published after the Q1FY27 results (24-Jul-2026) in our sources: PL Capital (Accumulate, ₹14,720: a sum of the parts at 40x Mar-28E profit for conductors and cables and 16x for oils, a blended ~${n1(plBlend)}x) and Nomura (Buy, ₹15,400, raised from ₹14,240; method not given in the summary we saw). Older standing calls are ICICI Securities (Buy, ₹12,750 at 35x FY28E, Feb-2026), Ventura (Buy, ₹12,508, Nov-2025) and Antique (Buy, ₹10,740 at 27x FY28E, Dec-2025). The post-Q1 median is ₹${n0(medTp)} and the median of all five ₹${n0(medAll)}; the ${ASOF_TXT} close of ₹${n0(price)} is ${pc((price / medTp - 1) * 100)} above the post-Q1 median. The stock was ₹13,889 when PL wrote; it then rose 25% to 30-Sep, through a QIP priced at ₹14,805. On PL's numbers it then traded at ~${n1(price / (403.7 * 4.0174 / X.shares))}x FY28E EPS on the post-QIP share count.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [r]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const sens = [
  [`Post-re-rating window (own median since ${sd(BREAK)})`, `Own forward median ${n1(POST.med)}x × cable peers' move vs their medians over the same window (${pc1(sectorB)}) → ${ALT.post}x`, tpAt(ALT.post)],
  [`Later window (own median since ${sd(BREAK2)})`, `${n1(POST2.med)}x × same-window move (${pc1(sectorB2)}) → ${ALT.post2}x`, tpAt(ALT.post2)],
  ['Street multiples on our Sep-28E EPS', `27x (Antique) / 35x (ICICI Securities) / ${n1(plBlend)}x (PL blended) / 40x (PL on conductors and cables)`, `${tpAt(27)} / ${tpAt(35)} / ${tpAt(plBlend)} / ${tpAt(40)}`],
  ['Cable makers only (Polycab, KEI, Finolex)', `${pc1(SUB.cables)} → ${ALT.cables}x`, tpAt(ALT.cables)],
  ['Cable makers + R R Kabel (median since Jan-2024)', `${pc1(SUB.cablesRr)} → ${ALT.cablesRr}x`, tpAt(ALT.cablesRr)],
  ['Capital-goods / T&D set (BHEL report: CG Power, Thermax, L&T, Cummins, Kalpataru, Triveni Turbine)', `${pc1(SUB.tnd)} → ${ALT.tnd}x`, tpAt(ALT.tnd)],
  ['Both sets together (12 names)', `${pc1(SUB.both)} → ${ALT.both}x`, tpAt(ALT.both)],
  ['Apar\'s own de-rating instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.APARINDS.pe)}x vs ${n1(ownMed5)}x five-year median (${pc1(own5)}) → ${ALT.ownMove}x`, tpAt(ALT.ownMove)],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(FM.median)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Apar' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). PL\'s sum of the parts is also P/E-based (on Mar-28E segment profit). The "At our EPS" column applies each broker\'s multiple (PL: its blended multiple) to our FY28E EPS on 4.19 cr shares.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.current ? '' : ' – before Q1FY27'}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A strong franchise whose FY27 earnings carry a one-off oil gain, valued on a house multiple drawn from a history that includes its pre-2023 rating'] },
    ], source: 'PL Capital (report read in full); Nomura (Moneycontrol summary); ICICI Securities (Trendlyne, ICICI Direct); Antique (Business Today); Ventura (Trendlyne); n.d. = not disclosed. Dates and links in the research file.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since Apr-2021', `Price ÷ next full-year EPS (reported to FY26, ours for FY27-28E), every fifth weekly close (${HA.n} points): median ${n1(FM.median)}x (25th-75th percentile ${n1(HA.p25)}-${n1(HA.p75)}x; range ${n1(HA.min)}-${n1(HA.max)}x). No trough years (EPS never fell below half its prior three-year high). One-offs: FY26's ₹26 cr after-tax labour-code charge (~₹6 a share) does not move the median. Medians by forward year: ${Object.entries(medByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. Sector move (five years)', `Cable peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. This is the published cables set (Polycab report) with Polycab itself added. Excluded: ${Object.entries(EXCL).map(([s, r]) => `${shortName(s)} (${r.split(':')[0].split(' (')[0]})`).join('; ')}. The T&D set gives ${pc1(SUB.tnd)} (sensitivity)`, `× ${k.toFixed(3)}`],
      ['3. Growth vs the street', `Our FY28E EPS ₹${n0(F.eps[1])} is below PL's (₹${n0(403.7 * 4.0174 / X.shares)} on the same shares); the street applies 27-40x`, 'No adjustment (§7c); see sensitivities'],
      ['4. Peers', `Used peers' median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; Apar ${n1(P.APARINDS.pe)}x trailing on Screener (${n1(trailPe)}x on the last four quarters to Jun-2026, pre-QIP EPS)`, 'Apar trades at a premium to the cable leaders'],
      ['5. Returns', 'ROE ~20% (FY25-FY26) and 20-24% in our forecasts; CARE ROCE incl. acceptances 18.2%; cost of equity 12.5%', 'Supports a market multiple, not an uplift (§7c)'],
      ['6. Result (nearest half-turn)', `${n1(FM.median)}x × ${k.toFixed(3)} = ${n1(FM.median * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['7. Bull / bear', `Bull: no sector move (${n1(FM.median)}x). Bear: 25th percentile of the post-2023 window with the move (${n1(POST.p25)}x × ${k.toFixed(3)}); the full-window 25th percentile (${n1(HA.p25)}x) sits in FY22-FY23 dates and is not a meaningful floor`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { callout: `**Regime-break flag (house rule for re-ratings, 1-Dec decision).** Apar re-rated inside the window. For dates in FY22-FY23 its forward P/E was 3-11x (medians ${n1(medByFy.FY23)}x and ${n1(medByFy.FY24)}x by forward year): the market did not foresee EPS jumping 2.5x in FY23, so those years read as "cheap" with hindsight. From FY24 the stock traded at 24-40x (medians ${n1(medByFy.FY25)}x, ${n1(medByFy.FY26)}x, ${n1(medByFy.FY27)}x). The rule uses the whole window, so the base (${MULT.base}x) leans on those early years. On the window since April 2023 the same method gives ${ALT.post}x (₹${tpAt(ALT.post)}), barely higher, because the cable peers de-rated more against that window (${pc1(sectorB)}); since April 2024 it gives ${ALT.post2}x (₹${tpAt(ALT.post2)}). The 24-Nov turnaround rule is not applied: Apar's pre-break EPS (₹42-67) was neither a loss nor near zero (the open POWERINDIA question). All readings, and the street's 27-40x, are below today's price.` },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(FM.median)}x median since 2021; 24-40x since 2023`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS to FY26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case; cross-checks incl. QIP cash)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street post-Q1 median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value + qipPerShare), Math.round(mv('dcf').value + qipPerShare), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'Incl. QIP cash (₹)', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', 'n.a. (P/E)', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus engine net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', n0(mv('ev').value + qipPerShare), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', n0(mv('dcf').value + qipPerShare), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: `GAM Research. The engine's base balance sheet is Mar-2026, before the Aug-2026 QIP; the "Incl. QIP cash" column adds the ₹2,472 cr net proceeds (₹${n0(qipPerShare)} a share).` } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA) gives ₹${n0(mv('ev').value + qipPerShare)} with the QIP cash: ${evMULT.base}x is Apar's ${n1(evMed)}x five-year median trailing EV/EBITDA, moved by the same ${pc1(sector)} and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26, which includes the oil gain) to Sep-28E EBITDA (× ${rest.toFixed(3)}). The DCF gives ₹${n0(mv('dcf').value + qipPerShare)} with the QIP cash at a ${n1(V.ke)}% cost of equity and 6% terminal growth, ~${Math.round((mv('dcf').value + qipPerShare) / price * 100)}% of the price: working capital absorbs much of the cash a ${'~'}9% EBITDA-margin converter makes. Both cross-checks agree with the P/E target that the price discounts far more than our forecasts.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, own moves, sub-windows, other peer sets and street multiples are shown, not blended into the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (post-2023 25th percentile with the move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash at Mar-27 (engine; before the QIP cash)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Plus QIP net proceeds per share', n0(qipPerShare)], ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Interest on acceptances is in the P&L; free cash flow is discounted at the cost of equity (engine limit).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹, before QIP cash): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed cable and T&D peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'APARINDS' ? '**Apar Industries**' : shortName(p.symbol) + (EXCL[p.symbol] ? ' (excluded)' : USED.includes(p.symbol) ? '' : TND.includes(p.symbol) ? ' (T&D sensitivity)' : ' (sensitivity only)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. R R Kabel vs its median since Jan-2024. Used in the sector move: ${USED.map(shortName).join(', ')}.` } },
  ],
};

module.exports = { street, valuation };
