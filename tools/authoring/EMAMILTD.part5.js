// Emami report, part 5: street view and valuation (P/E primary on the street's method and EPS basis; multiple = own forward
// median since Apr-2021 x the FMCG sector factor; EV/EBITDA and DCF cross-checks). Sensitivities, scenarios, DCF detail and
// risks: part5b.
const X = require('./EMAMILTD.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, n0, n1, pc, pc1, pc2, rup, ASOF_TXT, price, mv, FM, HX, FWDFY, troughCheck, P, MED5, MED5EV, derate, derateEv, USED, EXTRA, sectorCalc, sectorEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, k, ownDr, shortName,
  MULT, derived, epsSep, epsCagrHist, epsCagrFwd, pbtCagrFwd, keV, HEV, EVM, evTtmNow, rating, ST, medTp, shortDate, atOurs, SENS, val, valAdj, noPghh, peFY28, fwdNowVsMed, PATCH, SHARES } = X;
const vsCmp = v => pc((v / price - 1) * 100);
const sup = D.street.superseded.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)} (${s.date}; ${s.note})`).join('; ');
const onTxt = s => (s.on ? `${s.on}${s.basis === 'adjusted' ? ' (adjusted)' : s.basis === 'reported' ? ' (reported)' : ''}` : '–');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: Buys at ₹525-530 and a Hold at ₹443, all on P/E at 20-25x; targets and multiples have been cut all year',
  blocks: [
    { p: `Five notes were standing on ${ASOF_TXT}. After Q1FY27 (4-6 Aug-2026): **HDFC Securities** Buy ₹530 (25x Jun-28E EPS), **Motilal Oswal** Buy ₹525 (25x Mar-28E adjusted EPS), **PL** Hold ₹443 (20x Jun-28E EPS, cut from ₹469) and **Khambatta** Buy ₹475 (note not read). Before Q1: **Emkay** Add ₹440 (5-Jul-2026 preview). The median of the four post-Q1 targets is ₹${n0(medTp)}, ${vsCmp(medTp)} from ₹${n0(price)}. The targets have been falling: Motilal Oswal was at ₹650 on 30x in February 2026 and PL at ₹469 on 24x in May. The bulls point to healthy underlying volume (8%), fast-growing start-ups, pricing that should restore margins and a cheap multiple; the cautious to margin dilution from D2C, seasonality and the tax reset. The three models we could read disagree most on tax: 26% (PL), 21% (Motilal Oswal) and ~15% implied (HDFC Securities) for FY27, against management's 25-26%.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques.map(([a, w]) => [rup(a), rup(w)]), source: 'Broker notes, annual report and filings to 30-Sep-2026' } },
  ],
};

const ALT = [val(SENS.norm), valAdj, val(SENS.post), val(SENS.w12)];
const drRow = s => [shortName(s) + (EXTRA.includes(s) ? ' (not in the set)' : s === 'EMAMILTD' ? ' (the company itself)' : ''), n1(P[s]?.pe), MED5[s] == null ? '–' : n1(MED5[s]), derate[s] == null ? '–' : pc1(derate[s]), n1(P[s]?.evEbitda), MED5EV[s] == null ? '–' : n1(MED5EV[s]), derateEv[s] == null ? '–' : pc1(derateEv[s]), EXTRA.includes(s) ? rup(D.peers.excluded[s]) : s === 'EMAMILTD' ? 'Not used (own de-rating: sensitivity only)' : 'Used'];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E reported EPS gives {{dcf.tp|inr}}; other EPS bases and windows give ₹${n0(Math.min(...ALT))}-${n0(Math.max(...ALT))}, which is the real debate`,
  blocks: [
    ...streetBlocks('EMAMILTD', {
      rating,
      streetIntro: `Every broker that discloses a method values Emami on **P/E**: HDFC Securities 25x Jun-28E and PL 20x Jun-28E on reported EPS, Motilal Oswal 25x Mar-28E on EPS with brand amortisation added back (its adjusted FY28E EPS is ₹20.7). Two of three use reported EPS, so we do too, for the history and for the forecasts alike, and show the adjusted basis as a sensitivity. We apply the multiple to the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}).`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', onTxt(s), rup(s.thesis)]),
      ourThesis: 'A cash-rich niche franchise buying low-margin growth; earnings reset by tax; fair value on the house rule',
      streetSource: `HDFC Securities (5-Aug-2026), Motilal Oswal and PL (4-Aug-2026) PDFs; Khambatta from a Trendlyne listing (note not read); Emkay from its 5-Jul-2026 sector preview. "At our EPS" applies each broker's multiple to our reported EPS for its year. Superseded: ${sup}. n.d. = not disclosed`,
      derivationIntro: `We start from Emami's own one-year-forward P/E since Apr-2021 (house forwardMedian on reported EPS; exceptional items inside the forward window are ~1% of profit), apply the FMCG sector factor set for Emami in PLAYBOOK §7c (${pc2(SET_FACTOR)}: the other ten names in the eleven-company set) and round to the nearest half-turn. One thing makes this history unusual: the forward years FY23-26 were taxed at 6-10% and FY27E-28E at ~26%. That is a break in the stock's own history; under the house rule for such breaks we publish on the rule as written and show the post-break window, a tax-normalised history and the adjusted-EPS basis as sensitivity rows (next table).`,
      derivation: [
        ['1. Its own history', `Forward P/E every 5th week since Apr-2021 (${HX.n} points): **${n1(HX.med)}x** (25th-75th percentile ${n1(HX.p25)}-${n1(HX.p75)}x; range ${n1(HX.min)}-${n1(HX.max)}x). No trough years: forward EPS never fell below ${Math.round(Math.min(...troughCheck.map(t => t.ratio)) * 100)}% of its prior three-year peak, even in FY27E. By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}`, `Starting point: ${n1(HX.med)}x`],
        ['2. Sector factor', `The other ten FMCG-set names' trailing P/E at the ${ASOF_TXT} close vs their five-year medians (table below): median **${pc2(SET_FACTOR)}** (PLAYBOOK §7c; our reproduction ${pc2(sectorCalc)}). Emami itself is ${pc1(ownDr)} on the same measure: it has de-rated exactly with the sector`, `${n1(HX.med)}x × ${k.toFixed(4)} = ${n1(derived)}x → **${MULT.base}x**`],
        ['3. Growth', `Reported EPS grew ${n1(epsCagrHist)}% a year FY21-26, almost all from falling amortisation and tax (EBITDA +1.8% a year). We forecast pre-tax profit +${n1(pbtCagrFwd)}% a year FY26-29E but EPS only +${n1(epsCagrFwd)}% a year because of tax`, 'Weak operating growth argues for less; no adjustment in the base (§7c)'],
        ['4. Peers', `Trailing P/E on ${ASOF_TXT}: Dabur ${n1(P.DABUR.pe)}x, Marico ${n1(P.MARICO.pe)}x, Hindustan Unilever ${n1(P.HINDUNILVR.pe)}x, Colgate ${n1(P.COLPAL.pe)}x, ITC ${n1(P.ITC.pe)}x; Emami ${n1(P.EMAMILTD.pe)}x on earnings taxed at ~8%`, `${MULT.base}x Sep-28E = ${n1(V.tp / F.eps[1])}x our FY28E: a 35-60% discount to Dabur, HUL and Marico (about 44% on five-year medians)`],
        ['5. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E) after tax normalises, on almost no fixed capital; cost of equity ${n1(keV)}%`, 'Returns well above the cost of equity, already in the history'],
        ['6. Street', `HDFC Securities 25x Jun-28E, Motilal Oswal 25x Mar-28E (adjusted), PL 20x Jun-28E. Our target is ${n1(V.tp / F.eps[1])}x our FY28E EPS (₹${n1(F.eps[1])})`, 'Same method; our multiple sits inside the street\'s 20-25x, on lower EPS'],
      ],
      derivationSource: `Screener.in prices, EPS and P/E history to ${ASOF_TXT}; peersAsOf at the NSE close; broker notes; GAM Research (computed in EMAMILTD.ctx.js)`,
      history: { field: 'eps', from: '2016-04-01', median: FM.median, label: `Median since Apr-2021: ${n1(FM.median)}x`, title: 'Forward P/E on reported EPS since 2016 (house series)', yearStep: 2 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA is before tax, so it does not care about the tax reset: Screener's trailing EV/EBITDA for Emami since Apr-2021 has a median of ${n1(HEV.med)}x; times the EV/EBITDA analogue of the sector factor (${pc1(SET_FACTOR_EV)}) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} on trailing EBITDA at the target date plus net treasury, ${pc(mv('ev').vsTarget)} vs the target: it agrees. Emami trades at ${n1(evTtmNow)}x trailing EBITDA today. The DCF (₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target, ${vsCmp(mv('dcf').value)} vs the price) is higher because it counts what reported EPS leaves out: ~₹${n0(F.dep[1] - F.capex[1])} cr a year of depreciation and amortisation above capex, and the MAT credit (₹${n1(PATCH.MAT_PV / SHARES)} a share at present value). It also assumes the start-ups reach a 6%+ margin and that the cash is not spent on more of them at low returns. Today's forward P/E (${n1(peFY28)}x on FY28E, the house's forward year for a September date) is ${pc1(fwdNowVsMed)} vs the forward median, close to the sector's move.`,
    }),
    { exhibit: { type: 'table', title: `The FMCG sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...USED].sort((a, c) => derate[c] - derate[a]).map(drRow), drRow('EMAMILTD'), ...EXTRA.map(drRow),
      { hl: true, cells: ['**Median of the ten used**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Set factors ${pc2(SET_FACTOR)} (P/E) and ${pc1(SET_FACTOR_EV)} (EV/EBITDA)${FACTOR_DIFF ? '; reproduction differs' : '; reproduction matches'}`] },
    ], source: `Screener.in P/E and EV/EBITDA charts, multiples scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); five-year window Sep-2021 to Sep-2026; PLAYBOOK §7c FMCG set. Reproduced with sector-factor.js --exclude EMAMILTD. P&G Hygiene's move looks distorted; without it the median is ${pc1(noPghh)}` } },
  ],
  _u: { atOurs, SENS, val, valAdj },
};

module.exports = { street, valuation };
