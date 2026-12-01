// GCPL report, part 5: street view and valuation (P/E primary on the street's method; multiple = own forward median since
// Apr-2021 on EPS before exceptional items x the FMCG sector factor excluding GCPL; EV/EBITDA and DCF cross-checks;
// sensitivities; DCF detail and scenarios in part5b).
const X = require('./GODREJCP.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, SC, n0, n1, pc, pc1, pc2, rup, ASOF_TXT, price, mv, FM, HB, HBW, HR, H12, FWDFY, troughRows, troughRep, peFY28, peSep28, peTtm, fwdNowVsMed,
  P, MED5, MED5EV, derate, derateEv, derate12, SET, EXCL, sectorCalc, sectorEv, sector12, sectorAll, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, FACTOR_DIFF_EV, k, kev, ownDr, ownDrScr, LARGE, sectorLarge, shortName,
  MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, fwdGrowthWin, keV, roeSus, gSus, justPe, SENS, HEV, HEVS, EVM, evTtmNow,
  rating, ST, withTp, medTp, peStreet, CONS, fcfYield, shortDate, atOurs } = X;
const r10 = v => Math.round(v / 10) * 10;
const vsCmp = v => pc((v / price - 1) * 100);
const minRatio = Math.min(...troughRows.map(t => t.baseRatio));
const tps = withTp.map(s => s.tp);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${withTp.length} targets from ₹${n0(Math.min(...tps))} to ₹${n0(Math.max(...tps))} (median ₹${n0(medTp)}); every house that discloses a method uses P/E, and most cut multiples after the CEO exit`,
  blocks: [
    { p: `After Q1FY27 (7-Aug-2026), the CEO change (10/11-Aug) and the new CEO's first analyst interaction, the notes standing on ${ASOF_TXT} are mostly Buy but on lower multiples: **Motilal Oswal** Buy ₹1,150 (35x Sep-28E, cut from ₹1,300 at 45x Mar-28E); **HDFC Securities** Buy ₹1,100 (37x Sep-27E, a 20% discount to the five-year average); **Emkay** Buy ₹1,250 (43x Sep-28E, multiple cut 10% for the management change); **HSBC** downgraded to Hold, ₹1,120 (40x from 45x); **CLSA** Underperform ₹772 (32x from 37x); **ICICI Securities** Buy ₹1,300; **Citi** Buy ₹1,350; **Jefferies** Buy ₹1,400; **JM Financial** Buy ₹1,250 (45x FY28E, its pre-results note of 3-Jul). Press reports add Nuvama (Buy ₹1,505), Macquarie (Outperform ₹1,250) and Morgan Stanley (Equal-weight ₹1,109) without methods or dates. The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above ₹${n0(price)}. Bloomberg consensus EPS (HSIE, 3-Sep) is ₹${CONS.FY27E} / ${CONS.FY28E} / ${CONS.FY29E} for FY27-29E. The debate: is the volume revival plus a new CEO worth paying 35-45x for ~15% EPS growth, or is GCPL a five-year under-performer with more costs coming?` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(([a, w]) => [rup(a), rup(w)]), source: 'Broker notes, call transcripts and press reports to 30-Sep-2026' } },
  ],
};

const drRow = s => [shortName(s) + (EXCL.includes(s) ? ' (excluded)' : s === 'GODREJCP' ? ' (the company itself)' : ''), n1(P[s].pe), n1(MED5[s]), derate[s] == null ? '–' : pc1(derate[s]), n1(P[s].evEbitda), n1(MED5EV[s]), derateEv[s] == null ? '–' : pc1(derateEv[s]), EXCL.includes(s) ? rup(D.peers.excluded[s]) : s === 'GODREJCP' ? 'Excluded from its own factor (§7c); own move is a sensitivity only' : 'Used'];
const SR = [
  [`Reported EPS (house forwardMedian; FY24 loss year has no P/E and drops out) × factor`, `${SENS.house}x (${n1(FM.median)}x)`, 'FY24 reported EPS (−₹5.5) is distorted by ₹2,477 cr of exceptional items; the base uses EPS before them'],
  ['All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HBW.med)}x)`, 'House function samples every 5th week'],
  [`Last 12 months only (since 1-Oct-2025: own median ${n1(H12.med)}x × the set's 12-month move ${pc1(sector12)})`, `${SENS.win12}x`, 'No structural break in GCPL\'s earnings; the five-year window governs (same-window pairing shown for completeness)'],
  ['No sector factor (own median only)', `${SENS.noFactor}x`, 'House rule applies the sector factor'],
  [`GCPL's own move: forward P/E now vs its median (${pc1(ownDr)})`, `${SENS.own}x`, 'Sector factor only, no own de-rating (§7c)'],
  [`GCPL's own move on Screener's trailing series (${pc1(ownDrScr)})`, `${SENS.ownScr}x`, 'Same'],
  [`Midpoint of sector (${pc1(SET_FACTOR)}) and own (${pc1(ownDrScr)})`, `${SENS.mid}x`, 'No blending (§7c)'],
  [`All 11 set names incl. GCPL (${pc1(sectorAll)})`, `${SENS.all11}x`, 'The set excludes the company itself (§7c)'],
  [`Five largest set names (${LARGE.map(shortName).join(', ')}: ${pc1(sectorLarge)})`, `${SENS.large}x`, 'Hand-picked sub-set (§7c)'],
  [`Returns-based (Gordon: ROE ${n1(roeSus)}%, g ${gSus}%, Ke ${n1(keV)}%)`, `${SENS.gordon}x`, 'No returns adjustment in the base (§7c); shows how much growth the market capitalises'],
];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}} ({{dcf.upside|chg}}); the stock has de-rated more than its sector, but the DCF says the price is still not cheap on cash flows`,
  blocks: [
    ...streetBlocks('GODREJCP', {
      rating,
      streetIntro: `Every house that discloses a method values GCPL on **P/E** (32-45x, on Sep-27E, Sep-28E, Mar-28E or FY28E EPS). We use the same method on the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}). The multiple is derived, not picked: GCPL's own forward P/E history since Apr-2021 on EPS before exceptional items, times the FMCG sector factor set in PLAYBOOK §7c.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ourThesis: 'Volume revival real; margins and leadership in transition; ~12% EPS growth; sector de-rating applies',
      streetSource: 'Motilal Oswal (2-Sep-2026, DSIJ summary); HDFC Securities (3-Sep-2026, PDF); Emkay (31-Aug-2026, summary); HSBC, CLSA, Citi (12-Aug-2026, Equentis); ICICI Securities (8-Aug-2026, Trendlyne); JM Financial (3-Jul-2026, PDF); Jefferies (Aug-2026, press). n.d. = not disclosed',
      derivationIntro: `We start from GCPL's own one-year-forward P/E since Apr-2021 on EPS before exceptional items; apply the FMCG sector factor for GCPL (the median of the ten other set names, ${SET_FACTOR}%); and round to the nearest half-turn. GCPL's own de-rating, its growth and its returns are sensitivities, not part of the base (§7c).`,
      derivation: [
        ['1. Its own history', `Every 5th weekly close since Apr-2021 (${HB.n} points), price ÷ next full year's EPS before exceptional items: median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). No trough years on this basis (forward EPS never below ${Math.round(minRatio * 100)}% of its prior three-year peak); on reported EPS FY24 is a trough (${troughRep.join(', ') || 'none'}). By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}`, `Starting point: ${n1(HB.med)}x`],
        ['2. Sector factor', `Median of the ten other FMCG-set names' trailing P/E at the ${ASOF_TXT} close vs their five-year medians (table below): **${SET_FACTOR}%** (PLAYBOOK §7c, GCPL excluded; our reproduction ${pc2(sectorCalc)})`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(derived)}x → **${MULT.base}x**`],
        ['3. Growth', `EPS before exceptional items grew ${n1(epsCagrHist)}% a year FY21-26; the forward years in the window (FY22-28E) ${n1(fwdGrowthWin)}% a year. We forecast ${n1(epsCagrFwd)}% a year FY26-29E`, 'Faster than the window, but no growth uplift in the base (§7c)'],
        ['4. Peers', `Trailing P/E on ${ASOF_TXT}: Marico ${n1(P.MARICO.pe)}x, Tata Consumer ${n1(P.TATACONSUM.pe)}x, Britannia ${n1(P.BRITANNIA.pe)}x, HUL ${n1(P.HINDUNILVR.pe)}x, Colgate ${n1(P.COLPAL.pe)}x, Dabur ${n1(P.DABUR.pe)}x, Emami ${n1(P.EMAMILTD.pe)}x; GCPL ${n1(peTtm)}x on trailing EPS before exceptional items`, `${MULT.base}x Sep-28E = ${n1(V.tp / F.eps[1])}x our FY28E: below HUL and Britannia, above Dabur and Emami`],
        ['5. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E; equity carries ₹10,205 cr of goodwill and brands); cost of equity ${n1(keV)}%. A Gordon-growth P/E at ${n1(roeSus)}% ROE and ${gSus}% growth is ~${n1(justPe)}x`, 'Far below the market\'s history: sensitivity only'],
        ['6. Street', `Motilal Oswal 35x Sep-28E, HSIE 37x Sep-27E, HSBC 40x, Emkay 43x Sep-28E, JM 45x FY28E, CLSA 32x. Our target is ${n1(V.tp / F.eps[1])}x our FY28E EPS (₹${n1(F.eps[1])})`, 'Same method; multiple in the middle of the street, EPS below it'],
      ],
      derivationSource: 'Screener.in prices; NSE bhavcopy (30-Sep-2026); GCPL annual reports (exceptional items); peersAsOf at the NSE close; broker notes; GAM Research (computed in GODREJCP.ctx.js)',
      history: { field: 'eps', from: '2021-04-01', median: FM.median, label: `House median (reported EPS): ${n1(FM.median)}x`, title: 'House series: forward P/E on Screener prices and reported EPS (FY24 loss year has no P/E)', yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA: GCPL's own trailing EV/EBITDA since Apr-2021 (market value plus net debt) has a median of ${n1(HEV.med)}x (Screener's series ${n1(HEVS.med)}x); times the FMCG EV/EBITDA factor (${SET_FACTOR_EV}%) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} on trailing EBITDA at the target date, ${pc(mv('ev').vsTarget)} vs the target: it agrees. GCPL trades at ${n1(evTtmNow)}x trailing EBITDA today. The DCF (₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target and ${vsCmp(mv('dcf').value)} vs the price) disagrees: at an ${n1(keV)}% cost of equity and 6% terminal growth, free cash flow yielding ~${n1(fcfYield)}% on FY28E does not support today's price. Like every premium Indian staple, GCPL is priced at a discount rate well below 11-12%; the de-rated sector multiple embeds some of that scepticism, the DCF all of it.`,
    }),
    { exhibit: { type: 'table', title: `The sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...SET].sort((a, c) => derate[c] - derate[a]).map(drRow), drRow('GODREJCP'), ...EXCL.map(drRow),
      { hl: true, cells: ['**Median of the ten set names (GCPL excluded)**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Set factors ${SET_FACTOR}% (P/E) and ${SET_FACTOR_EV}% (EV/EBITDA, cross-check only)${FACTOR_DIFF || FACTOR_DIFF_EV ? '; reproduction differs' : '; reproduction matches'}`] },
    ], source: `Screener.in P/E and EV/EBITDA charts, scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); medians Sep-2021 to Sep-2026 (sector-factor.js method); PLAYBOOK §7c FMCG set` } },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
      ...SR.map(([v, m, why]) => [v, m, n0(val(parseFloat(m))), vsCmp(val(parseFloat(m))), why]),
      ...peStreet.filter(s => atOurs(s)).map(s => [`${s.broker}: ${s.multiple} ${s.on} on our EPS`, s.multiple, atOurs(s) ? n0(atOurs(s)) : '–', atOurs(s) ? vsCmp(atOurs(s)) : '–', 'Street multiples are judgement calls, not derived']),
      ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), '0%', 'By construction: the price already assumes it'],
      { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median (EPS before exceptional items) × sector factor'] },
    ], source: 'GAM Research (GODREJCP.ctx.js)' } },
  ],
};

module.exports = { street, valuation, r10, vsCmp };
