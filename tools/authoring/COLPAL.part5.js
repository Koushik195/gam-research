// Colgate-Palmolive (India) report, part 5: street view and valuation (P/E primary on the street's method; multiple = own forward
// median since Apr-2021 on EPS before one-offs x the FMCG sector factor; EV/EBITDA and DCF cross-checks). Sensitivities,
// scenarios, DCF detail and risks: part5b.
const X = require('./COLPAL.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, n0, n1, n2, pc, pc1, pc2, rup, ASOF_TXT, price, mv, FM, HX, HR, FWDFY, troughCheck, P, MED5, MED5EV, derate, derateEv, USED, EXTRA, sectorCalc, sectorEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, k, ownDr, shortName,
  MULT, derived, epsSep, epsCagrHist, epsCagrFwd, keV, HEV, HEVS, EVM, evTtmNow, rating, ST, medTp, CONS, shortDate, epsEx } = X;
const vsCmp = v => pc((v / price - 1) * 100);
const sup = D.street.superseded.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)} (${s.date})`).join('; ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: eight notes from Reduce ₹2,050 to Buy ₹2,570, all above today\'s price; every disclosed method is P/E at 35-40x`,
  blocks: [
    { p: `Eight notes were standing on ${ASOF_TXT}. After Q1FY27 (28-30 Jul-2026): **Motilal Oswal** Buy ₹2,500 (40x, printed as Mar-27E EPS), **Axis Direct** Buy ₹2,570, **DRChoksey** Accumulate ₹2,398, **MNCL** Accumulate ₹2,380 (initiation, 40x FY28E), **ICICI Securities** Hold ₹2,250, **PL** Hold ₹2,242 (38x Mar-28E) and **Emkay** Reduce ₹2,050 (35x Jun-28E). After the Investor Day: **CLSA** Hold ₹2,024 (18-Aug, estimates cut for higher advertising); PL and MOFSL reiterated on 17-Aug. The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} from ₹${n0(price)}: the stock fell ~19% from the results day (₹2,166) to 30-Sep while targets did not move. The bulls point to volume recovery, premiumisation and e-commerce; the cautious to advertising-led margin pressure, competition (larger FMCG and D2C brands), a weak two-year volume record and El Nino. Median broker EPS: ₹${CONS.FY27E} / ${CONS.FY28E} for FY27-28E.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(([a, w]) => [rup(a), rup(w)]), source: 'Broker notes, annual reports and filings to 30-Sep-2026' } },
  ],
};

const drRow = s => [shortName(s) + (EXTRA.includes(s) ? ' (not in the set)' : s === 'COLPAL' ? ' (the company itself)' : ''), n1(P[s]?.pe), MED5[s] == null ? '–' : n1(MED5[s]), derate[s] == null ? '–' : pc1(derate[s]), n1(P[s]?.evEbitda), MED5EV[s] == null ? '–' : n1(MED5EV[s]), derateEv[s] == null ? '–' : pc1(derateEv[s]), EXTRA.includes(s) ? rup(D.peers.excluded[s]) : s === 'COLPAL' ? 'Not used (own de-rating: sensitivity only)' : 'Used'];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; Colgate has de-rated less than its sector, and the rule gives it no credit for that`,
  blocks: [
    ...streetBlocks('COLPAL', {
      rating,
      streetIntro: `Every broker that discloses a method values Colgate on **P/E**: Motilal Oswal and MNCL 40x, PL 38x Mar-28E, Emkay 35x Jun-28E. Axis, ICICI Securities, DRChoksey and CLSA do not disclose a method in what we could read. We use the same method on the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}).`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis).split('. Note:')[0]]),
      ourThesis: 'Volume is back but bought with advertising; the sector factor applied to Colgate\'s own history gives a multiple below today\'s',
      streetSource: `MOFSL, PL, Emkay, MNCL Q1FY27 notes (29-Jul-2026, PDFs read); Axis, ICICI Securities, DRChoksey from the Trendlyne listing (notes not read); CLSA from a press report (18-Aug-2026). Superseded: ${sup}. n.d. = not disclosed. MOFSL's printed basis (Mar-27E) does not reconcile with its EPS; 40x its FY28E EPS is ₹2,448`,
      derivationIntro: `We start from Colgate's own one-year-forward P/E since Apr-2021 on EPS before one-offs (severance and labour-code charges, and interest on income-tax refunds, after tax; the reported-EPS median is the same ${n1(HR.med)}x), apply the FMCG sector factor set for Colgate in PLAYBOOK §7c (${SET_FACTOR}%: the other ten names in the eleven-company set) and round to the nearest half-turn. Colgate's own smaller de-rating, the post-de-rating window and growth views are sensitivities, not in the base (§7c; breaks in a stock's own valuation history are left for the house method review).`,
      derivation: [
        ['1. Its own history', `Forward P/E every 5th week since Apr-2021 (${HX.n} points): **${n1(HX.med)}x** (25th-75th percentile ${n1(HX.p25)}-${n1(HX.p75)}x; range ${n1(HX.min)}-${n1(HX.max)}x). On reported EPS: ${n1(HR.med)}x (house forwardMedian). No trough years: forward EPS never fell below ${Math.round(Math.min(...troughCheck.map(t => t.ratio)) * 100)}% of its prior three-year peak. By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}; the FY26 bucket is the 2024 peak`, `Starting point: ${n1(HX.med)}x`],
        ['2. Sector factor', `The other ten FMCG-set names' trailing P/E at the ${ASOF_TXT} close vs their five-year medians (table below): median **${SET_FACTOR}%** (PLAYBOOK §7c; our reproduction ${pc2(sectorCalc)}). Colgate itself is ${pc1(ownDr)} on the same measure`, `${n1(HX.med)}x × ${k.toFixed(4)} = ${n1(derived)}x → **${MULT.base}x**`],
        ['3. Growth', `EPS before one-offs grew ${n1(epsCagrHist)}% a year FY21-26; we forecast ${n1(epsCagrFwd)}% a year FY26-29E, with revenue ~8-10% a year. A ~41x median was paid for a 5% grower with an 80%+ ROE`, 'No adjustment in the base (§7c)'],
        ['4. Peers', `Trailing P/E on ${ASOF_TXT}: HUL ${n1(P.HINDUNILVR.pe)}x, Dabur ${n1(P.DABUR.pe)}x, Marico ${n1(P.MARICO.pe)}x, Godrej Consumer ${n1(P.GODREJCP.pe)}x, Gillette ${n1(P.GILLETTE.pe)}x, P&G Hygiene ${n1(P.PGHH.pe)}x; Colgate ${n1(P.COLPAL.pe)}x`, `${MULT.base}x Sep-28E = ${n1(V.tp / F.eps[1])}x our FY28E (a forward multiple): below every HPC peer\'s trailing P/E except P&G Hygiene\'s`],
        ['5. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E) on a ~100% payout; cost of equity ${n1(keV)}%`, 'Returns far above the cost of equity, already in the history'],
        ['6. Street', `MOFSL/MNCL 40x, PL 38x, Emkay 35x. Our target is ${n1(V.tp / F.eps[1])}x our FY28E EPS (₹${n1(F.eps[1])})`, 'Same method; a lower multiple and lower EPS'],
      ],
      derivationSource: `Screener.in prices, EPS and P/E history to ${ASOF_TXT}; AR FY24/FY26 (one-offs); peersAsOf at the NSE close; broker notes; GAM Research (computed in COLPAL.ctx.js)`,
      history: { field: 'eps', from: '2016-04-01', median: FM.median, label: `Median since Apr-2021: ${n1(FM.median)}x`, title: 'Forward P/E on reported EPS since 2016 (house series)', yearStep: 2 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA: Colgate's own trailing EV/EBITDA since Apr-2021 has a median of ${n1(HEV.med)}x (Screener's series ${n1(HEVS.med)}x); times the EV/EBITDA analogue of the sector factor (${SET_FACTOR_EV}%) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} on trailing EBITDA at the target date, ${pc(mv('ev').vsTarget)} vs the target. Colgate trades at ${n1(evTtmNow)}x trailing EBITDA today. The DCF (₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target, ${vsCmp(mv('dcf').value)} vs the price) is lower still: at an ${n1(keV)}% cost of equity and 6% terminal growth, the cash flows of an ~8%-growth business with a ~30% margin are worth less than today's price. All three methods sit at or below the share price; none supports the street's ₹2,000-2,600 range without assuming the 2021-24 multiples come back. Today's forward P/E (${n1(X.peFY28)}x on FY28E, the house's forward year for a September date) is ${pc1(X.fwdNowVsMed)} vs the forward median.`,
    }),
    { exhibit: { type: 'table', title: `The FMCG sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...USED].sort((a, c) => derate[c] - derate[a]).map(drRow), drRow('COLPAL'), ...EXTRA.map(drRow),
      { hl: true, cells: ['**Median of the ten used**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Set factors ${SET_FACTOR}% (P/E) and ${SET_FACTOR_EV}% (EV/EBITDA)${FACTOR_DIFF ? '; reproduction differs' : '; reproduction matches'}`] },
    ], source: `Screener.in P/E and EV/EBITDA charts, multiples scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); five-year window Sep-2021 to Sep-2026; PLAYBOOK §7c FMCG set. Reproduced with sector-factor.js --exclude COLPAL. P&G Hygiene's move (−63%) looks distorted; without it the median is ${pc1(X.noPghh)}` } },
  ],
  _u: { epsEx, n2 },
};

module.exports = { street, valuation };
