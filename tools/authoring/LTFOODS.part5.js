// LT Foods report, part 5: street view and valuation. Primary = P/E on Sep-28E (both brokers with standing notes use 17x FY28E
// P/E); multiple = own one-year-forward P/E median since Apr-2021 (house forwardMedian) x the FMCG set's five-year P/E move for
// names outside the set (thin-peer rule: KRBL alone). Cross-checks: EV/EBITDA and DCF. Sensitivities: post-break windows with the
// peers' same-window moves, KRBL's move, sampling, own move, justified P/E, the street's multiple.
const X = require('./LTFOODS.ctx2');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, b, n0, n1, n2, pc, pc1, pc2, ASOF_TXT, price, mv, HB, HBW, HEX, HEV, FWDFY, troughRows, P, MED5, derate, SET, sectorPe, sectorEv, SET_PE, SET_EV, FACTOR_DIFF, k, kev, shortName,
  MULT, derived, EVM, derivedEv, epsSep, ebSep, val, perTurn, WIN, HW, WMOVE, krblMove, ownScr, ownDr, SENS, keV, roeSus, gSus, rating, ST, withTp, medTp, shortDate, mosl, geo, netDebtSep28, SHARES,
  peFY27, peFY28, peSep28, evFY28, evSep28, epsCagrHist, epsCagrFwd, epsRep, streetAtOurs, FM } = X;
const vsCmp = v => { const x = (v / price - 1) * 100; return Math.abs(x) < 0.5 ? '0%' : pc(x); };
const sd = d => shortDate(d).replace(/^1-/, '');
const minRatio = Math.min(...troughRows.map(t => t.ratio)), minRow = troughRows.find(t => t.ratio === minRatio);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buy ratings at ₹${n0(Math.min(...withTp.map(s => s.tp)))}-${n0(Math.max(...withTp.map(s => s.tp)))}, both on 17x FY28E earnings that are 16-19% above ours`,
  blocks: [
    { p: `Coverage is thin. Two brokers had notes standing on ${ASOF_TXT}, both written after Q1FY27: **Motilal Oswal** reiterated Buy with a ₹${mosl.tp} target (1-Aug-2026), 17x FY28E EPS, after raising FY27-28E earnings by 9%; it models revenue, EBITDA and adjusted profit growing 14%, 22% and 31% a year over FY26-28 on operating leverage, the US ready-to-heat ramp-up, an organic recovery and premiumisation. **Geojit** kept Buy with a ₹${geo.tp} target (19-Aug-2026), also 17x FY28E EPS (against what it calls a three-year average of 20x), with FY27E/FY28E EPS of ₹${geo.est.FY27E.eps} / ₹${geo.est.FY28E.eps}; it calls the gross-margin dip transitory. Both theses rest on margin expansion: Motilal Oswal's 31% profit growth a year is more than twice its 14% revenue growth. Earlier notes (Motilal Oswal ₹500 in January and April 2026; Geojit Hold ₹402 in January and Buy ₹518 in March) are superseded; Ventura's ₹611 (Mar-2025) is more than a year old. StockAnalysis showed two analysts and an average target of ₹509 in late July 2026.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes, call transcripts and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const drRow = s => [shortName(s) + (s === 'KRBL' ? ' (basmati peer; one name, not in the set)' : s === 'LTFOODS' ? ' (the company, Screener trailing series)' : ['AWL', 'PATANJALI'].includes(s) ? ' (food-commodity brand; not in the set)' : ''), n1(P[s].pe), n1(MED5[s].pe), derate[s].pe == null ? '–' : pc1(derate[s].pe), n1(P[s].evEbitda), n1(MED5[s].ev), derate[s].ev == null ? '–' : pc1(derate[s].ev), s === 'KRBL' ? 'Sensitivity row only (thin-peer rule)' : s === 'LTFOODS' ? 'Own move: not blended (§7c)' : ['AWL', 'PATANJALI'].includes(s) ? 'Listed 2022 / standalone basis: not used' : 'In the set'];
const SR = [
  [`KRBL's five-year move (${pc1(krblMove.pe)}) instead of the FMCG factor`, `${SENS.krbl}x`, 'One peer: the thin-peer-set rule uses the FMCG factor for names outside the set'],
  [`Post-break window from ${sd(WIN.apr24)} (after the FY24 re-rating): ${n1(HW.apr24.med)}x × FMCG same-window move (${pc1(WMOVE.apr24)})`, `${SENS.apr24}x`, 'Regime breaks are published on the rule as written; post-break window shown as a sensitivity (house rule)'],
  [`From ${sd(WIN.oct24)} (after the Jul-Oct 2024 re-rating): ${n1(HW.oct24.med)}x × same-window move (${pc1(WMOVE.oct24)})`, `${SENS.oct24}x`, 'As above'],
  [`From ${sd(WIN.apr23)}: ${n1(HW.apr23.med)}x × same-window move (${pc1(WMOVE.apr23)})`, `${SENS.apr23}x`, 'Still includes the low-multiple FY25 forward year'],
  [`Last 12 months (from ${sd(WIN.ltm)}): ${n1(HW.ltm.med)}x × same-window move (${pc1(WMOVE.ltm)})`, `${SENS.ltm}x`, 'Too short; set by the 2026 war and tariff months'],
  ['Every weekly close instead of every 5th (house sampling)', `${SENS.allWeeks}x (${n1(HBW.med)}x)`, 'House rule: forwardMedian'],
  ['EPS before exceptional items', `${SENS.exExc}x (${n1(HEX.med)}x)`, 'Exceptional items are immaterial'],
  ['No sector factor (own median only)', `${SENS.noFactor}x`, 'House rule applies the sector factor'],
  [`Own move: FY28E P/E now vs its five-year median (${pc1(ownDr)}); midpoint with the sector`, `${SENS.own}x; ${SENS.mid}x`, 'Sector factor only, no own move and no blending (§7c)'],
  [`Justified P/E: ROE ${n1(roeSus)}%, growth ${gSus}%, cost of capital ${n1(keV)}%`, `${SENS.gordon}x`, 'A cross-check on returns, not the street\'s method'],
  ['The street\'s multiple (17x)', `${SENS.street}x`, 'A judgement, ~5% below Geojit\'s three-year average'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}} ({{dcf.upside|chg}}). The rule says ${rating}; it rests on a five-year median that spans a re-rating from ~6x to ~19x`,
  blocks: [
    ...streetBlocks('LTFOODS', {
      rating,
      streetIntro: `Both brokers with standing notes value LT Foods on **P/E on FY28E earnings, at 17x**; none uses EV/EBITDA or a sum of the parts. We use P/E on Sep-28E EPS (half FY28E, half FY29E), the 12-month-forward basis of the house rule.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method, s.multiple, s.on, s.thesis]),
      ourThesis: 'Good rice franchise; EPS ~17% a year; own five-year multiple less the sector de-rating',
      streetSource: 'Motilal Oswal (1-Aug-2026, DSIJ summary); Geojit company update (19-Aug-2026). "At our EPS" = the broker multiple on our FY28E EPS',
      derivationIntro: `We start from LT Foods' own one-year-forward P/E since April 2021 (house forwardMedian), apply the FMCG set's five-year P/E move for names outside the set (KRBL, the only listed basmati peer, is one name, so it is a sensitivity), and round to the nearest half-turn. The post-break windows, KRBL's move, growth and returns are sensitivities, not part of the base (§7c).`,
      derivation: [
        ['1. Street method', `Motilal Oswal and Geojit: P/E, 17x FY28E (₹${mosl.tp} and ₹${geo.tp})`, 'P/E is the primary method'],
        ['2. Its own history', `Price ÷ next full year's EPS, every 5th weekly close since 1-Apr-2021 (${HB.n} points): median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}`, `Starting point: ${n1(HB.med)}x`],
        ['3. Trough test (on EPS, the metric the multiple uses)', `Forward EPS was never below half its prior three-year peak; it rose every year (lowest ratio ${minRatio.toFixed(2)}x, ${minRow.fy})`, 'No year excluded'],
        ['4. Exceptional items', `₹1-5 cr after tax a year since FY21 (below 1.5% of profit); median on EPS before them ${n1(HEX.med)}x`, 'Base on reported EPS'],
        ['5. Sector factor', `FMCG set (11 names), five-year P/E move at the ${ASOF_TXT} close for names outside the set: **${pc2(SET_PE)}** (PLAYBOOK §7c; our reproduction ${pc2(sectorPe)}); KRBL ${pc1(krblMove.pe)}`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n2(derived)}x → **${MULT.base}x**`],
        ['6. Regime break', `Forward P/E ran at 4-12x until early 2024 (a commodity exporter) and 11-23x since (a consumer brand). Since ${sd(WIN.apr24)}: ${n1(HW.apr24.med)}x × the set's same-window move (${pc1(WMOVE.apr24)}) = ${SENS.apr24}x, ~₹${n0(val(SENS.apr24))}`, 'Flagged; base stays on the rule as written'],
        ['7. Growth', `EPS +${n1(epsCagrHist)}% a year FY21-26 (flat FY24-26); we forecast +${n1(epsCagrFwd)}% a year FY26-29E`, 'No growth uplift (§7c)'],
        ['8. Where it trades', `₹${price} = ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E EPS (our numbers); KRBL ${n1(P.KRBL.pe)}x trailing; FMCG set ${n1(Math.min(...SET.map(s => P[s].pe)))}-${n1(Math.max(...SET.map(s => P[s].pe)))}x trailing`, `${MULT.base}x is ${Math.round((1 - MULT.base / peSep28) * 100)}% below today's Sep-28E multiple`],
        ['9. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E) vs a ~${n1(keV)}% cost of capital (the DCF rate); justified P/E ${SENS.gordon}x at ${gSus}% growth`, 'Sensitivity only'],
        ['10. Street', `17x on our FY28E EPS = ₹${n0(streetAtOurs)}; on our Sep-28E EPS ₹${n0(val(17))}`, 'The street\'s multiple on our lower EPS'],
      ],
      derivationSource: 'Screener.in weekly prices and EPS; NSE close file; peersAsOf at the NSE close; sector-factor.js; GAM Research (LTFOODS.ctx.js / ctx2.js)',
      history: { field: 'eps', from: '2021-04-01', median: HB.med, label: `Median ${n1(HB.med)}x`, title: `Forward P/E since Apr-2021: median ${n1(HB.med)}x; ${n1(peFY28)}x now on FY28E`, yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA: LT Foods' median one-year-forward EV/EBITDA since Apr-2021 is ${n1(HEV.med)}x; times the FMCG set's EV/EBITDA move (${pc2(SET_EV)}) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} on Sep-28E EBITDA of ₹${n0(ebSep)} cr less ₹${n0(netDebtSep28)} cr of net debt (${pc(mv('ev').vsTarget)} vs the target): the same story, a five-year median dragged down by the pre-2024 years. The DCF (₹${n0(mv('dcf').value)}, ${vsCmp(mv('dcf').value)} vs the price) is higher than both multiples but below the share price: at a ~${n1(keV)}% cost of capital, the cash LT Foods can return after funding stock for growth does not support ₹${price}.`,
    }),
    { exhibit: { type: 'table', title: `The sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', 'Five-year median (x)', 'vs median', 'EV/EBITDA (x)', 'Five-year median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...SET].sort((a, c) => derate[c].pe - derate[a].pe).map(drRow), drRow('KRBL'), drRow('LTFOODS'),
      { hl: true, cells: ['**Median of the eleven set names**', '', '', `**${pc2(sectorPe)}**`, '', '', `**${pc2(sectorEv)}**`, `P/E factor for the target, EV/EBITDA for the cross-check${FACTOR_DIFF ? '; reproduction differs from the settled factor' : '; matches the settled FMCG factor'}`] },
    ], source: `Screener.in P/E and EV/EBITDA charts, scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); medians 30-Sep-2021 to 30-Sep-2026 (sector-factor.js); PLAYBOOK §7c FMCG set` } },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
      ...SR.map(([v, m, why]) => [v, m, m.split(';').map(x => n0(val(parseFloat(x)))).join('; '), m.split(';').map(x => vsCmp(val(parseFloat(x)))).join('; '), why]),
      ['Today\'s multiple held', `${n1(peSep28)}x Sep-28E`, n0(val(peSep28)), vsCmp(val(peSep28)), 'What the price already assumes'],
      { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', `Own five-year forward median × FMCG factor; each 1x is ~₹${n0(perTurn)} a share`] },
    ], source: 'GAM Research (LTFOODS.ctx2.js); sector-factor.js --from for the same-window moves' } },
  ],
};

module.exports = { street, valuation, vsCmp };
