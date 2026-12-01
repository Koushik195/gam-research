// Britannia report, part 5: street view and valuation (P/E primary on the street's method; multiple = own forward median
// since Apr-2021 on EPS before exceptional items x the FMCG sector factor; EV/EBITDA and DCF cross-checks). Sensitivities,
// scenarios, DCF detail and risks are in part5b.
const X = require('./BRITANNIA.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, n0, n1, pc, pc1, pc2, rup, ASOF_TXT, price, mv, FM, HR, HX, HW, FWDFY, troughCheck, exc23, P, MED5, MED5EV, derate, derateEv, USED, EXTRA, sectorCalc, sectorEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, k, ownDr, shortName,
  MULT, derived, epsSep, epsCagrHist, epsCagrFwd, keV, HEV, HEVS, EVM, evTtmNow, rating, ST, postQ1, medTp, CONS, fcfYield, shortDate, peSep28 } = X;
const vsCmp = v => pc((v / price - 1) * 100);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: mostly Buys at ₹5,851-6,700, all on P/E at 47-50x; our case is that the multiple, not the EPS, is the problem`,
  blocks: [
    { p: `Seven notes were standing on ${ASOF_TXT}. After Q1FY27 (7-10 Aug-2026): **Motilal Oswal** Buy ₹6,700 (50x Mar-28E EPS), **PL** Buy ₹6,579 (50x FY28E, EPS ₹131.6), **Nomura** Buy ₹6,500 (13% EPS CAGR FY26-29E), **Emkay** Buy ₹6,200 (47x Jun-28E; EPS ₹116.5 / 129.0 / 143.3) and **Investec** Hold ₹5,851. Before Q1: **BOBCAPS** Hold ₹5,941 (50x Mar-28E, 8-May-2026) and **Axis Securities** Buy ₹6,360 (11-May-2026). The post-Q1 median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} from ₹${n0(price)}; the stock fell ~13% from mid-August to 30-Sep while targets did not move. The bulls argue volumes are back and margins will hold at 18.5-19.5%; the cautious (Investec, BOBCAPS) point to commodity inflation, competition and a full valuation. Bloomberg consensus EPS (May-2026) was ₹${CONS.epsFY27E} / ${CONS.epsFY28E} for FY27-28E.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(([a, w]) => [rup(a), rup(w)]), source: 'Broker notes, annual reports and filings to 30-Sep-2026' } },
  ],
};

const drRow = s => [shortName(s) + (EXTRA.includes(s) ? ' (not in the set)' : s === 'BRITANNIA' ? ' (the company itself)' : ''), n1(P[s]?.pe), MED5[s] == null ? '–' : n1(MED5[s]), derate[s] == null ? '–' : pc1(derate[s]), n1(P[s]?.evEbitda), MED5EV[s] == null ? '–' : n1(MED5EV[s]), derateEv[s] == null ? '–' : pc1(derateEv[s]), EXTRA.includes(s) ? rup(D.peers.excluded[s]) : s === 'BRITANNIA' ? 'Not used (own de-rating: sensitivity only)' : 'Used'];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the brokers' 47-50x assumes the old FMCG premium returns`,
  blocks: [
    ...streetBlocks('BRITANNIA', {
      rating,
      streetIntro: `Every note with a disclosed method values Britannia on **P/E**: Motilal Oswal 50x Mar-28E EPS, PL 50x FY28E, Emkay 47x Jun-28E, BOBCAPS 50x Mar-28E. We use the same method on the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}).`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ourThesis: 'Volumes recover, costs bite in FY27; the FMCG de-rating caps the multiple',
      streetSource: `Motilal Oswal, PL, Nomura, Investec (7-Aug-2026), Emkay (10-Aug-2026), BOBCAPS (8-May-2026), Axis (11-May-2026): PDFs and press summaries cited in deep.json. Superseded: ${rup(D.street.superseded)}. n.d. = not disclosed`,
      derivationIntro: `We start from Britannia's own one-year-forward P/E since Apr-2021, on EPS before exceptional items (the FY23 Bel JV gain of ₹${n0(exc23)} cr after tax is material to that year's EPS), apply the FMCG sector factor set for Britannia in PLAYBOOK §7c (${SET_FACTOR}%: the other ten names in the eleven-company set) and round to the nearest half-turn. Britannia's own de-rating and growth views are sensitivities, not in the base (§7c).`,
      derivation: [
        ['1. Its own history', `Forward P/E on EPS before exceptional items, every 5th week since Apr-2021 (${HX.n} points): **${n1(HX.med)}x** (25th-75th percentile ${n1(HX.p25)}-${n1(HX.p75)}x; range ${n1(HX.min)}-${n1(HX.max)}x). House forwardMedian on reported EPS: ${n1(FM.median)}x (sensitivity). No trough years: forward EPS never fell below ${Math.round(Math.min(...troughCheck.map(t => t.ratio)) * 100)}% of its prior three-year peak. By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}`, `Starting point: ${n1(HX.med)}x`],
        ['2. Sector factor', `The other ten FMCG-set names' trailing P/E at the ${ASOF_TXT} close vs their five-year medians (table below): median **${SET_FACTOR}%** (PLAYBOOK §7c; our reproduction ${pc2(sectorCalc)}). FMCG trades well below its history`, `${n1(HX.med)}x × ${k.toFixed(4)} = ${n1(derived)}x → **${MULT.base}x**`],
        ['3. Growth', `EPS before exceptionals grew ${n1(epsCagrHist)}% a year FY21-26; we forecast ${n1(epsCagrFwd)}% a year FY26-29E. The market paid ~49x for ~6% EPS growth when FMCG traded at a premium it has since lost`, 'Faster growth argues for more; no adjustment in the base (§7c)'],
        ['4. Peers', `Trailing P/E on ${ASOF_TXT}: HUL ${n1(P.HINDUNILVR.pe)}x, Nestlé ${n1(P.NESTLEIND.pe)}x, Tata Consumer ${n1(P.TATACONSUM.pe)}x, Marico ${n1(P.MARICO.pe)}x, Dabur ${n1(P.DABUR.pe)}x, ITC ${n1(P.ITC.pe)}x; Britannia ${n1(P.BRITANNIA.pe)}x (${pc1(ownDr)} vs its five-year median, less de-rated than the set)`, `${MULT.base}x Sep-28E = ${n1(V.tp / F.eps[1])}x our FY28E: a little below HUL's trailing ${n1(P.HINDUNILVR.pe)}x, far below Nestlé's`],
        ['5. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E) with ~85% payout; cost of equity ${n1(keV)}%`, 'Very high returns support a premium, already in the history'],
        ['6. Street', `Motilal Oswal 50x, PL 50x, Emkay 47x, BOBCAPS 50x. Our target is ${n1(V.tp / F.eps[1])}x our FY28E EPS (₹${n1(F.eps[1])})`, 'Same method; lower multiple and slightly lower EPS'],
      ],
      derivationSource: `Screener.in prices, EPS and P/E history to ${ASOF_TXT}; peersAsOf at the NSE close; broker notes; GAM Research (computed in BRITANNIA.ctx.js)`,
      history: { field: 'eps', from: '2016-04-01', median: FM.median, label: `Median since Apr-2021 (reported EPS): ${n1(FM.median)}x`, title: 'Forward P/E on reported EPS since 2016 (house series)', yearStep: 2 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA: Britannia's own trailing EV/EBITDA since Apr-2021 has a median of ${n1(HEV.med)}x (Screener's series ${n1(HEVS.med)}x); times the EV/EBITDA analogue of the sector factor (${SET_FACTOR_EV}%) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} on trailing EBITDA at the target date, ${pc(mv('ev').vsTarget)} vs the target: it agrees. Britannia trades at ${n1(evTtmNow)}x trailing EBITDA today. The DCF (₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target, ${vsCmp(mv('dcf').value)} vs the price) disagrees: at an ${n1(keV)}% cost of equity, 6% terminal growth and an FCF yield of ~${n1(fcfYield)}%, even today's price needs faster growth or a lower discount rate than we use. FMCG stocks have always looked expensive on DCF; the point is that the multiple has room to fall further if growth disappoints.`,
    }),
    { exhibit: { type: 'table', title: `The FMCG sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...USED].sort((a, c) => derate[c] - derate[a]).map(drRow), drRow('BRITANNIA'), ...EXTRA.map(drRow),
      { hl: true, cells: ['**Median of the ten used**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Set factors ${SET_FACTOR}% (P/E) and ${SET_FACTOR_EV}% (EV/EBITDA)${FACTOR_DIFF ? '; reproduction differs' : '; reproduction matches'}`] },
    ], source: `Screener.in P/E and EV/EBITDA charts, multiples scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); five-year window Sep-2021 to Sep-2026; PLAYBOOK §7c FMCG set. Colgate's Screener P/E (111x) and P&G Hygiene's move look distorted; without either the median is ${pc1(X.noColpal)} / ${pc1(X.noPghh)}` } },
  ],
};

module.exports = { street, valuation, _u: { HR, HW, postQ1, peSep28 } };
