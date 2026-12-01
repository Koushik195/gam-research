// HUL report, part 5: street view and valuation (P/E primary on the street's method; multiple = own forward median since
// Apr-2021 on a consistent ex-ice-cream basis x the FMCG sector factor excluding HUL; EV/EBITDA and DCF cross-checks;
// sensitivities; scenarios; DCF detail).
const X = require('./HINDUNILVR.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, SC, n0, n1, pc, pc1, pc2, rup, ASOF_TXT, price, mv, FM, HB, HBW, HSCR, HACT, HRA, FWDFY, troughRows, peFY28, peSep28, peTtm, fwdNowVsMed, medI,
  P, MED5, MED5EV, derate, derateEv, SET, EXCL, sectorCalc, sectorEv, sectorAll, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, FACTOR_DIFF_EV, k, kev, ownDr, ownDrScr, LARGE, sectorLarge, shortName,
  MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, fwdGrowthWin, keV, roeSus, gSus, justPe, SENS, HEV, HEVS, EVM, evTtmNow, PXADJ, C,
  rating, ST, mosl, withTp, medTp, peStreet, CONS, fcfYield, shortDate, atOurs, debtLike, debtLikePs } = X;
const r10 = v => Math.round(v / 10) * 10;
const vsCmp = v => pc((v / price - 1) * 100);
const minRatio = Math.min(...troughRows.map(t => t.baseRatio));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${withTp.length} targets from ₹${n0(Math.min(...withTp.map(s => s.tp)))} to ₹${n0(Math.max(...withTp.map(s => s.tp)))} (median ₹${n0(medTp)}); five of the six houses that disclose a method use P/E`,
  blocks: [
    { p: `HUL is one of the most widely covered stocks in India. After Q1FY27 (28-Jul-2026) and the investor day (4-Sep-2026), the notes standing on ${ASOF_TXT} are mostly positive but cautious on price: **Motilal Oswal** Buy ₹${n0(mosl.tp)} (40x Sep-28E, cut from ₹${n0(mosl.prevTp)} after the investor day); **JM Financial** upgraded to Buy, ₹2,425 (45x Jun-28E), arguing inflation helps HUL take share from regional players; **BOB Capital** Buy ₹2,549 (50x Jun-28E); **Emkay** Add ₹2,350 (43x Jun-28E); **ICICI Direct** Hold ₹2,195 (41x FY28E); **Prabhudas Lilladher** Accumulate ₹2,320 (DCF). Press round-ups after the investor day add Nomura (Buy ₹2,450), UBS (Buy ₹2,700), JPMorgan (Overweight ₹2,425), Antique (Buy ₹2,214), Investec (Hold ₹2,210) and CLSA (Hold ₹1,804), without methods. The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above ₹${n0(price)}. Bloomberg consensus EPS (Jul-2026) was ₹${CONS.FY27E} for FY27E and ₹${CONS.FY28E} for FY28E. The debate: is the volume revival durable enough to pay 40-50x for ~9-10% EPS growth?` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(([a, w]) => [rup(a), rup(w)]), source: 'Broker notes, call transcripts and press reports to 30-Sep-2026' } },
  ],
};

const drRow = s => [shortName(s) + (EXCL.includes(s) ? ' (excluded)' : s === 'HINDUNILVR' ? ' (the company itself)' : ''), n1(P[s].pe), n1(MED5[s]), derate[s] == null ? '–' : pc1(derate[s]), n1(P[s].evEbitda), n1(MED5EV[s]), derateEv[s] == null ? '–' : pc1(derateEv[s]), EXCL.includes(s) ? rup(D.peers.excluded[s]) : s === 'HINDUNILVR' ? 'Excluded from its own factor (§7c); own move is a sensitivity only' : 'Used'];
const SR = [
  [`House forwardMedian (Screener's rescaled prices, reported EPS incl. the FY26 demerger gain) × factor`, `${SENS.house}x (${n1(FM.median)}x)`, 'FY26 reported EPS (₹64.0) is 46% above earnings before one-offs; prices before Dec-2025 are scaled by 0.957'],
  ['EPS before one-offs on Screener prices as published (no ex-ice-cream correction) × factor', `${SENS.scr}x (${n1(HSCR.med)}x)`, 'Screener\'s rescaling (4.3%) is larger than the ice-cream value (1.55%)'],
  ['EPS before one-offs on actual traded prices (incl. ice cream) × factor', `${SENS.act}x (${n1(HACT.med)}x)`, 'Pre-demerger prices included a business our forecasts exclude'],
  ['Reported EPS on consistent prices × factor', `${SENS.repAll}x (${n1(HRA.med)}x)`, 'Exceptional items are material (A18 batch practice)'],
  ['All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HBW.med)}x)`, 'House function samples every 5th week'],
  ['No sector factor (own median only)', `${SENS.noFactor}x`, 'House rule applies the sector factor'],
  [`HUL's own move: forward P/E now vs its median (${pc1(ownDr)})`, `${SENS.own}x`, 'Sector factor only, no own de-rating (§7c)'],
  [`HUL's own move on Screener's trailing series (${pc1(ownDrScr)})`, `${SENS.ownScr}x`, 'Same; and Screener\'s trailing EPS mixes in one-offs'],
  [`Midpoint of sector (${SET_FACTOR}%) and own (${pc1(ownDrScr)})`, `${SENS.mid}x`, 'No blending (§7c)'],
  [`All 11 set names incl. HUL (${pc1(sectorAll)})`, `${SENS.all11}x`, 'The set excludes the company itself (§7c)'],
  [`Five largest set names (${LARGE.map(shortName).join(', ')}: ${pc1(sectorLarge)})`, `${SENS.large}x`, 'Hand-picked sub-set (§7c)'],
  [`Returns-based (Gordon: ROE ${n1(roeSus)}%, g ${gSus}%, Ke ${n1(keV)}%)`, `${SENS.gordon}x`, 'No returns adjustment in the base (§7c); shows how much growth the market capitalises'],
];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}} ({{dcf.upside|chg}}); the sector de-rating takes HUL's 55x history down to 39x, and the DCF says even that is generous`,
  blocks: [
    ...streetBlocks('HINDUNILVR', {
      rating,
      streetIntro: `Five of the six houses that disclose a method value HUL on **P/E** (40-50x, on Sep-28E, Jun-28E or FY28E EPS); only Prabhudas Lilladher uses a DCF. We use the same method on the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}). The multiple is derived, not picked: HUL's own forward P/E history since Apr-2021 on a basis consistent across the ice-cream demerger, times the FMCG sector factor set in PLAYBOOK §7c.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple && s.method === 'P/E' ? s.multiple : (s.method === 'DCF' ? '–' : '–'), s.on || '–', rup(s.thesis)]),
      ourThesis: 'Volume revival is real but young; ~9% EPS growth; sector de-rating applies',
      streetSource: 'Motilal Oswal (6-Sep-2026, DSIJ summary; Business Today 7-Sep-2026); JM Financial, BOB Capital, Prabhudas Lilladher (28-Jul-2026, PDFs); Emkay (30-Jul-2026); ICICI Direct (29-Jul-2026, DSIJ summary); Nomura, UBS, JPMorgan, Antique, Investec, CLSA (Business Today, 7-Sep-2026). n.d. = not disclosed',
      derivationIntro: `We start from HUL's own one-year-forward P/E since Apr-2021, on prices restated to exclude ice cream before the 5-Dec-2025 record date and on EPS before exceptional items; apply the FMCG sector factor for HUL (the median of the ten other set names, ${SET_FACTOR}%); and round to the nearest half-turn. HUL's own de-rating, its growth and its returns are sensitivities, not part of the base (§7c).`,
      derivation: [
        ['1. Its own history', `Every 5th weekly close since Apr-2021 (${HB.n} points), ex-ice-cream price ÷ next full year's EPS before one-offs: median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). No trough years (forward EPS never below ${Math.round(minRatio * 100)}% of its prior three-year peak). Price basis: Screener rescales pre-Dec-2025 prices by 0.957 (checked against NSE closes); we use actual closes × 0.9845 (the special pre-open session valued ice cream at ₹38.15 a share), i.e. Screener × ${PXADJ.toFixed(4)}. By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}`, `Starting point: ${n1(HB.med)}x`],
        ['2. Sector factor', `Median of the ten other FMCG-set names' trailing P/E at the ${ASOF_TXT} close vs their five-year medians (table below): **${SET_FACTOR}%** (PLAYBOOK §7c, HUL excluded; our reproduction ${pc2(sectorCalc)}). The whole sector trades far below its history`, `${n1(HB.med)}x × ${k.toFixed(4)} = ${n1(derived)}x → **${MULT.base}x**`],
        ['3. Growth', `EPS before one-offs grew ${n1(epsCagrHist)}% a year FY21-26 and the forward years in the window (FY23-28E) only ${n1(fwdGrowthWin)}% a year: the 55x median was paid for low growth and safety. We forecast ${n1(epsCagrFwd)}% a year FY26-29E`, 'Faster growth than the window, but no growth uplift in the base (§7c)'],
        ['4. Peers', `Trailing P/E on ${ASOF_TXT}: Britannia ${n1(P.BRITANNIA.pe)}x, Tata Consumer ${n1(P.TATACONSUM.pe)}x, Marico ${n1(P.MARICO.pe)}x, Godrej Consumer ${n1(P.GODREJCP.pe)}x, Dabur ${n1(P.DABUR.pe)}x, Colgate ${n1(P.COLPAL.pe)}x, Nestle India ${n1(P.NESTLEIND.pe)}x, ITC ${n1(P.ITC.pe)}x; HUL ${n1(peTtm)}x on trailing EPS before one-offs`, `${MULT.base}x Sep-28E = ${n1(V.tp / F.eps[1])}x our FY28E: in line with Britannia and Godrej Consumer, below Nestle and Colgate`],
        ['5. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E; book inflated by ₹49,000 cr of brands and goodwill); cost of equity ${n1(keV)}%. A Gordon-growth P/E at ${n1(roeSus)}% ROE and ${gSus}% growth is ~${n1(justPe)}x`, 'Far below the market\'s history: sensitivity only'],
        ['6. Street', `Motilal Oswal 40x Sep-28E, JM 45x Jun-28E, Emkay 43x Jun-28E, ICICI Direct 41x FY28E, BOB 50x Jun-28E. Our target is ${n1(V.tp / F.eps[1])}x our FY28E EPS (₹${n1(F.eps[1])})`, 'Same method; multiple at the low end of the street'],
      ],
      derivationSource: 'Screener.in prices; NSE bhavcopies; HUL annual reports (EPS before exceptional items); peersAsOf at the NSE close; broker notes; GAM Research (computed in HINDUNILVR.ctx.js)',
      history: { field: 'eps', from: '2021-04-01', median: FM.median, label: `House median (Screener prices, reported EPS): ${n1(FM.median)}x`, title: 'House series: forward P/E on Screener prices and reported EPS (FY26 incl. the demerger gain)', yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA: HUL's own trailing EV/EBITDA since Apr-2021 (same ex-ice-cream price basis, less net cash) has a median of ${n1(HEV.med)}x (Screener's series ${n1(HEVS.med)}x); times the FMCG EV/EBITDA factor (${SET_FACTOR_EV}%) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} on trailing EBITDA at the target date, ${pc(mv('ev').vsTarget)} vs the target: it agrees. HUL trades at ${n1(evTtmNow)}x trailing EBITDA today. The DCF (₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target and ${vsCmp(mv('dcf').value)} vs the price) disagrees: at an ${n1(keV)}% cost of equity and 6% terminal growth, cash flows yielding ~${n1(fcfYield)}% do not support today's price. The market (and our multiple) prices HUL as a near-bond-like franchise at a discount rate well below 11%; the de-rated sector multiple already embeds some of that scepticism, the DCF all of it.`,
    }),
    { exhibit: { type: 'table', title: `The sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...SET].sort((a, c) => derate[c] - derate[a]).map(drRow), drRow('HINDUNILVR'), ...EXCL.map(drRow),
      { hl: true, cells: ['**Median of the ten set names (HUL excluded)**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Set factors ${SET_FACTOR}% (P/E) and ${SET_FACTOR_EV}% (EV/EBITDA, cross-check only)${FACTOR_DIFF || FACTOR_DIFF_EV ? '; reproduction differs' : '; reproduction matches'}`] },
    ], source: `Screener.in P/E and EV/EBITDA charts, scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); medians Sep-2021 to Sep-2026 (sector-factor.js method); PLAYBOOK §7c FMCG set` } },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
      ...SR.map(([v, m, why]) => [v, m, n0(val(parseFloat(m))), vsCmp(val(parseFloat(m))), why]),
      ...peStreet.map(s => [`${s.broker}: ${s.multiple} ${s.on} on our EPS`, s.multiple, atOurs(s) ? n0(atOurs(s)) : '–', atOurs(s) ? vsCmp(atOurs(s)) : '–', 'Street multiples are judgement calls, not derived']),
      ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), '0%', 'By construction: the price already assumes it'],
      { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median (consistent basis) × sector factor'] },
    ], source: 'GAM Research (HINDUNILVR.ctx.js)' } },
  ],
};

module.exports = { street, valuation, r10, vsCmp };
