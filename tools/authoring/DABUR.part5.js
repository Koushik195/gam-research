// Dabur report, part 5: street view and valuation (P/E primary on the street's method; multiple = own forward median since
// Apr-2021 x the FMCG sector factor; EV/EBITDA and DCF cross-checks). Sensitivities, scenarios, DCF detail and risks: part5b.
const X = require('./DABUR.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, n0, n1, pc, pc1, pc2, rup, ASOF_TXT, price, mv, FM, HX, HXB, FWDFY, troughCheck, P, MED5, MED5EV, derate, derateEv, USED, EXTRA, sectorCalc, sectorEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, k, ownDr, shortName,
  MULT, derived, epsSep, epsCagrHist, epsCagrFwd, keV, HEV, HEVS, EVM, evTtmNow, rating, ST, medTp, CONS, fcfYield, shortDate, peFY27, atOurs } = X;
const vsCmp = v => pc((v / price - 1) * 100);
const sup = D.street.superseded.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)} (${s.date})`).join('; ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: Holds and Adds at ₹465-625, all on P/E at 35-42x; nobody is valuing Dabur where it trades`,
  blocks: [
    { p: `Eleven notes were standing on ${ASOF_TXT}. After Q1FY27 (29-31 Jul-2026): **Anand Rathi** Buy ₹550 (42x FY28E EPS of ₹13.2), **Axis Direct** Buy ₹515, **Nomura** Buy ₹625, **PL** Hold ₹492 (37x FY28E), **JM Financial** Add ₹490, **BOBCAPS** Hold ₹488 (40x Jun-28E), **MNCL** Accumulate ₹485 (36x FY28E, initiation), **Equirus** Add ₹474 (36x), **Emkay** Add ₹470 (35x Jun-28E) and **HDFC Securities** Add ₹465 (a 20% discount to the five-year average forward P/E). Before Q1: **Motilal Oswal** Neutral ₹475 (35x Mar-28E, 7-May-2026). The post-Q1 median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} from ₹${n0(price)}; the stock fell ~12% from the results day (₹434) to 30-Sep while targets did not move. The bulls point to share gains, premiumisation, rural resilience and margin delivery despite inflation; the cautious (MOSL, PL, BOBCAPS, Emkay) to a weak execution record, price-led growth, the monsoon and the Middle East. Bloomberg consensus EPS was ₹${CONS.FY27E} / ${CONS.FY28E} for FY27-28E.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(([a, w]) => [rup(a), rup(w)]), source: 'Broker notes, annual reports and filings to 30-Sep-2026' } },
  ],
};

const drRow = s => [shortName(s) + (EXTRA.includes(s) ? ' (not in the set)' : s === 'DABUR' ? ' (the company itself)' : ''), n1(P[s]?.pe), MED5[s] == null ? '–' : n1(MED5[s]), derate[s] == null ? '–' : pc1(derate[s]), n1(P[s]?.evEbitda), MED5EV[s] == null ? '–' : n1(MED5EV[s]), derateEv[s] == null ? '–' : pc1(derateEv[s]), EXTRA.includes(s) ? rup(D.peers.excluded[s]) : s === 'DABUR' ? 'Not used (own de-rating: sensitivity only)' : 'Used'];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; Dabur has de-rated more than the sector, and the house rule pays for that gap`,
  blocks: [
    ...streetBlocks('DABUR', {
      rating,
      streetIntro: `Every broker that discloses a method values Dabur on **P/E**: Anand Rathi 42x FY28E, BOBCAPS 40x Jun-28E, PL 37x FY28E, MNCL and Equirus 36x, Emkay 35x Jun-28E and Motilal Oswal 35x Mar-28E; HDFC Securities applies a 20% discount to the five-year average forward P/E. We use the same method on the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}).`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ourThesis: 'Earnings recover ~10% a year; the sector factor applied to Dabur\'s own history says the de-rating has gone too far',
      streetSource: `Anand Rathi, PL, BOBCAPS (29-Jul-2026), MNCL, Emkay (30-Jul-2026) PDFs or summaries; Axis, JM, Equirus, HDFC Securities, Nomura from press/aggregator summaries (notes not read); Motilal Oswal (7-May-2026). Superseded: ${sup}. n.d. = not disclosed`,
      derivationIntro: `We start from Dabur's own one-year-forward P/E since Apr-2021 (house forwardMedian, reported EPS: the only exceptional item inside the forward window, FY26's ₹15.05 cr labour-code charge, is 0.8% of profit, and the FY22 Hobi impairment falls outside it), apply the FMCG sector factor set for Dabur in PLAYBOOK §7c (${SET_FACTOR}%: the other ten names in the eleven-company set) and round to the nearest half-turn. Dabur's own de-rating, the post-de-rating window and growth views are sensitivities, not in the base (§7c; breaks in a stock's own valuation history are left for the house method review).`,
      derivation: [
        ['1. Its own history', `Forward P/E every 5th week since Apr-2021 (${HX.n} points): **${n1(HX.med)}x** (25th-75th percentile ${n1(HX.p25)}-${n1(HX.p75)}x; range ${n1(HX.min)}-${n1(HX.max)}x). On EPS before exceptional items: ${n1(HXB.med)}x (same). No trough years: forward EPS never fell below ${Math.round(Math.min(...troughCheck.map(t => t.ratio)) * 100)}% of its prior three-year peak. By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}: the multiple has fallen steadily since FY25`, `Starting point: ${n1(HX.med)}x`],
        ['2. Sector factor', `The other ten FMCG-set names' trailing P/E at the ${ASOF_TXT} close vs their five-year medians (table below): median **${SET_FACTOR}%** (PLAYBOOK §7c; our reproduction ${pc2(sectorCalc)}). Dabur itself is ${pc1(ownDr)} on the same measure`, `${n1(HX.med)}x × ${k.toFixed(3)} = ${n1(derived)}x → **${MULT.base}x**`],
        ['3. Growth', `EPS grew only ${n1(epsCagrHist)}% a year FY21-26 (before exceptional items); we forecast ${n1(epsCagrFwd)}% a year FY26-29E. The ~53x median was paid for growth that never came; that is the case for a deeper discount than the sector's`, 'Weaker history argues for less; no adjustment in the base (§7c)'],
        ['4. Peers', `Trailing P/E on ${ASOF_TXT}: HUL ${n1(P.HINDUNILVR.pe)}x, Marico ${n1(P.MARICO.pe)}x, Colgate ${n1(P.COLPAL.pe)}x, Godrej Consumer ${n1(P.GODREJCP.pe)}x, Emami ${n1(P.EMAMILTD.pe)}x; Dabur ${n1(P.DABUR.pe)}x`, `${MULT.base}x Sep-28E = ${n1(V.tp / F.eps[1])}x our FY28E: below HUL's and Marico's trailing multiples, above Emami's`],
        ['5. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E) with a 78% payout and ₹9,400 cr of low-yield treasury; cost of equity ${n1(keV)}%`, 'Returns well above the cost of equity, already in the history'],
        ['6. Street', `Anand Rathi 42x, BOBCAPS 40x, PL 37x, MNCL/Equirus 36x, Emkay/MOSL 35x. Our target is ${n1(V.tp / F.eps[1])}x our FY28E EPS (₹${n1(F.eps[1])})`, 'Same method and similar EPS; a slightly higher multiple on a later year'],
      ],
      derivationSource: `Screener.in prices, EPS and P/E history to ${ASOF_TXT}; peersAsOf at the NSE close; broker notes; GAM Research (computed in DABUR.ctx.js)`,
      history: { field: 'eps', from: '2016-04-01', median: FM.median, label: `Median since Apr-2021: ${n1(FM.median)}x`, title: 'Forward P/E on reported EPS since 2016 (house series)', yearStep: 2 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA: Dabur's own trailing EV/EBITDA since Apr-2021 has a median of ${n1(HEV.med)}x on operating EBITDA (Screener's series, which counts other income in EBITDA, ${n1(HEVS.med)}x); times the EV/EBITDA analogue of the sector factor (${SET_FACTOR_EV}%) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} on trailing EBITDA at the target date, ${pc(mv('ev').vsTarget)} vs the target: it agrees. Dabur trades at ${n1(evTtmNow)}x trailing EBITDA today. The DCF (₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target, ${vsCmp(mv('dcf').value)} vs the price) disagrees: at an ${n1(keV)}% cost of equity and 6% terminal growth, the cash flows of a ~9%-growth business are worth about today's price, not the target. The relative methods say Dabur is cheap against its own and its sector's history; the DCF says that history was expensive. Today's forward P/E (${n1(X.peFY28)}x on FY28E, the house's forward year for a September date) is ${pc1(X.fwdNowVsMed)} vs the forward median.`,
    }),
    { exhibit: { type: 'table', title: `The FMCG sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...USED].sort((a, c) => derate[c] - derate[a]).map(drRow), drRow('DABUR'), ...EXTRA.map(drRow),
      { hl: true, cells: ['**Median of the ten used**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Set factors ${SET_FACTOR}% (P/E) and ${SET_FACTOR_EV}% (EV/EBITDA)${FACTOR_DIFF ? '; reproduction differs' : '; reproduction matches'}`] },
    ], source: `Screener.in P/E and EV/EBITDA charts, multiples scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); five-year window Sep-2021 to Sep-2026; PLAYBOOK §7c FMCG set. Reproduced with sector-factor.js --exclude DABUR. P&G Hygiene's move (−63%) looks distorted; without it the median is ${pc1(X.noPghh)}` } },
  ],
  _u: { atOurs },
};

module.exports = { street, valuation };
