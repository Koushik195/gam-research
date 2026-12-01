// Tata Consumer report, part 5: street view and valuation (P/E primary on the street's majority method; multiple = own forward
// median since Apr-2021 on a consistent post-rights, reported-EPS-before-exceptional-items basis x the FMCG sector factor
// excluding TATACONSUM; EV/EBITDA and DCF cross-checks; sensitivities).
const X = require('./TATACONSUM.ctx2');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, n0, n1, pc, pc1, pc2, rup, ASOF_TXT, price, mv, FM, HB, HBW, HR, HA, HP, FWDFY, troughRows, peFY28, peSep28, peTtm, POST_FROM, RF,
  P, MED5, MED5EV, derate, derateEv, SET, EXCL, sectorCalc, sectorEv, sectorAll, sectorPost, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, FACTOR_DIFF_EV, k, ownDr, ownDrScr, LARGE, sectorLarge, FOODS, sectorFoods, shortName,
  MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, fwdGrowthWin, keV, roeSus, gSus, justPe, SENS, valAdj, epsSepAdj, HEV, EVM, evTtmNow, AMORT_FWD,
  rating, ST, withTp, medTp, peStreet, CONS, fcfYield, shortDate, atOurs, debtLike, debtLikePs, mosl, idir, bob } = X;
const r10 = v => Math.round(v / 10) * 10;
const vsCmp = v => pc((v / price - 1) * 100);
const minRatio = Math.min(...troughRows.map(t => t.baseRatio));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${withTp.length} dated targets from ₹${n0(Math.min(...withTp.map(s => s.tp)))} to ₹${n0(Math.max(...withTp.map(s => s.tp)))} (median ₹${n0(medTp)}); P/E is the majority method, on two different EPS bases`,
  blocks: [
    { p: `After Q1FY27 (24-Jul-2026) the notes standing on ${ASOF_TXT} are mostly Buys: **Motilal Oswal** Buy ₹${n0(mosl.tp)} (SOTP: India branded 38x FY28E EV/EBITDA, international and non-branded 13x, Starbucks on DCF; reiterated 21-Aug-2026); **ICICI Securities** Buy ₹1,450 (method not seen); **ICICI Direct** Buy ₹${n0(idir.tp)} (56x FY28E adjusted EPS of ₹${idir.eps.FY28E}); **Deven Choksey** Buy ₹1,301; **BOBCAPS** Hold ₹${n0(bob.tp)} (55x Jun-28E reported EPS); **Systematix** Hold (no target; "56x / 48x FY27E / FY28E"). The median dated target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above ₹${n0(price)}: the stock fell 13% after these notes were written, with the sector. Bloomberg consensus EPS (Jul-2026) was ₹${CONS.FY27E} for FY27E and ₹${CONS.FY28E} for FY28E. The debate: how long can the growth businesses compound at ~30%, and how much should a 7% ROE business with 19% EPS growth be worth?` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(([a, w]) => [rup(a), rup(w)]), source: 'Broker notes, call transcripts and filings to 30-Sep-2026' } },
  ],
};

const drRow = s => [shortName(s) + (EXCL.includes(s) ? ' (excluded)' : s === 'TATACONSUM' ? ' (the company itself)' : ''), n1(P[s].pe), n1(MED5[s]), derate[s] == null ? '–' : pc1(derate[s]), n1(P[s].evEbitda), n1(MED5EV[s]), derateEv[s] == null ? '–' : pc1(derateEv[s]), EXCL.includes(s) ? rup(D.peers.excluded[s]) : s === 'TATACONSUM' ? 'Excluded from its own factor (§7c); own move is a sensitivity only' : 'Used'];
const SR = [
  [`House forwardMedian (Screener prices, Screener reported EPS; pre-rights EPS not restated)`, `${SENS.house}x (${n1(FM.median)}x)`, 'Same result; the rights restatement is only ~1.2% on pre-Aug-2024 years'],
  ['Reported EPS (incl. exceptional items) on the consistent basis', `${SENS.rep}x (${n1(HR.med)}x)`, 'Exceptional items are material (FY23 +10%, FY24 −17% of EPS): base uses EPS before them'],
  ['All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HBW.med)}x)`, 'House function samples every 5th week'],
  [`Since the Capital Foods deal (${POST_FROM.slice(0, 7)}): own median ${n1(HP.med)}x × peers' same-window move (${pc1(sectorPost)})`, `${SENS.post}x`, 'No regime break: the post-deal median equals the full-window median; shown for completeness'],
  ['No sector factor (own median only)', `${SENS.noFactor}x`, 'House rule applies the sector factor'],
  [`Own move: forward P/E now vs its median (${pc1(ownDr)})`, `${SENS.own}x`, 'Sector factor only, no own de-rating (§7c)'],
  [`Own move on Screener's trailing series (${pc1(ownDrScr)})`, `${SENS.ownScr}x`, 'Same'],
  [`Midpoint of sector (${pc2(SET_FACTOR)}) and own (${pc1(ownDrScr)})`, `${SENS.mid}x`, 'No blending (§7c)'],
  [`All 11 set names incl. Tata Consumer (${pc1(sectorAll)})`, `${SENS.all11}x`, 'The set excludes the company itself (§7c)'],
  [`Five largest set names (${LARGE.map(shortName).join(', ')}: ${pc1(sectorLarge)})`, `${SENS.large}x`, 'Hand-picked sub-set (§7c)'],
  [`Food-and-beverage names (${FOODS.map(shortName).join(', ')}: ${pc1(sectorFoods)})`, `${SENS.foods}x`, 'Hand-picked sub-set (§7c)'],
  [`Returns-based (Gordon: ROE ${n1(roeSus)}%, g ${gSus}%, Ke ${n1(keV)}%)`, `${SENS.gordon}x`, 'ROE is depressed by ₹19,000 cr of goodwill and brands: shows how much the market pays for growth, not a fair value'],
];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): the sector de-rating takes Tata Consumer's ${n1(HB.med)}x history down to ${MULT.base}x; a fair price for the growth, not a bargain`,
  blocks: [
    ...streetBlocks('TATACONSUM', {
      rating,
      streetIntro: `Of the dated notes that disclose a method, BOBCAPS and ICICI Direct use **P/E** (55-56x on Jun-28E or FY28E EPS) and Systematix quotes P/E; only Motilal Oswal uses a SOTP (on segment EV/EBITDA). We use P/E on the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}). The street splits on the EPS basis: BOBCAPS uses reported EPS, ICICI Direct adds back Capital Foods/Organic India brand amortisation. We use **reported EPS before exceptional items** in the multiple's history and in the target, so both sides of the multiplication are on one basis.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method === 'P/E' && /adjusted/.test(s.on || '') ? 'P/E (adjusted EPS)' : (s.method || 'n.d.'), s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ourThesis: 'Growth businesses drive ~19% EPS growth; sector de-rating applies',
      streetSource: 'BOBCAPS (26-Jul-2026) and ICICI Direct (27-Jul-2026) PDFs; Motilal Oswal (DSIJ summary of 25-Jul-2026 note; goodreturns 24-Aug-2026); ICICI Securities (Business Today, 27-Jul-2026); Deven Choksey (Trendlyne listing); Systematix (goodreturns, 27-Jul-2026). n.d. = not disclosed',
      derivationIntro: `We start from Tata Consumer's own one-year-forward P/E since Apr-2021 on a consistent basis, apply the FMCG sector factor for TATACONSUM (the median of the ten other set names, ${pc2(SET_FACTOR)}), and round to the nearest half-turn. The stock's own de-rating, its growth and its returns are sensitivities, not part of the base (§7c).`,
      derivation: [
        ['1. Its own history', `Every 5th weekly close since Apr-2021 (${HB.n} points), price ÷ next full year's EPS before exceptional items: median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). No trough years (forward EPS never below ${Math.round(minRatio * 100)}% of its prior three-year peak). Basis: Screener prices are adjusted for the rights issue's bonus element (×${RF} before 26-Jul-2024, checked against NSE closes), so FY20-24 EPS are put on the same basis; reported EPS includes brand amortisation, as do our forecasts. By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}`, `Starting point: ${n1(HB.med)}x`],
        ['2. Sector factor', `Median of the ten other FMCG-set names' trailing P/E at the ${ASOF_TXT} close vs their five-year medians (table below): **${pc2(SET_FACTOR)}** (PLAYBOOK §7c, TATACONSUM excluded; our reproduction ${pc2(sectorCalc)})`, `${n1(HB.med)}x × ${k.toFixed(4)} = ${n1(derived)}x → **${MULT.base}x**`],
        ['3. Growth', `EPS before exceptional items grew ${n1(epsCagrHist)}% a year FY22-26; the forward years in the window (FY23-28E) ${n1(fwdGrowthWin)}% a year. We forecast ${n1(epsCagrFwd)}% a year FY26-29E: faster than history, which the market already paid ~${n1(HB.med)}x for`, 'No growth uplift in the base (§7c)'],
        ['4. Peers', `Trailing P/E on ${ASOF_TXT}: Tata Consumer ${n1(P.TATACONSUM.pe)}x (highest in the set), Marico ${n1(P.MARICO.pe)}x, Britannia ${n1(P.BRITANNIA.pe)}x, Godrej Consumer ${n1(P.GODREJCP.pe)}x, HUL ${n1(P.HINDUNILVR.pe)}x, Colgate ${n1(P.COLPAL.pe)}x, Dabur ${n1(P.DABUR.pe)}x, Nestle India ${n1(P.NESTLEIND.pe)}x`, `${MULT.base}x Sep-28E = ${n1(V.tp / F.eps[1])}x our FY28E: still a premium to most staples, justified only by faster growth`],
        ['5. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E), book inflated by goodwill and brands; cost of equity ${n1(keV)}%. A Gordon P/E at ${n1(roeSus)}% ROE and ${gSus}% growth is ~${n1(justPe)}x`, 'Far below any traded multiple: sensitivity only'],
        ['6. Street', `BOBCAPS 55x Jun-28E (reported), ICICI Direct 56x FY28E (adjusted). Our target is ${n1(V.tp / F.eps[1])}x our FY28E EPS (₹${n1(F.eps[1])})`, 'Same method, lower multiple: the street has not applied the sector de-rating'],
      ],
      derivationSource: 'Screener.in prices; NSE bhavcopies (rights factor); Tata Consumer annual reports (EPS, exceptional items); peersAsOf at the NSE close; broker notes; GAM Research (computed in TATACONSUM.ctx.js / ctx2.js)',
      history: { field: 'eps', from: '2021-04-01', median: FM.median, label: `House median (Screener prices, reported EPS): ${n1(FM.median)}x`, title: 'House series: forward P/E on Screener prices and reported EPS', yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA: Screener's trailing EV/EBITDA for Tata Consumer since Apr-2021 has a median of ${n1(HEV.med)}x; times the FMCG EV/EBITDA factor (${pc1(SET_FACTOR_EV)}) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} on trailing EBITDA at the target date plus net cash, ${pc(mv('ev').vsTarget)} vs the target: broadly agrees (it ignores other income and the Starbucks JV). The stock trades at ${n1(evTtmNow)}x trailing EBITDA today. The DCF (₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target and ${vsCmp(mv('dcf').value)} vs the price; ~₹${n0(mv('dcf').value - debtLikePs)} after the ₹${n0(debtLike)} cr of acquisition liabilities) disagrees: at an ${n1(keV)}% cost of equity and 6% terminal growth, free cash flow yielding ~${n1(fcfYield)}% does not support even our target. The market (and our multiple) prices Tata Consumer for growth well beyond our explicit years; the DCF says that bet has little margin for error.`,
    }),
    { exhibit: { type: 'table', title: `The sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...SET].sort((a, c) => derate[c] - derate[a]).map(drRow), drRow('TATACONSUM'), ...EXCL.map(drRow),
      { hl: true, cells: ['**Median of the ten set names (Tata Consumer excluded)**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Set factors ${pc2(SET_FACTOR)} (P/E) and ${pc1(SET_FACTOR_EV)} (EV/EBITDA, cross-check only)${FACTOR_DIFF || FACTOR_DIFF_EV ? '; reproduction differs' : '; reproduction matches'}`] },
    ], source: `Screener.in P/E and EV/EBITDA charts, scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); medians Sep-2021 to Sep-2026 (sector-factor.js method); PLAYBOOK §7c FMCG set` } },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
      ...SR.map(([v, m, why]) => [v, m, n0(val(parseFloat(m))), vsCmp(val(parseFloat(m))), why]),
      [`Amortisation-adjusted basis: median ${n1(HA.med)}x × factor on adjusted Sep-28E EPS ₹${n1(epsSepAdj)}`, `${SENS.adj}x`, n0(valAdj), vsCmp(valAdj), 'The company\'s adjusted EPS; same answer within ~1%, so the basis choice does not drive the target'],
      ...peStreet.map(s => [`${s.broker}: ${s.multiple} ${s.on} on our EPS`, s.multiple, atOurs(s) ? n0(atOurs(s)) : '–', atOurs(s) ? vsCmp(atOurs(s)) : '–', 'Street multiples are judgement calls, not derived']),
      ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), '0%', 'By construction: the price already assumes it'],
      { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median (consistent basis) × sector factor'] },
    ], source: 'GAM Research (TATACONSUM.ctx2.js)' } },
  ],
};

module.exports = { street, valuation, r10, vsCmp };
