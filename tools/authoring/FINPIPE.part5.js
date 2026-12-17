// Finolex Industries report, part 5: the street and the valuation. SOTP: core P/E (own core forward median since Apr-2021, land
// gains and the FY23 trough out, × the building-materials peers' five-year move) on Sep-28E core EPS, plus the Finolex Cables stake at
// the 30-Sep-2026 market value less 20%; EV/EBITDA and DCF cross-checks; sensitivities (plain P/E, peer sub-sets, PL's discount); peers.
const X = require('./FINPIPE.ctx');
const { D, F, n0, n1, n2, pc, pc1, price, shares, ASOF_TXT, CO, CO50, ADJ, FM, COP, sector, sectorEv, sectorB, SUB, k, dr5, P, PEERS, USED, EXCL, shortName, MED5,
  MULT, SOTP, ALT, altTp, stakeMkt, stakePs, evMed, evP25, evMULT, evTroughs, mv, rating, ST, postQ1, medTp, medTpQ1, own5, ownMed5, hi52, lo52, coreByFy, troughCore, medOf } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(MED5[s])}x)`;
const r5 = x => Math.round(x / 5) * 5;
const atOur = { 'PL Capital (Prabhudas Lilladher)': r5(18 * F.eps[1] + stakeMkt * 0.5 / shares), BOBCAPS: r5(20 * (0.75 * F.eps[1] + 0.25 * F.eps[2])), 'Anand Rathi': r5(20 * F.eps[1]) };
const ebitdaSep = (F.ebitda[1] + F.ebitda[2]) / 2, B = SOTP.base;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: Buy, Accumulate and Hold; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `We found three houses with a standing view on ${ASOF_TXT} whose notes we could read. After the Q1FY27 results both PL (Accumulate, ₹207 → ₹197) and BOBCAPS (Hold, ₹190 → ₹180) cut targets and estimates for weaker volume (median ₹${n0(medTpQ1)}); Anand Rathi's Buy at ₹240 (27-May) predates Q1. The median of the three is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n2(price)}, which was the low of the year (weekly closes ₹${n0(lo52)}-${n0(hi52)}). Kotak Securities' Q1FY27 one-pager (Add, fair value ₹180) refused our download and is left out; we found no Q1FY27 note from ICICI Securities, Nuvama, Dolat, Jefferies, DAM or Axis. S&P Global's consensus (14 analysts, quoted by StockAnalysis) averages ₹199 (range ₹180-265); we could not check it on the page.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [r]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const sens = [
  ['Plain P/E on reported EPS (house forwardMedian; troughs FY23-24)', `${n1(FM.median)}x × ${k.toFixed(3)} → ${ALT.plainRep}x Sep-28E EPS; land gains and the stake left in`, n0(altTp.plainRep)],
  ['Plain P/E on EPS before land gains (FY23 out)', `${n1(ADJ.med)}x × ${k.toFixed(3)} → ${ALT.plainAdj}x Sep-28E EPS; stake left in`, n0(altTp.plainAdj)],
  ['Stake at market less 50% (close to PL\'s basis)', `Core ${MULT.base}x + stake ₹${n1(stakeMkt * 0.5 / shares)}`, n0(altTp.disc50)],
  ['Stake at 50% off, core history restated at 50%', `Core median ${n1(CO50.med)}x × ${k.toFixed(3)} → ${ALT.d50}x + stake at 50% off`, n0(altTp.d50)],
  ['Stake at market (no discount)', `Core ${MULT.base}x + stake ₹${n1(stakeMkt / shares)}`, n0(altTp.disc0)],
  ['Window from Apr-2023 (after the FY23 trough)', `Core median ${n1(COP.med)}x × peers' move vs their medians since Apr-2023 (${pc1(sectorB)}) → ${ALT.post}x`, n0(altTp.post)],
  ['Pipes peers only (Astral, Supreme)', `${pc1(SUB.pipes)} → ${ALT.pipes}x core`, n0(altTp.pipes)],
  ['Tiles peers only (Kajaria, Cera, Somany)', `${pc1(SUB.tiles)} → ${ALT.tiles}x core`, n0(altTp.tiles)],
  ['All ten names, distorted ones included', `${pc1(SUB.all)} → ${ALT.all}x core`, n0(altTp.all)],
  ['Finolex\'s own de-rating instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.FINPIPE.pe)}x vs ${n1(ownMed5)}x five-year median (${pc1(own5)}) → ${ALT.ownMove}x core`, n0(altTp.ownMove)],
  ['No sector move (the bull-case multiple)', `Core median ${n1(CO.med)}x → ${MULT.bull}x core`, n0(altTp.noMove)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x core EPS plus the Finolex Cables stake gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'How the street values Finolex Industries' },
    { p: 'All three houses use P/E on FY28E or Jun-28E EPS at 18-20x; PL alone adds the Finolex Cables stake separately (at a 50% discount to its consensus-target value), so its 18x is a multiple of the pipe business. We follow PL\'s structure: core EPS (EPS less the Finolex Cables dividend) on a core multiple, plus the stake at market less 20%. The "At our EPS" column applies each broker\'s method to our estimates.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker.replace(/ \(.*\)/, '')} (${sd(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple, s.on, n0(atOur[s.broker]), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP (core P/E + FCL stake)**', `**${MULT.base}x core**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A cyclical pipe maker priced below its history, with cash and a stake the price half-ignores'] },
    ], source: 'PL Capital, BOBCAPS and Anand Rathi notes (read in full). Kotak Securities\' Q1FY27 note (Add, ₹180) could not be read and is not shown.' } },
    { h: `Our core multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own core forward P/E since Apr-2021', `(Price − Finolex Cables stake at that week's price less 20%) ÷ (next full-year EPS before land gains − FCL dividend per share), every fifth weekly close; ours for FY27-28E. Median ${n1(CO.med)}x (25th-75th percentile ${n1(CO.p25)}-${n1(CO.p75)}x; ${CO.n} points). By forward year: ${Object.entries(coreByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(CO.med)}x**`],
      ['2. One-offs and trough years (§4)', `Land gains out of EPS: ₹315 cr (FY22) and ₹333 cr (FY25) after tax. Trough rule on core EPS (below half the prior three years' high): ${troughCore.join(', ')} (₹4.04 vs ₹11.89) out; FY24-25 pass. On reported EPS the house forwardMedian is ${n1(FM.median)}x with FY23-24 out (sensitivity)`, 'Core EPS'],
      ['3. Sector move (five years)', `Building-materials peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. Excluded: Finolex itself (${pc1(own5)}); ${EXCL.map(s => `${shortName(s)} (${D.peers.excluded[s].split(':')[0].split(' (')[0]})`).join(', ')}, as in KAJARIACER.ctx.js. Pipes pair (Astral, Supreme) is a sensitivity`, `× ${k.toFixed(3)}`],
      ['4. Growth vs the street', `Street FY28E EPS ₹8.7-12.0 vs our ₹${n2(F.eps[1])}`, 'No adjustment (§7c)'],
      ['5. Peers', `Used peers' median trailing P/E ${n1(medOf(USED.map(s => P[s].pe)))}x; Finolex ${n1(P.FINPIPE.pe)}x trailing (Screener)`, 'Finolex is the cheapest of the group'],
      ['6. Returns', 'ROE 8-14% in FY24-FY26 on a cash-heavy balance sheet; ~35% pre-tax on operating capital (our calculation)', 'No uplift'],
      ['7. Result (nearest half-turn)', `${n1(CO.med)}x × ${k.toFixed(3)} = ${n1(CO.med * k)}x on Sep-28E core EPS ₹${n2(B.coreEps)} = ₹${n1(B.core)}; + stake ₹${n1(stakePs)} = ₹${n1(B.perShare)}`, `**${MULT.base}x core; ₹${n1(B.perShare)} = ${n1(B.implied)}x Sep-28E EPS of ₹${n2(B.eps)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(CO.med)}x). Bear: 25th percentile with the move (${n1(CO.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x core`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; NSE (Finolex Cables); peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates` } },
    { callout: `**Two things to know about the number.** First, the engine cannot add a listed stake to a P/E, so the SOTP is carried as ${n1(B.implied)}x Sep-28E EPS; that it equals the ${n1(CO.med)}x core median is a coincidence (17x core plus ₹${n1(stakePs)} of stake). Second, Finolex has de-rated far more than its sector: trailing P/E ${pc1(own5)} below its five-year median against the peers' ${pc1(sector)}, and the core forward P/E is ${n1(X.core.at(-1)[1])}x, the low of its range. The rule applies the sector's move, so it reads the stock as cheap; on Finolex's own de-rating (not allowed by §7c) the value would be ₹${altTp.ownMove}, today's price.` },
    { pair: [
      { type: 'line', title: `Core forward P/E: ${n1(CO.med)}x median since 2021, ${n1(X.core.at(-1)[1])}x in Sep-2026`, unit: '(Price − stake) ÷ (next-year EPS − FCL dividend) (x)', x: X.core.map(x => x[0]), series: [{ name: 'Core forward P/E', values: X.core.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: CO.med, text: `Median: ${n1(CO.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; NSE; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['SOTP (target)', 'EV/EBITDA', 'DCF', 'Plain P/E (sensitivity)', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), altTp.plainRep, medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'SOTP (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**SOTP**', '**Target**', `Core EPS ₹${n2(B.coreEps)} + FCL stake ₹${n1(stakePs)}`, `${MULT.base}x core (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr plus treasury (FCL at book)`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 5.5%, FCL at book', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x: own one-year-forward median since 2021 ${n1(evMed)}x, with ${evTroughs.join(' and ')} out as EBITDA troughs (FY25's ₹476 cr was below half of FY22's ₹1,023 cr), × the peers' ${pc1(sectorEv)} EV/EBITDA move; 25th percentile ${n1(evP25)}x) gives ₹${n0(mv('ev').value)}. The DCF gives ₹${n0(mv('dcf').value)} with the stake at its Mar-2026 book value (₹1,723 cr); at market less 20% it would add ~₹${n0((stakeMkt * 0.8 - 1722.83) / shares)} a share. Both carry the stake at book, so both sit below the SOTP; neither suggests the target is stretched.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, own moves, sub-windows, peer sub-sets and other stake discounts are shown, not blended into the base.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Volume +4 points a year; core multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x core EPS + stake.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Volume −5 points a year; core multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research. The stake is held at ₹' + n1(stakePs) + ' a share in all three.' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Treasury at Mar-27 (net cash + FCL stake at book + associates)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Net cash, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed building-materials and pipe peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'FINPIPE' ? '**Finolex Industries**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : p.symbol === 'APOLLOPIPE' ? ' (not in set)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Excluded from the sector move: Finolex (self), Prince Pipes and Greenlam (trough earnings), Greenpanel (FY26 loss). Apollo Pipes (trough) shown for reference. Finolex's EV/EBITDA here is Screener's trailing figure with the stake at book.` } },
  ],
};

module.exports = { street, valuation };
