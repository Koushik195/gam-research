// NBCC report, part 5: street view and valuation (own forward P/E on EPS before exceptional items x construction sector
// move; reported-EPS and regime-break rows flagged; peer-set sensitivities; EV/EBITDA and DCF cross-checks; peers).
const X = require('./NBCC.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, n2, pc, pc1, rup, sd, ASOF, ASOF_TXT, price, b, shares, OWN, OWNR, OWNRPOST, OWNW, OWNPOST, OWNPRE, OWN12, OWN26, GRIDS, byFY, fwd, fwdR, fwdNow, sepNow, trailPe, trailPeX, P, dr5, med5, CONS, PSU, RAIL, sector5, sectorEv, subsets, k5, shortName, peerPeMed, peerPeMin, peerPeMax, peerMinName, peerEvMed,
  MULT, ALT, altTp, epsSep, EVS, evMULT, evNow, evNowGross, floatPerShare, floatAfterTax, mv, rating, ratingAt, ST, latest, medTp, nBuy, epsCagrX, PEERS, epsBy, epsX, TRE0, nuvamaEps, ourDec27, yr } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100), kx = v => (1 + v / 100).toFixed(3);
const row = (label, der, m, t) => [label, der, `${m}x`, n0(t), up(t), ratingAt(t)];
const rr = s => `${shortName(s)} ${pc1(dr5[s])}`;
const dcfV = Math.round(mv('dcf').value);
const nuvStyle = Math.round(45 * ourDec27 / 5) * 5;
const fy = [2023, 2024, 2025, 2026];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: thin coverage, all Buy in February 2026; median target ₹${n0(medTp)}, set when the stock was near ₹100`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'How the targets have moved', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Note'], wide: [4], rows: D.street.history.map(r => r.map(rup)), source: rup(D.street.src) } },
    { exhibit: { type: 'table', title: 'Other counts of broker views', head: ['Source (date)', 'What it shows'], wide: [1], rows: D.street.aggregates.map(a => [`${a.source} (${sd(a.date)})`, rup(a.text)]), source: 'Press reports' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: `Broker notes as reported, the annual report and company calls to ${ASOF_TXT}` } },
    { callout: `**Where we differ from the street.** The two fundamental targets we found (Nuvama ₹139, Ventura ₹167; median ₹${n0(medTp)}) are seven months old and were set before the Q4FY26 and Q1FY27 results, with the stock near ₹100; it is ₹${n0(price)} now. We are not far from Nuvama on earnings. We differ on the multiple: Nuvama pays 45x, which on our earnings for the same twelve months would give about ₹${n0(nuvStyle)}; the house rule gives ${peMult}x. NBCC has traded above 40x forward earnings only for parts of 2024 and 2025, and the five construction companies we compare it with trade at ${n1(peerPeMin)}-${n1(peerPeMax)}x trailing earnings today.` },
  ],
};

const sensRows = [
  { hl: true, cells: row('**Base: own forward P/E median since Apr-2021 on EPS before exceptional items × five-year move of the construction set**', `${n1(OWN.med)}x × ${k5.toFixed(3)}`, peMult, V.tp).map((c, i) => i ? `**${c}**` : c) },
  row('**Rule as written: the same median on reported EPS (exceptional items left in)**', `${n1(OWNR.med)}x × ${k5.toFixed(3)}`, ALT.reported, altTp.reported),
  row('**Regime break: window from Jul-2023 (after the re-rating) × same-window sector move**', `${n1(OWNPOST.med)}x × ${kx(subsets.post)}`, ALT.post, altTp.post),
  row('**Regime break: window before Jul-2023 × five-year sector move**', `${n1(OWNPRE.med)}x × ${k5.toFixed(3)}`, ALT.pre, altTp.pre),
  row('Peer set: government-owned consultants and contractors (RITES, Engineers India, Ircon, RVNL)', `${n1(OWN.med)}x × ${kx(subsets.psu)}`, ALT.psu, altTp.psu),
  row('Peer set: the two fee businesses only (RITES, Engineers India)', `${n1(OWN.med)}x × ${kx(subsets.fee)}`, ALT.fee, altTp.fee),
  row('Peer set: railway PSUs (RITES, Container Corporation, Ircon, RailTel)', `${n1(OWN.med)}x × ${kx(subsets.rail)}`, ALT.rail, altTp.rail),
  row('Peer set: construction set and government-owned group together (nine names)', `${n1(OWN.med)}x × ${kx(subsets.all)}`, ALT.all, altTp.all),
  row('No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row('Sampling: every weekly close', `${n1(OWNW.med)}x × ${k5.toFixed(3)}`, ALT.weekly, altTp.weekly),
  row('Sampling: the other four 5-week grids, lowest and highest', `${n1(Math.min(...GRIDS))}x and ${n1(Math.max(...GRIDS))}x × ${k5.toFixed(3)}`, `${ALT.gridLo}-${ALT.gridHi}`, altTp.gridLo).slice(0, 3).concat([`${n0(altTp.gridLo)}-${n0(altTp.gridHi)}`, `${up(altTp.gridLo)} to ${up(altTp.gridHi)}`, `${ratingAt(altTp.gridLo)} / ${ratingAt(altTp.gridHi)}`]),
  row('Last 12 months × same-window sector move', `${n1(OWN12.med)}x × ${kx(subsets.r12)}`, ALT.r12, altTp.r12),
  row('Since 1-Apr-2026 × same-window sector move', `${n1(OWN26.med)}x × ${kx(subsets.w26)}`, ALT.w26, altTp.w26),
  row('Construction peers\' median trailing P/E today, on our Sep-28E EPS (our bear multiple)', CONS.map(s => `${n1(P[s].pe)}x`).join(', '), MULT.bear, X.tpAt(MULT.bear)),
  ['Nuvama\'s multiple on our numbers', `45x our EPS of ₹${n2(ourDec27)} for the twelve months to December 2027`, '45x', n0(nuvStyle), up(nuvStyle), ratingAt(nuvStyle)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; on reported EPS the same rule gives ₹${n0(altTp.reported)}`,
  blocks: [
    ...streetBlocks('NBCC', {
      rating,
      streetIntro: `Only one broker's method is disclosed in what we could read: Nuvama values NBCC on a **P/E** of 45x forward earnings. Ventura's method was not reported, Nirmal Bang's figure is a trading call and Geojit's latest note is not rated. We follow the one that discloses: P/E, on Sep-28E earnings (half FY28E, half FY29E).`,
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method && s.method !== 'not stated' ? s.method : 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      noOurEps: true,
      ourThesis: 'A government project manager with real mandates and a slow order book, at about the multiple its own history and its sector support',
      streetSource: rup(D.street.src),
      derivationIntro: `We derive the multiple from NBCC's own history and adjust it for how the sector's valuation stands against its own history today (house rule; growth, peers and returns are checks). **Which EPS.** NBCC has booked exceptional items in each of the last five years, worth 19-32% of reported EPS in FY22-24. Under the house rule for material one-offs we measure the history on EPS before exceptional items (FY23 ₹${epsX[2023].toFixed(2)}, FY24 ₹${epsX[2024].toFixed(2)}, FY25 ₹${epsX[2025].toFixed(2)}, FY26 ₹${epsX[2026].toFixed(2)}; reported ₹${fy.map(y => epsBy[y].toFixed(2)).join(', ₹')}); our forecasts carry none. The rule as written, on reported EPS, is the first sensitivity row below and gives a higher multiple because the write-downs made past earnings look smaller. **Trough rule**, year by year: none of the forward years in the window is a loss or below half the highest of the three years before it on either basis, so nothing is left out. **Not a turnaround:** EPS was never near zero in the window.`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E since Apr-2021 on EPS before exceptional items: median ${n1(OWN.med)}x (${OWN.n} points; middle half ${n1(OWN.p25)}-${n1(OWN.p75)}x). By forward year: FY23 ${n1(byFY(2023).med)}x, FY24 ${n1(byFY(2024).med)}x, FY25 ${n1(byFY(2025).med)}x, FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x. On reported EPS the median is ${n1(OWNR.med)}x`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Construction set: trailing P/E on ${ASOF_TXT} vs each name's five-year median: ${CONS.map(rr).join(', ')}; median ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k5.toFixed(3)} = ${n1(OWN.med * k5)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagrX)}% a year FY26-29E from the FY26 figure before exceptional items, on forecasts well below management's`, 'Supports a multiple above the contractors\'; no premium added'],
        ['4. Peers (check)', `Trailing P/E: ${CONS.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; NBCC ${n1(P.NBCC.pe)}x on Screener's basis (before exceptional items)`, `${peMult}x is above the set's ${n1(peerPeMed)}x median: NBCC earns a fee, carries no debt and has a return on equity of ${n1(A.roe[b])}%`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 and {{F.roe.2|pct}} in FY29E vs our ${n1(V.ke)}% discount rate, on equity that excludes clients' money`, `${peMult}x earnings is about ${n1(V.tp / F.bvps[1])}x Mar-28E book`],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); NBCC AR FY26 (exceptional items); GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net treasury of about ₹${n0(F.treasury[1])} cr) gives ₹${n0(mv('ev').value)}: ${evMult}x is NBCC's ${n1(EVS.med)}x median one-year-forward market value to EBITDA since Apr-2021 times the construction set's ${pc1(sectorEv)} move. We could not take cash off the market value in past years because own cash was not disclosed, so this reading is a little high; the stock is at ${n1(evNowGross)}x FY28E EBITDA on the same basis and the peers at ${n1(peerEvMed)}x trailing, but their EBITDA is not a fee on someone else's cost. The DCF is ₹${n0(dcfV)}, well below the price. Two things explain most of the gap. The engine's free cash flow starts from operating profit, so it leaves out the interest NBCC keeps on client and contractor money (about ₹${n0(floatAfterTax)} cr a year after tax; capitalised at the DCF's own rates, about ₹${n0(floatPerShare)} a share, our arithmetic). And a ${n1(V.ke)}% discount rate with ${AS.dcf.terminalGrowth}% terminal growth values any business at far less than ${peMult}x earnings. We read the DCF as a floor for a fee business with no debt, not as a target.`,
    }),
    { pair: [
      { type: 'line', title: `Forward P/E before exceptional items: ${n1(OWNPRE.med)}x median to mid-2023, ${n1(OWNPOST.med)}x since; ${n1(fwdNow)}x today`, unit: 'Price ÷ next full-year EPS before exceptional items (x)', x: [...fwd.map(x => x[0]), ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); EPS before exceptional items; GAM estimates for FY27-28E' },
      { type: 'line', title: `The same on reported EPS: median ${n1(OWNR.med)}x`, unit: 'Price ÷ next full-year reported EPS (x)', x: [...fwdR.map(x => x[0]), ASOF], series: [{ name: 'Forward P/E (reported EPS)', values: [...fwdR.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: OWNR.med, text: `Median since Apr-2021: ${n1(OWNR.med)}x` }], source: 'Screener.in prices and reported EPS; GAM estimates for FY27-28E' },
    ] },
    { exhibit: { type: 'table', title: 'What else the multiple could be (rating shown for each row)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP', 'Rating'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series. All rows on our Sep-28E EPS of ₹' + n2(epsSep.base) } },
    { callout: `**Two flags on this target; read it as a range of ₹${n0(V.tp)}-${n0(altTp.reported)}.** (1) **Which EPS.** On EPS before exceptional items the rule gives ${peMult}x and {{dcf.tp|inr}}; on reported EPS, the rule exactly as written, it gives ${ALT.reported}x and ₹${n0(altTp.reported)}. We publish the first because a multiple measured on earnings depressed by write-downs should not be applied to forecasts that have none. Both are ${rating === ratingAt(altTp.reported) ? rating : `${rating} and ${ratingAt(altTp.reported)}`}; the base is ${Math.abs(V.upside) < 6 ? 'close to the SELL line and the other close to the BUY line' : 'the lower'}. (2) **A regime break.** NBCC re-rated with other public-sector stocks in 2023-24: the median forward P/E was ${n1(OWNPRE.med)}x before July 2023 and ${n1(OWNPOST.med)}x since. The window from July 2023, with the construction set's move over the same window (${pc1(subsets.post)}), gives ${ALT.post}x and ₹${n0(altTp.post)}; the earlier window gives ₹${n0(altTp.pre)}. This was not a turnaround (EPS was ₹0.83-0.99 in FY21-23, never near zero), so the rule's full window stands, and its median is stable across sampling grids (${n1(Math.min(...GRIDS))}-${n1(Math.max(...GRIDS))}x).` },
    { callout: `**The peer set matters as much as the history.** Construction contractors trade ${pc1(sector5)} against their own five-year medians; the government-owned group (RITES, Engineers India, Ircon, RVNL) trades ${pc1(subsets.psu)} against theirs, which would give ₹${n0(altTp.psu)}. We use the construction set because it is the settled set in our coverage, the exchanges class NBCC as civil construction and its revenue is construction cost; the government-owned group has only two fee businesses in it and two railway contractors whose 2023-24 re-rating was extreme. NBCC's own trailing P/E is ${pc1(dr5.NBCC)} against its five-year median of ${n1(med5.NBCC)}x, in line with the contractors.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own median, no sector move) on Sep-28E EPS of ₹${n2(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n2(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (the median trailing P/E of the five construction peers today) on Sep-28E EPS of ₹${n2(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27 (own cash and seed money; client money excluded)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n0(dcfV)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate ${n1(V.ke)}%, terminal growth ${AS.dcf.terminalGrowth}%, long-run EBITDA margin ${AS.dcf.fadeMarginTo}%. Free cash flow excludes interest kept on client money` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹, rounded to the nearest 10): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Construction companies and government-owned consultants at the ${ASOF_TXT} close`, head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median', 'vs that median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'NBCC' ? '**NBCC**' : shortName(p.symbol), p.symbol === 'NBCC' ? '–' : CONS.includes(p.symbol) ? 'Base (construction)' : PSU.includes(p.symbol) ? 'Government-owned (sensitivity)' : 'Railway PSU (sensitivity)', n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe ? n1(p.pe) : '–', med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] != null ? pc1(dr5[p.symbol]) : '–', p.evEbitda ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in (trailing multiples at the ${ASOF_TXT} close; five-year medians from 30-Sep-2021). NBCC's P/E here is on earnings before exceptional items (${n1(trailPeX)}x on our count); on reported earnings of the last four quarters it is ${n1(trailPe)}x. Screener's ROE for NBCC (27%) is on profit before minorities; ours (26.2%) is after them. Screener takes all balance-sheet cash, including client money, off NBCC's enterprise value. NCC is standalone` } },
  ],
};
module.exports = { street, valuation };
