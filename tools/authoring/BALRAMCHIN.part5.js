// Balrampur report, part 5: street view and valuation. Primary = EV/EBITDA on Sep-28E (the street's sums of the parts and
// HDFC Securities are built on EV/EBITDA; one multiple on group EBITDA, derived from Balrampur's own forward EV/EBITDA since
// 1-Apr-2021 x the sugar set's five-year move). Cross-checks: P/E and DCF. Sensitivities: cycle, windows, sets, street SOTP.
const X = require('./BALRAMCHIN.ctx2');
const { streetBlocks } = require('./valuation-blend');
const { D, F, n0, n1, n2, pc, pc1, pc2, rup, ASOF_TXT, price, mv, HB, H5, HP, HPR, FWDFY, troughRows, P, MED5, derate, DIAG, cycleMove, sectorEvCycle, SET, EVSET, PESET, sectorEv, sectorPe, SET_EV, SET_PE, FACTOR_DIFF, k, kpe, shortName,
  MULT, derived, PEM, derivedPe, ebSepBase, epsSep, r5, val, perTurn, WIN, HW, WMOVE, exTri, wideEv, SENS, sotpStreet, sotpImplied, coreSep, plaSep, auxUplift, rating, ST, standing, medTp, shortDate, netDebtSep28, SHARES, evFY28, evSep28, evNow, sEv, sPe, peFY28, ebH, fwdNowVsMed, cagr, A, b } = X;
const vsCmp = v => pc((v / price - 1) * 100);
const impl = tp => (tp * SHARES + netDebtSep28) / ebSepBase;
const fy23 = troughRows.find(t => t.fy === 'FY23');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: four Buy ratings with targets of ₹622-825; the stock (₹${price}) is already above three of them, and only DAM Capital wrote after the sugar spike`,
  blocks: [
    { p: `Coverage we could date to ${ASOF_TXT}: **DAM Capital** (Buy, ₹825, 1-Sep-2026) calls Balrampur the 'purest sugar play' in its coverage, lifted its FY27-28 sugar price to ₹47/kg, expects FY27 EBITDA +53.6% and PLA to add 23.6% in FY28; its method is not in the summary we could read. **HDFC Securities** (Buy, ₹622, 12-Jul-2026) valued it at 15.8x FY29E EV/EBITDA and marked its base target achieved on 21-Jul. **Elara Capital** (Buy, ₹667, 12-Feb-2026) uses a sum of the parts at 11x FY28E EV/EBITDA for sugar and distillery and 15x for PLA. **JM Financial** (Buy, ₹645, 12-Nov-2025) also uses a sum of the parts (8x EV/EBITDA for the core and 15x FY30E EBITDA for PLA, discounted, in its 2025 notes). An aggregator showed an August consensus target of ~₹692 from six analysts, all Buy. The price has run past most of these: ₹413 in January, ₹729 on 21-Aug, ₹${price} on ${ASOF_TXT}. The debate is whether the 2026 sugar prices are a new floor (management, DAM) or a spike the government will flatten (us, partly), and what PLA is worth before it has sold a tonne.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(([a, w]) => [rup(a), rup(w)]), source: 'Broker notes, call transcripts and filings to 30-Sep-2026' } },
  ],
};

const drRow = s => { const d = DIAG[s]; const stat = EVSET.includes(s) ? (PESET.includes(s) ? 'Used (EV/EBITDA and P/E)' : 'Used for EV/EBITDA; P/E excluded (FY23 one-off in its median)') : PESET.includes(s) ? 'Used for P/E (thin-peer widening)' : s === 'MAGADSUGAR' ? 'Widening candidate: P/E excluded (trough: EPS 44% of peak)' : rup((D.peers.excluded[s] || 'Not usable').split(':')[0]);
  return [shortName(s), n1(P[s].evEbitda), MED5[s].ev == null ? '–' : n1(MED5[s].ev), derate[s].ev == null ? '–' : pc1(derate[s].ev), P[s].pe == null ? '–' : n1(P[s].pe), MED5[s].pe == null ? '–' : n1(MED5[s].pe), derate[s].pe == null ? '–' : pc1(derate[s].pe), d ? `${Math.round(d.ebRatio * 100)}% / ${Math.round(d.epsRatio * 100)}%` : '–', stat]; };
const SR = [
  ['Every 5th weekly close (house sampling) instead of every close', `${SENS.every5}x (${n1(H5.med)}x)`, 'Same answer'],
  [`Cycle-adjusted factor: peers' EV/EBITDA on their three-year-peak EBITDA vs median (${pc1(sectorEvCycle)})`, `${SENS.cycle}x`, 'Not the house rule; shows how much of the +33% is the earnings cycle (peers\' trailing EBITDA 68-79% of peak)'],
  [`EV factor without Triveni (two names, ${pc1(exTri)})`, `${SENS.exTri}x`, 'Triveni\'s EBITDA is not distorted; same answer either way'],
  [`Widened EV set (+ Bannari, Avadh, Magadh; ${pc1(wideEv)})`, `${SENS.wide}x`, 'Three usable natural names, so no widening needed on EV/EBITDA'],
  ['No sector factor (own median only)', `${SENS.noFactor}x`, 'House rule applies the sector factor'],
  [`Window since the PLA announcement (from ${WIN.pla}): ${n1(HW.pla.med)}x × peers' same-window move (${pc1(WMOVE.pla)})`, `${SENS.pla}x`, 'EV includes PLA debt with no PLA EBITDA until FY28: a possible regime change; flagged, not used (house rule)'],
  [`Last 12 months (from ${WIN.ltm}): ${n1(HW.ltm.med)}x × peers' same-window move (${pc1(WMOVE.ltm)})`, `${SENS.ltm}x`, 'Too short; includes the January low and the August spike'],
  [`Own move: forward EV/EBITDA now vs its median (${pc1(fwdNowVsMed)}); midpoint with the sector`, `${SENS.own}x; ${SENS.mid}x`, 'Sector factor only, no blending (§7c)'],
];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA less net debt gives {{dcf.tp|inr}} ({{dcf.upside|chg}}). The rule says ${rating}; the P/E check agrees; the DCF and a cycle-adjusted factor do not`,
  blocks: [
    ...streetBlocks('BALRAMCHIN', {
      rating, noOurEps: true,
      streetIntro: `Three of the four brokers disclose a method and all three use **EV/EBITDA**: Elara and JM Financial as a sum of the parts (sugar and distillery at 8-11x, PLA at 15x), HDFC Securities on the whole company (15.8x FY29E). Balrampur's own trading history can only be measured for the whole company, so we apply **one EV/EBITDA multiple to group EBITDA** on the basis a buyer looks at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n0(ebSepBase)} cr, of which PLA ₹${n0(plaSep)} cr) and deduct net debt at Sep-28E (₹${n0(netDebtSep28)} cr). The street-shaped sum of the parts is a sensitivity row; P/E is the relative cross-check.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating + (s.standing ? '' : ' (target achieved)'), s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ourThesis: 'Cyclical upturn plus a PLA option; own forward EV/EBITDA median × the sugar re-rating',
      streetSource: 'DAM Capital via Business Today (1-Sep-2026); HDFC Securities report (12-Jul-2026); Elara (12-Feb-2026) and JM Financial (12-Nov-2025) via investmentguruindia summaries. n.d. = not disclosed',
      derivationIntro: `We start from Balrampur's own one-year-forward EV/EBITDA since April 2021 (the house window), apply the sugar set's move against its five-year medians (the set is fixed in this report for later sugar names), and round to the nearest half-turn. Other windows, the cycle, Balrampur's own move, growth and returns are sensitivities, not part of the base (§7c).`,
      derivation: [
        ['1. Own window', `1-Apr-2021 to ${ASOF_TXT}: no listing, merger or demerger inside it. The PLA project (announced Feb-2024) adds debt to EV with no EBITDA until FY28; we flag it as a possible regime change (sensitivity row)`, `${HB.n} weekly closes plus the 30-Sep close`],
        ['2. Its own history', `Price × shares + net debt (Screener borrowings less cash and investments, Auxilo at book; last March balance sheet; the June-2026 issue from 3-Jun) ÷ next full year's EBITDA: median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}`, `Starting point: ${n1(HB.med)}x`],
        ['3. Trough test (on EBITDA, the metric the multiple uses)', `Forward EBITDA never fell below half its prior three-year peak: FY23's ₹${n0(fy23.eb)} cr was ${Math.round(fy23.ebRatio * 100)}% of FY21's ₹${n0(ebH[2021])} cr; FY27E-28E are above FY26. On EPS (before exceptional items) FY23 was ${Math.round(fy23.epsRatio * 100)}% of the peak. **No forward year is removed**`, 'Nothing excluded'],
        ['4. Exceptional items', 'The Auxilo gains (₹140 cr FY24, ₹57 cr FY25) sit below EBITDA, so the EV/EBITDA history is unaffected; the P/E cross-check uses EPS before them', 'Base unaffected'],
        ['5. Sector factor (five-year)', `Sugar set: ${EVSET.map(s => `${shortName(s)} ${pc1(derate[s].ev)}`).join(', ')}; median **${pc2(SET_EV)}** (sector-factor.js; reproduction ${pc2(sectorEv)}). Sugar trades above its medians, so this is a re-rating, applied the same way`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n2(derived)}x → **${MULT.base}x**`],
        ['6. Exclusions', `EID Parry (Coromandel fertilisers dominate), Shree Renuka (losses through the window), Bajaj Hindusthan (losses most of the window; P/E only from May-2026). Triveni kept on EV/EBITDA (trailing EBITDA ${Math.round(DIAG.TRIVENI.ebRatio * 100)}% of peak, not a trough) but excluded on P/E`, 'Three usable names: no widening on EV/EBITDA'],
        ['7. Cycle check', `Peers' trailing EBITDA at Jun-26 was ${EVSET.map(s => `${Math.round(DIAG[s].ebRatio * 100)}%`).join(' / ')} of their three-year peaks: part of the +33% is low trailing earnings, which a forward base does not need. On peak EBITDA the move is ${pc1(sectorEvCycle)} (${SENS.cycle}x, ~₹${n0(val(SENS.cycle))})`, 'Flagged; sensitivity only'],
        ['8. Growth', `EBITDA grew ${n1(cagr(ebH[2020], ebH[2026], 6))}% a year FY20-26; we forecast ${n1(cagr(ebH[2026], F.ebitda[2], 3))}% a year FY26-29E (sugar prices, PLA)`, 'No growth uplift (§7c)'],
        ['9. Where it trades', `₹${price} = ${n1(evFY28)}x FY28E and ${n1(evSep28)}x Sep-28E EBITDA (EV ₹${n0(evNow)} cr); peers trailing ${EVSET.map(s => `${shortName(s).split(' ')[0]} ${n1(P[s].evEbitda)}x`).join(', ')}`, `${MULT.base}x is ${Math.round((MULT.base / evSep28 - 1) * 100)}% above today's multiple`],
        ['10. Street', `Elara's 11x/15x on our Sep-28E segments = ${n1(sotpImplied)}x group EBITDA (₹${n0(sotpStreet)}); HDFC 15.8x FY29E; standing targets imply ${standing.map(s => `${n1(impl(s.tp))}x`).join(' / ')} on our numbers`, 'Our multiple is above the street\'s; our EBITDA is close to DAM\'s'],
      ],
      derivationSource: 'Screener.in weekly prices; NSE close file; Screener balance sheets; peersAsOf at the NSE close; GAM Research (BALRAMCHIN.ctx.js / ctx2.js)',
      crossNote: `**What the cross-checks tell us.** P/E: Balrampur's median one-year-forward P/E since April 2021 is ${n1(HP.med)}x on EPS before exceptional items (${n1(HPR.med)}x reported); times the sugar P/E move (${pc2(SET_PE)}, widened set) that is ${PEM.base}x, worth ₹${n0(mv('pe').value)} on Sep-28E EPS of ₹${n2(epsSep)}, ${pc(mv('pe').vsTarget)} vs the target: the relative methods agree. The DCF (₹${n0(mv('dcf').value)}) does not: sugar ties up ~a third of revenue in stock, PLA and maintenance take capex, and free cash flow to the firm is only ~₹700-850 cr a year by the 2030s against an EV of ~₹${n0(Math.round(evNow / 100) * 100)} cr today. The relative methods price Balrampur on what the market pays for sugar EBITDA after a re-rating; the cash flows say even the stock's own median was generous. We publish the rule's answer and flag both gaps.`,
    }),
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(HB.med)}x; ${n1(sEv.at(-1)[1])}x now on FY28E`, unit: 'EV ÷ next full-year EBITDA (x), every weekly close', x: sEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: sEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; GAM FY27-28E' },
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HP.med)}x; ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ next full-year EPS before exceptional items (x), every weekly close', x: sPe.map(x => x[0]), series: [{ name: 'Forward P/E', values: sPe.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HP.med, text: `Median ${n1(HP.med)}x` }, { v: PEM.base, text: `Cross-check ${PEM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; GAM FY27-28E' },
    ] },
    { exhibit: { type: 'table', title: `The sugar peer set, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'P/E (x)', '5-yr median (x)', 'vs median', 'TTM EBITDA / EPS vs 3-yr peak', 'Status'], wide: [8], rows: [
      ...[...SET, 'BANARISUG', 'AVADHSUGAR', 'MAGADSUGAR'].map(drRow),
      { hl: true, cells: ['**Factor**', '', '', `**${pc2(sectorEv)}**`, '', '', `**${pc2(sectorPe)}**`, '', `EV/EBITDA: median of ${EVSET.length} names (target); P/E: median of ${PESET.length} (cross-check)${FACTOR_DIFF ? '; differs from deep.json' : ''}`] },
      ['Balrampur (Screener trailing)', n1(P.BALRAMCHIN.evEbitda), n1(MED5.BALRAMCHIN.ev), pc1(derate.BALRAMCHIN.ev), n1(P.BALRAMCHIN.pe), n1(MED5.BALRAMCHIN.pe), pc1(derate.BALRAMCHIN.pe), '–', 'Own move: not blended (§7c)'],
    ], source: 'Screener.in EV/EBITDA and P/E charts scaled to the NSE close on 30-Sep-2026 (asof-peers.js); medians 30-Sep-2021 to 30-Sep-2026 (sector-factor.js); quarterly results to Jun-2026; PLAYBOOK §7c sugar set (set in this report)' } },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
      ...SR.map(([v, m, why]) => [v, m, m.split(';').map(x => n0(val(parseFloat(x)))).join('; '), m.split(';').map(x => vsCmp(val(parseFloat(x)))).join('; '), why]),
      ['Street-shaped sum of the parts: Elara\'s 11x (sugar, distillery, less corporate cost) and 15x (PLA) on our Sep-28E numbers', `${n1(sotpImplied)}x`, n0(sotpStreet), vsCmp(sotpStreet), 'Broker multiples are judgement calls; shown for scale'],
      ['Auxilo stake at its last funding-round value (₹959 cr) instead of book (₹462 cr)', `${MULT.base}x`, n0(r5(val(MULT.base) + auxUplift)), vsCmp(val(MULT.base) + auxUplift), 'An unlisted associate; book value is the engine basis'],
      ['Today\'s multiple held', `${n1(evSep28)}x Sep-28E`, n0(r5((evSep28 * ebSepBase - netDebtSep28) / SHARES)), vsCmp((evSep28 * ebSepBase - netDebtSep28) / SHARES), 'What the price already assumes, plus two years of earnings'],
      { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', `Own forward median since Apr-2021 × five-year sugar factor; each 1x is ~₹${n0(perTurn)} a share`] },
    ], source: 'GAM Research (BALRAMCHIN.ctx2.js)' } },
  ],
};

module.exports = { street, valuation, vsCmp, impl };
