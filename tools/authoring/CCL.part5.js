// CCL Products report, part 5: street view and valuation. Primary = P/E on Sep-28E (two of the four brokers with a disclosed method
// use P/E, a third cross-checks its DCF on P/E); multiple = own one-year-forward P/E median since Apr-2021 (house forwardMedian) x
// the FMCG set's five-year P/E move for names outside the set (thin-peer rule: no listed instant-coffee peer). Cross-checks:
// EV/EBITDA and DCF. Sensitivities: later windows with the peers' same-window moves, Tata Consumer's move, sampling, own move,
// justified P/E, the brokers' multiples.
const X = require('./CCL.ctx2');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, n0, n1, n2, pc, pc1, pc2, ASOF_TXT, price, mv, HB, HBW, HEV, FWDFY, troughRows, P, MED5, derate, SET, sectorPe, sectorEv, SET_PE, SET_EV, FACTOR_DIFF, k, shortName,
  MULT, derived, EVM, epsSep, ebSep, val, perTurn, WIN, HW, WMOVE, tataMove, ownDr, SENS, keV, roeSus, gSus, rating, ST, withTp, medTp, shortDate, axis, idbi, choice, keynote, netDebtSep28,
  peFY27, peFY28, peSep28, epsCagrHist, epsCagrFwd, streetAt, epsJun28 } = X;
const vsCmp = v => { const x = (v / price - 1) * 100; return Math.abs(x) < 0.5 ? '0%' : pc(x); };
const sd = d => shortDate(d).replace(/^1-/, '');
const minRatio = Math.min(...troughRows.map(t => t.ratio)), minRow = troughRows.find(t => t.ratio === minRatio);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three Buys and a Hold at ₹${n0(Math.min(...withTp.map(s => s.tp)))}-${n0(Math.max(...withTp.map(s => s.tp)))} (median ₹${n0(medTp)}); the brokers pay 23-25x FY28E-ish earnings close to ours`,
  blocks: [
    { p: `Four brokers had notes with a disclosed method standing on ${ASOF_TXT}. **Axis Securities** (Buy, ₹${axis.tp}, 29-Jul-2026) values CCL at 23x Jun-28E EPS, the 23x it has used since 2025, on volume growth, freeze-dried and small packs, the brand and deleveraging. **Choice** (Buy, ₹${choice.tp}, 29-Jul-2026) uses a DCF and quotes the implied P/E (~27x FY28E at its April initiation). **IDBI Capital** (Hold, ₹${idbi.tp}, 28-Jul-2026) uses 25x FY28E EPS of ₹${idbi.est.FY28E.eps} and calls the quarter a mixed bag. **Keynote Capitals** (Buy, ₹${keynote.tp}, 14-May-2026) uses 21x FY27E EV/EBITDA and warns that softer coffee prices invite lower-margin contracts. Geojit's ₹1,350 (Apr-2026) was a 3-6 month technical call and has lapsed; BP Wealth's May note could not be read. The street's case is the one management makes: ~15% volume growth, EBITDA following volume, falling debt and a growing brand. None of the brokers addresses why a contract manufacturer should keep a 23-27x multiple when India's consumer-staples leaders have de-rated by ~28%.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes, call transcripts, ICRA and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const drRow = s => [shortName(s) + (s === 'CCL' ? ' (the company, Screener trailing series)' : ['NESTLEIND'].includes(s) ? ' (excluded from the set: P/E series)' : ['LTFOODS', 'AWL'].includes(s) ? ' (food processor; not in the set)' : ''), n1(P[s].pe), n1(MED5[s].pe), derate[s].pe == null ? '–' : pc1(derate[s].pe), n1(P[s].evEbitda), n1(MED5[s].ev), derate[s].ev == null ? '–' : pc1(derate[s].ev), s === 'CCL' ? 'Own move: not blended (§7c)' : SET.includes(s) ? (s === 'TATACONSUM' ? 'In the set; coffee-adjacent (sensitivity)' : 'In the set') : 'Not used'];
const SR = [
  [`Since ${sd(WIN.apr23)}: ${n1(HW.apr23.med)}x × FMCG same-window move (${pc1(WMOVE.apr23)})`, `${SENS.apr23}x`, 'No structural break in CCL\'s own history; shown for completeness (same-window rule)'],
  [`Since ${sd(WIN.apr24)}: ${n1(HW.apr24.med)}x × same-window move (${pc1(WMOVE.apr24)})`, `${SENS.apr24}x`, 'As above'],
  [`Last 12 months (from ${sd(WIN.ltm)}): ${n1(HW.ltm.med)}x × same-window move (${pc1(WMOVE.ltm)})`, `${SENS.ltm}x`, 'Too short; the peers\' de-rating mostly happened before it'],
  [`Tata Consumer's five-year move (${pc1(tataMove.pe)}) instead of the set's`, `${SENS.tata}x`, 'One coffee-adjacent name; the house uses the full set'],
  ['Every weekly close instead of every 5th (house sampling)', `${SENS.allWeeks}x (${n1(HBW.med)}x)`, 'House rule: forwardMedian'],
  ['No sector factor (own median only)', `${SENS.noFactor}x`, 'House rule applies the sector factor'],
  [`Own move: FY28E P/E now vs its five-year median (${pc1(ownDr)}); midpoint with the sector`, `${SENS.own}x; ${SENS.mid}x`, 'Sector factor only, no own move and no blending (§7c)'],
  [`Justified P/E: ROE ${n1(roeSus)}%, growth ${gSus}%, cost of capital ${n1(keV)}%`, `${SENS.gordon}x`, 'A cross-check on returns, not the street\'s method'],
  ['Axis Securities\' 23x (on Sep-28E EPS here)', `${SENS.axis}x`, 'A broker judgement; ~at CCL\'s own median'],
  ['IDBI Capital\'s 25x (on Sep-28E EPS here)', `${SENS.idbi}x`, 'A broker judgement; above CCL\'s own median'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}} ({{dcf.upside|chg}}). The rule says ${rating}: CCL's own ~${Math.round(HB.med)}x five-year multiple, cut by the consumer-staples de-rating; without that cut the value is ~₹${n0(val(SENS.noFactor))}`,
  blocks: [
    ...streetBlocks('CCL', {
      rating,
      streetIntro: 'Two of the four brokers with a disclosed method value CCL on **P/E (23x Jun-28E and 25x FY28E)**; Choice uses a DCF and cross-checks it on P/E; Keynote uses EV/EBITDA. We use P/E on Sep-28E EPS (half FY28E, half FY29E), the 12-month-forward basis of the house rule, with EV/EBITDA and DCF as cross-checks.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method, s.multiple, s.on, s.thesis]),
      ourThesis: 'Good contract manufacturer at the end of a capex cycle; EPS ~27% a year incl. falling interest; own five-year multiple less the FMCG de-rating',
      streetSource: 'Axis Securities (29-Jul-2026; multiple basis as restated in its next note); Choice (29-Jul-2026; initiation 9-Apr-2026); IDBI Capital (28-Jul-2026); Keynote Capitals (14-May-2026). "At our EPS" = the broker\'s P/E on our EPS for its year',
      derivationIntro: 'We start from CCL\'s own one-year-forward P/E since April 2021 (house forwardMedian), apply the FMCG set\'s five-year P/E move for names outside the set (no listed instant-coffee peer has a usable history, so the thin-peer-set rule sends us to the FMCG factor), and round to the nearest half-turn. Later windows, Tata Consumer\'s move, growth and returns are sensitivities, not part of the base (§7c).',
      derivation: [
        ['1. Street method', `Axis 23x Jun-28E (₹${axis.tp}), IDBI 25x FY28E (₹${idbi.tp}); Choice DCF (₹${choice.tp}); Keynote 21x FY27E EV/EBITDA (₹${keynote.tp})`, 'P/E is the primary method'],
        ['2. Its own history', `Price ÷ next full year's EPS, every 5th weekly close since 1-Apr-2021 (${HB.n} points): median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}`, `Starting point: ${n1(HB.med)}x`],
        ['3. Trough test (on EPS, the metric the multiple uses)', `Forward EPS was never below half its prior three-year peak (lowest ratio ${minRatio.toFixed(2)}x, ${minRow.fy}, when EPS fell 12%)`, 'No year excluded'],
        ['4. Exceptional items', '₹1 cr in FY26, nil in FY21-25', 'Base on reported EPS'],
        ['5. Sector factor', `FMCG set (11 names), five-year P/E move at the ${ASOF_TXT} close for names outside the set: **${pc2(SET_PE)}** (PLAYBOOK §7c; our reproduction ${pc2(sectorPe)}); Tata Consumer alone ${pc1(tataMove.pe)}`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n2(derived)}x → **${MULT.base}x**`],
        ['6. Regime break?', `None by the house test: forward P/E has sat at ~18-27x by forward year since 2021 (2021-22 ~18x, then 22-27x), no re-rating step like LT Foods'. Since ${sd(WIN.apr23)}: ${n1(HW.apr23.med)}x × the set's same-window move = ${SENS.apr23}x`, 'Base on the five-year rule'],
        ['7. Growth', `EPS +${n1(epsCagrHist)}% a year FY21-26; we forecast +${n1(epsCagrFwd)}% a year FY26-29E (interest and tax help)`, 'No growth uplift (§7c)'],
        ['8. Where it trades', `₹${price} = ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E EPS (our numbers); FMCG set ${n1(Math.min(...SET.map(s => P[s].pe)))}-${n1(Math.max(...SET.map(s => P[s].pe)))}x trailing`, `${MULT.base}x is ${Math.round((1 - MULT.base / peSep28) * 100)}% below today's Sep-28E multiple`],
        ['9. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E) vs a ~${n1(keV)}% cost of capital (the DCF rate); justified P/E ${SENS.gordon}x at ${gSus}% growth`, 'Sensitivity only'],
        ['10. Street', `Axis 23x on our Jun-28E EPS (₹${n1(epsJun28)}) = ₹${n0(streetAt.axis)}; IDBI 25x on our FY28E = ₹${n0(streetAt.idbi)}`, 'The brokers\' multiples on our (similar) EPS'],
      ],
      derivationSource: 'Screener.in weekly prices and EPS; NSE close file; peersAsOf at the NSE close; sector-factor.js; GAM Research (CCL.ctx.js / ctx2.js)',
      history: { field: 'eps', from: '2021-04-01', median: HB.med, label: `Median ${n1(HB.med)}x`, title: `Forward P/E since Apr-2021: median ${n1(HB.med)}x; ${n1(peFY28)}x now on FY28E`, yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA: CCL's median one-year-forward EV/EBITDA since Apr-2021 is ${n1(HEV.med)}x; times the FMCG set's EV/EBITDA move (${pc2(SET_EV)}) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} on Sep-28E EBITDA of ₹${n0(ebSep)} cr less ₹${n0(netDebtSep28)} cr of net debt (${pc(mv('ev').vsTarget)} vs the target). The DCF (₹${n0(mv('dcf').value)}, ${vsCmp(mv('dcf').value)} vs the price) agrees: at a ~${n1(keV)}% cost of capital, a business that must reinvest ~32% of incremental revenue in working capital and add capacity every few years does not throw off enough cash to support ₹${price}. All three methods sit below the share price; the street gets above it only by paying CCL's own historical multiple with no allowance for the sector de-rating.`,
    }),
    { exhibit: { type: 'table', title: `The sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', 'Five-year median (x)', 'vs median', 'EV/EBITDA (x)', 'Five-year median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...SET].sort((a, c) => derate[c].pe - derate[a].pe).map(drRow), drRow('CCL'),
      { hl: true, cells: ['**Median of the eleven set names**', '', '', `**${pc2(sectorPe)}**`, '', '', `**${pc2(sectorEv)}**`, `P/E factor for the target, EV/EBITDA for the cross-check${FACTOR_DIFF ? '; reproduction differs from the settled factor' : '; matches the settled FMCG factor'}`] },
    ], source: `Screener.in P/E and EV/EBITDA charts, scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); medians 30-Sep-2021 to 30-Sep-2026 (sector-factor.js); PLAYBOOK §7c FMCG set` } },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
      ...SR.map(([v, m, why]) => [v, m, m.split(';').map(x => n0(val(parseFloat(x)))).join('; '), m.split(';').map(x => vsCmp(val(parseFloat(x)))).join('; '), why]),
      ['Today\'s multiple held', `${n1(peSep28)}x Sep-28E`, n0(val(peSep28)), vsCmp(val(peSep28)), 'What the price already assumes'],
      { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', `Own five-year forward median × FMCG factor; each 1x is ~₹${n0(perTurn)} a share`] },
    ], source: 'GAM Research (CCL.ctx2.js); sector-factor.js --from for the same-window moves' } },
  ],
};

module.exports = { street, valuation, vsCmp };
