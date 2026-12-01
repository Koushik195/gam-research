// Marico report, part 5: street view and valuation (P/E primary on the street's method; multiple = house forward median
// since Apr-2021 x the FMCG sector factor; EV/EBITDA and DCF cross-checks). Sensitivities, scenarios, DCF detail and risks
// are in part5b.
const X = require('./MARICO.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, n0, n1, pc, pc1, pc2, rup, ASOF_TXT, price, mv, FM, HR, HX, HW, FWDFY, troughCheck, excMax, oneOff25, P, MED5, MED5EV, derate, derateEv, USED, EXTRA, sectorCalc, sectorEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, k, ownDr, ownDrEv, shortName,
  MULT, derived, epsSep, epsCagrHist, epsCagrFwd, keV, HEV, HEVS, EVM, evTtmNow, rating, ST, medTp, medTpPost, fcfYield, shortDate, peSep28, peFY28, hpc, noPghh } = X;
const vsCmp = v => pc((v / price - 1) * 100);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: Buys at ₹900-1,050 on 45-50x FY28E EPS; our case is that the sector de-rating has not reached Marico`,
  blocks: [
    { p: `Seven notes were standing on ${ASOF_TXT}. After Q1FY27 (4-5 Aug-2026): **Motilal Oswal** Buy ₹1,050 (50x Mar-28E EPS, a top pick), **PL** Accumulate ₹940 (46x Jun-28E; EPS ₹17.2 / 19.7) and **ICICI Securities** Hold ₹945 (downgraded from Buy: "49x FY27E caps upside"; EPS ₹17.3 / 21.0). After the Q1 business update (3-Jul-2026): **JM Financial** Buy ₹985, **HSBC** Buy ₹1,000, **Nomura** Buy ₹950, **Goldman Sachs** Buy ₹900. The median target is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} from ₹${n0(price)}); the stock fell ~10% from its late-July high to 30-Sep while targets did not move. The bulls argue that India volumes, the diversification and copra deflation support 20%+ EPS growth and a premium multiple; the cautious (ICICI Securities, PL) point to the valuation and to crude-linked inputs capping margin gains.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(([a, w]) => [rup(a), rup(w)]), source: 'Broker notes, annual reports and filings to 30-Sep-2026' } },
  ],
};

const drRow = s => [shortName(s) + (EXTRA.includes(s) ? ' (not in the set)' : s === 'MARICO' ? ' (the company itself)' : ''), n1(P[s]?.pe), MED5[s] == null ? '–' : n1(MED5[s]), derate[s] == null ? '–' : pc1(derate[s]), n1(P[s]?.evEbitda), MED5EV[s] == null ? '–' : n1(MED5EV[s]), derateEv[s] == null ? '–' : pc1(derateEv[s]), EXTRA.includes(s) ? rup(D.peers.excluded[s]) : s === 'MARICO' ? 'Not used (own move: sensitivity only)' : 'Used'];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the street's 45-50x assumes Marico keeps a premium the rest of FMCG has lost`,
  blocks: [
    ...streetBlocks('MARICO', {
      rating,
      streetIntro: `Every broker that discloses a method values Marico on **P/E** on FY28 earnings: Motilal Oswal 50x Mar-28E, PL 46x Jun-28E, ICICI Securities 47x FY28E (May; ~45x on its new EPS in August). We use the same method on the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}).`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.method ? (s.broker === 'ICICI Securities' ? '45x (implied; 47x in May)' : s.multiple) : '–', s.on || '–', rup(s.thesis)]),
      ourThesis: 'Copra relief is real, but growth slows and the FMCG de-rating has to reach Marico too',
      streetSource: `Motilal Oswal and PL (4-Aug-2026), ICICI Securities (5-Aug-2026), JM Financial, HSBC, Nomura, Goldman Sachs (3-Jul-2026, press summaries): sources in deep.json. Superseded: ${rup(D.street.superseded)}. n.d. = not disclosed`,
      derivationIntro: `We start from Marico's own one-year-forward P/E since Apr-2021 (house forwardMedian, reported EPS), apply the FMCG sector factor set in PLAYBOOK §7c (${SET_FACTOR}%: the other ten names in the eleven-company set) and round to the nearest half-turn. Marico's own move and growth views are sensitivities, not in the base (§7c). Exceptional items are immaterial (at most ${n1(Math.max(excMax, oneOff25))}% of a year's profit), so the base uses reported EPS; EPS before them gives the same multiple.`,
      derivation: [
        ['1. Its own history', `Forward P/E on reported EPS, every 5th week since Apr-2021 (${FM.series.length} points): **${n1(FM.median)}x** (25th-75th percentile ${n1(HR.p25)}-${n1(HR.p75)}x; range ${n1(HR.min)}-${n1(HR.max)}x). No trough years: forward EPS never fell below ${Math.round(Math.min(...troughCheck.map(t => t.ratio)) * 100)}% of its prior three-year peak. By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}`, `Starting point: ${n1(FM.median)}x`],
        ['2. Sector factor', `The other ten FMCG-set names' trailing P/E at the ${ASOF_TXT} close vs their five-year medians (table below): median **${SET_FACTOR}%** (PLAYBOOK §7c; sector-factor.js reproduces −28.95%; unrounded ${pc2(sectorCalc)}). Marico itself is at ${pc1(ownDr)}: it has not de-rated`, `${n1(FM.median)}x × ${k.toFixed(4)} = ${n1(derived)}x → **${MULT.base}x**`],
        ['3. Growth', `EPS grew ${n1(epsCagrHist)}% a year FY21-26; we forecast ${n1(epsCagrFwd)}% a year FY26-29E, flattered by the copra recovery in FY27. The market paid ~45x for ~8% EPS growth when FMCG traded at a premium it has since lost`, 'Faster growth argues for more; no adjustment in the base (§7c)'],
        ['4. Peers', `Trailing P/E on ${ASOF_TXT}: HUL ${n1(P.HINDUNILVR.pe)}x, Dabur ${n1(P.DABUR.pe)}x, Godrej Consumer ${n1(P.GODREJCP.pe)}x, Emami ${n1(P.EMAMILTD.pe)}x, Colgate ${n1(P.COLPAL.pe)}x, Britannia ${n1(P.BRITANNIA.pe)}x; Marico ${n1(P.MARICO.pe)}x, the highest of the hair-and-personal-care group`, `${MULT.base}x Sep-28E = ${n1(V.tp / F.eps[1])}x our FY28E, below the trailing P/E of HUL and Godrej Consumer today`],
        ['5. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E); cost of equity ${n1(keV)}%`, 'Very high returns support a premium, already in the history'],
        ['6. Street', `Motilal Oswal 50x, PL 46x, ICICI Securities ~45-47x. Our target is ${n1(V.tp / F.eps[1])}x our FY28E EPS (₹${n1(F.eps[1])})`, 'Same method; lower multiple and lower EPS'],
      ],
      derivationSource: `Screener.in prices, EPS and P/E history to ${ASOF_TXT}; peersAsOf at the NSE close; broker notes; GAM Research (computed in MARICO.ctx.js)`,
      history: { field: 'eps', from: '2016-04-01', median: FM.median, label: `Median since Apr-2021: ${n1(FM.median)}x`, title: 'Forward P/E on reported EPS since 2016 (house series)', yearStep: 2, min: 25 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA: Marico's own trailing EV/EBITDA since Apr-2021 has a median of ${n1(HEV.med)}x (Screener's series ${n1(HEVS.med)}x); times the EV/EBITDA analogue of the sector factor (${SET_FACTOR_EV}%) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} on trailing EBITDA at the target date after deducting the buy-out obligations, ${pc(mv('ev').vsTarget)} vs the target: it agrees. Marico trades at ${n1(evTtmNow)}x trailing EBITDA today (our net treasury). The DCF (₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target, ${vsCmp(mv('dcf').value)} vs the price) is lower still: at an ${n1(keV)}% cost of equity, 6% terminal growth and an FCF yield of ~${n1(fcfYield)}%, today's price needs faster growth for longer than we model. All three of our methods sit below the share price; the street's targets need Marico to keep its old multiple.`,
    }),
    { exhibit: { type: 'table', title: `The FMCG sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...USED].sort((a, c) => derate[c] - derate[a]).map(drRow), drRow('MARICO'), ...EXTRA.map(drRow),
      { hl: true, cells: ['**Median of the ten used**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Set factors ${SET_FACTOR}% (P/E) and ${SET_FACTOR_EV}% (EV/EBITDA)${FACTOR_DIFF ? '; reproduction differs' : '; reproduction matches'}`] },
    ], source: `Screener.in P/E and EV/EBITDA charts, multiples scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); five-year window Sep-2021 to Sep-2026; PLAYBOOK §7c FMCG set. sector-factor.js (per-peer medians rounded to 0.1x) gives −28.95% / −30.00%; this table uses unrounded medians. Without P&G Hygiene (−62.7%, an outlier) the median is ${pc1(noPghh)}; the hair-and-personal-care sub-set (Dabur, Emami, Godrej Consumer, HUL, Colgate) ${pc1(hpc)}` } },
  ],
};

module.exports = { street, valuation, _u: { HW, HX, medTpPost, peSep28, peFY28, ownDrEv } };
