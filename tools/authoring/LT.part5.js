// Larsen & Toubro report, part 5: street view and valuation (SOTP, core multiple derivation, regime-break flag, sensitivities,
// consolidated P/E and DCF cross-checks, peers).
const X = require('./LT.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, n2, pc, pc1, lcr, ASOF_TXT, price, shares, b, FM, HA, CO, COP, COPRE, COM, coreByFy, core, P, dr5, MED5, USED, CONS, sector, sectorCons, sectorB, k, shortName, FY,
  EPS, MULT, SOTP, ALT, altTp, PEC, pecTp, mv, rating, ST, latest, medTp, PEERS, SUB, SUBS, DISC, byStake, stakeMkt, stakePs, stakeAtTargets, coreSep, subSep, coreSepNow, coreNow, fwd27, fwdNow, trailPe, own5, BREAK, buyBelow, sellAbove } = X;
const B = SOTP.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return `${+dd}-${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10, pecV = Math.round(mv('pecons').value / 10) * 10;
const old = ST.filter(s => !s.current);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: all ${latest.length} post-results targets are Buy, median ₹${n0(medTp)}; every method we saw is a sum of the parts`,
  blocks: [
    { p: `${D.street.summary} A press count on 29-Jul-2026 had 27 Buy, 5 Hold and 1 Sell among analysts. The share price was ₹${n0(price)} on ${ASOF_TXT}, so the median target implies ${up(medTp)}.` },
    { p: `**Where we differ from the street.** We use the same method. Our core multiple (${MULT.base}x) is above the brokers' 22.5-26x because the house rule takes the stock's own history, in which the core has traded near 30x since 2023; our earnings are lower (FY28E EPS ₹${n0(F.eps[1])} against JM Financial's ₹${D.street.brokers.find(s => s.broker === 'JM Financial').eps.FY28E}); and we value the stakes at the 30-Sep-2026 closes, which were below late-July levels for all three subsidiaries (L&T Finance by about 15%). The three differences roughly offset: our target is ${up(V.tp)} above the price against the street's ${up(medTp)}.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const sensRows = [
  [`**Base: core ${MULT.base}x (own core median since 1-Apr-2021 × capital-goods peers' five-year move) + stakes at market less ${DISC}%**`, `${n1(CO.med)}x × ${k.toFixed(3)}`, `${MULT.base}x`, n0(V.tp), up(V.tp)],
  [`Post-re-rating window (flagged): own core median since 1-Apr-2023 × same-window peer move (${pc1(sectorB)})`, `${n1(COP.med)}x × ${(1 + sectorB / 100).toFixed(3)}`, `${ALT.postBreak}x`, n0(altTp.postBreak), up(altTp.postBreak)],
  [`Construction peer set instead (${CONS.map(rrTxt).join(', ')}; median ${pc1(sectorCons)})`, `${n1(CO.med)}x × ${(1 + sectorCons / 100).toFixed(3)}`, `${ALT.cons}x`, n0(altTp.cons), up(altTp.cons)],
  ['No sector move (own core median only)', `${n1(CO.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  [`L&T's own five-year move instead of the peers' (${pc1(own5)})`, `${n1(CO.med)}x × ${(1 + own5 / 100).toFixed(3)}`, `${ALT.ownMove}x`, n0(altTp.ownMove), up(altTp.ownMove)],
  ['Stakes at a 25% discount (Motilal Oswal, JM Financial), core multiple unchanged', '', `${MULT.base}x`, n0(altTp.disc25), up(altTp.disc25)],
  ['Stakes at a 15% discount (Prabhudas Lilladher), core multiple unchanged', '', `${MULT.base}x`, n0(altTp.disc15), up(altTp.disc15)],
  [`Stakes at our own targets (LTIMindtree ₹${n0(SUB.LTM.ourTarget)}, LTTS ₹${n0(SUB.LTTS.ourTarget)}, L&T Finance ₹${n0(SUB.LTF.ourTarget)}) less ${DISC}%`, `₹${n0(stakeAtTargets * (1 - DISC / 100) / shares)} a share for the stakes`, `${MULT.base}x`, n0(altTp.ownTargets), up(altTp.ownTargets)],
  ['Window from the LTI-Mindtree merger (Nov-2022), where the stake history needs no approximation', `${n1(COM.med)}x × ${k.toFixed(3)}`, `${ALT.postMerger}x`, n0(altTp.postMerger), up(altTp.postMerger)],
  ['Motilal Oswal\'s 25x core and 25% discount on our numbers', '', '25x', n0(altTp.mosl), up(altTp.mosl)],
  ['Prabhudas Lilladher\'s 22.5x core and 15% discount on our numbers', '', '22.5x', n0(altTp.pl), up(altTp.pl)],
  [`Plain consolidated P/E, no separate stakes: own median ${n1(FM.median)}x × ${k.toFixed(3)}`, `${n1(FM.median)}x × ${k.toFixed(3)}`, `${PEC.base}x (consolidated)`, n0(pecTp), up(pecTp)],
];

const sotpTable = { exhibit: { type: 'table', title: 'Sum of the parts (Sep-28E basis, 12-month target)', head: ['Part', 'Method', 'Metric', 'Multiple / price', 'Value (₹ cr)', '₹ / share', 'Bull (₹/sh)', 'Bear (₹/sh)'], rows: [
  ['Core business (projects, realty, corporate, new ventures)', 'P/E', `Core Sep-28E EPS ₹${n1(B.coreEps)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, n0(B.core * shares), n0(B.core), n0(SOTP.bull.core), n0(SOTP.bear.core)],
  ...SUBS.map(s => [`${shortName(s)} (${SUB[s].pctHeld}%)`, `Market less ${DISC}%`, `${n2(SUB[s].sharesHeldCr)} cr shares`, `₹${n0(SUB[s].close30Sep)} close`, n0(byStake[s].val), n0(byStake[s].ps), n0(byStake[s].ps), n0(byStake[s].ps)]),
  { hl: true, cells: ['**Sum of the parts**', '', `Consolidated Sep-28E EPS ₹${n1(B.eps)}`, `**= ${n2(B.implied)}x consolidated EPS**`, `**${n0(B.perShare * shares)}**`, `**${n0(B.perShare)}**`, `**${n0(SOTP.bull.perShare)}**`, `**${n0(SOTP.bear.perShare)}**`] },
  { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '', '**{{dcf.tp|inr}}**', '**{{scen.bull.tp|inr}}**', '**{{scen.bear.tp|inr}}**'] },
], source: `GAM Research. Core EPS = consolidated EPS less L&T's share of the three subsidiaries' EPS (₹${n1(subSep)} for Sep-28E, from our LTM, LTTS and LTF models). The parent's cash is not added: its income is in core EPS. The stakes are held at the same value in the bull and bear cases.` } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: a sum of the parts of {{dcf.tp|inr}}: core at ${MULT.base}x plus ₹${n0(stakePs)} for the listed stakes`,
  blocks: [
    ...streetBlocks('LT', {
      rating, noOurEps: true,
      streetIntro: `Brokers value L&T as a sum of the parts: the core engineering and construction business on P/E, plus the listed subsidiaries at market or target value less a holding discount. We do the same on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). Because the engine cannot add listed stakes to a P/E, the 'multiple' in our row is the sum of the parts divided by consolidated Sep-28E EPS (${n2(B.implied)}x); the parts are in the table that follows.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.current ? '' : ' *'}`, s.rating, s.tp, s.method === 'not seen' ? 'n.d.' : s.method, s.multiple || '–', '–', s.thesis || '']),
      ourThesis: 'Record orders, flat margins; fair value a little above the price',
      streetSource: 'Broker PDFs and summaries dated on or before 30-Sep-2026 (sources in the research file); n.d. = method not seen. * = May-2026 target not seen updated after the Q1FY27 results; excluded from the median',
      derivationTitle: `The core multiple: ${MULT.base}x, and why`,
      derivationIntro: 'We start from the one-year-forward P/E the market has paid for the core business since Apr-2021 (house rule), adjust it by how far the capital-goods peers\' P/E sits against their own five-year medians, and nothing else. Growth, peers and returns are checks; other windows and peer sets are sensitivities.',
      derivation: [
        ['1. Its own history, restated to the core', `Each week since 1-Apr-2021 (house grid): (L&T price − 80% of the market value of the three stakes per L&T share) ÷ (next fiscal year's EPS before exceptional items − L&T's share of the subsidiaries' EPS). Median ${n1(CO.med)}x; 25th-75th percentile ${n1(CO.p25)}-${n1(CO.p75)}x; by forward year ${Object.entries(coreByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}; ${n1(coreNow)}x on ${ASOF_TXT} on our FY28E. No trough years. The plain consolidated forward P/E has a median of ${n1(FM.median)}x`, `Starting point: ${n1(CO.med)}x`],
        ['2. Regime break (flag)', `The core traded at ${n1(COPRE.p25)}-${n1(COPRE.p75)}x (median ${n1(COPRE.med)}x) on dates to Mar-2023 and ${n1(COP.p25)}-${n1(COP.p75)}x (median ${n1(COP.med)}x) since, as the order book grew and return on equity rose from 11% (FY22) to 15-16%. The since-2021 median mixes the two`, 'Rule as written; post-break window = flagged sensitivity'],
        ['3. Sector move (five-year)', `Capital-goods set (BHEL.ctx.js, less L&T) vs their own five-year median trailing P/E on ${ASOF_TXT}: ${USED.map(rrTxt).join(', ')}; median ${pc1(sector)}. L&T itself ${pc1(own5)}`, `${n1(CO.med)}x × ${k.toFixed(3)} = ${n1(CO.med * k)}x → **${MULT.base}x**`],
        ['4. Growth (check)', `Core profit grew from an estimated ₹${n0(X.fy26Core)} cr in FY26 and we forecast ~${Math.round((Math.pow(X.BUILD[2].core / X.fy26Core, 1 / 3) - 1) * 100)}% a year to FY29E`, `${MULT.base}x is ~${n1(MULT.base / ((Math.pow(X.BUILD[2].core / X.fy26Core, 1 / 3) - 1) * 100))}x growth`],
        ['5. Peers (check)', `Trailing P/E: ${USED.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; L&T consolidated ${n1(P.LT.pe)}x`, 'Engineering companies with higher margins trade well above; contractors (Kalpataru 21x, NCC 13x) well below'],
        ['6. Returns (check)', `Consolidated ROE ${n1(FY.roe)}% in FY26 and {{F.roe.1|pct}} in FY28E against a cost of equity of about 12.5%`, 'Returns above the cost of equity support a multiple in the high 20s only with double-digit growth'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); FY26 annual report (shares held); BHEL.ctx.js peer set; GAM Research`,
      history: { field: 'eps', from: '2021-04-01', title: `Plain consolidated forward P/E: median ${n1(FM.median)}x since Apr-2021` },
      crossNote: `**What the cross-checks tell us.** The plain consolidated P/E (${PEC.base}x Sep-28E EPS: own median ${n1(FM.median)}x × the same peer move) gives ₹${n0(pecV)}, above the target: it puts L&T's multiple on the subsidiaries' earnings, which the market itself values lower (L&T Finance) or after a holding discount. The DCF (₹${n0(dcfR)}) is far below both and we give it little weight: the engine subtracts L&T Finance's ₹1.15 lakh cr of borrowings as debt and treats the growth of its loan book as working capital (39% of revenue), so the cash flows of a consolidated lender look permanently negative. It is shown because the house format requires a cash-flow check; it is not evidence that the stock is worth half its price.`,
    }),
    sotpTable,
    { exhibit: { type: 'line', title: `Core forward P/E: ~20x to early 2023, ~30x since; median ${n1(CO.med)}x`, unit: '(Price − stakes at market less 20%) ÷ next-year core EPS (x)', x: core.map(x => x[0]), series: [{ name: 'Core forward P/E', values: core.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: CO.med, text: `Since Apr-2021: ${n1(CO.med)}x` }, { v: COP.med, text: `Since Apr-2023: ${n1(COP.med)}x`, color: '#888' }], source: 'Screener.in weekly prices; FY26 annual report; GAM Research. Stakes at 31-Mar-2026 shareholdings for all dates; before Nov-2022 the Mindtree stake is approximated at the merger ratio' } },
    { exhibit: { type: 'table', title: 'What else the answer could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Core multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peer sets per BHEL.ctx.js and NCC.ctx.js' } },
    { callout: `**Regime-break flag, and what we would underwrite.** The rule gives ₹${n0(V.tp)} (${up(V.tp)}), a HOLD that sits just under the BUY line (the stock is a BUY below ₹${n0(buyBelow)}). The since-2021 window mixes a ~20x regime with a ~30x regime; on the post-Apr-2023 window alone the same method gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)} (${up(altTp.postBreak)}), and on the brokers' own 22.5-25x it gives ₹${n0(altTp.pl)}-${n0(altTp.mosl)}. We publish on the rule and would underwrite the rule's value: the re-rating rests on record order inflow that has not yet shown up in the margin, the core multiple was already slipping (${n1(core.at(-1)[1])}x in September against ${n1(COP.med)}x since 2023), and the capital-goods peer set that lifts the multiple is itself above its history.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Core ${MULT.bull}x on core Sep-28E EPS of ₹${n1(SOTP.bull.coreEps)}; stakes unchanged.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); project margin 7.6% → 8.0%; core ${MULT.base}x on core Sep-28E EPS of ₹${n1(B.coreEps)} + ₹${n0(stakePs)} for the stakes.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Core ${MULT.bear}x on core Sep-28E EPS of ₹${n1(SOTP.bear.coreEps)}; stakes unchanged.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary (consolidated, incl. L&T Finance: see the caveat above)', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27 (incl. L&T Finance\'s borrowings)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close', head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'Operating margin', 'P/E (x)', '5-yr median P/E', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'LT' ? '**Larsen & Toubro (consolidated)**' : shortName(p.symbol), p.symbol === 'LT' ? '–' : [USED.includes(p.symbol) ? 'Capital goods (base)' : null, CONS.includes(p.symbol) ? 'Construction (sensitivity)' : null].filter(Boolean).join(' and '), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), MED5[p.symbol] ? n1(MED5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), (p.symbol === 'LT' ? n1(A.roe[b]) : p.roe) + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Excluded: ${Object.entries(D.peers.excluded).filter(([s]) => s !== 'LT').map(([s, w]) => `${s} (${w})`).join('; ')}` } },
  ],
};
module.exports = { street, valuation };
