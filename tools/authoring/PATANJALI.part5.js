// Patanjali Foods report, part 5: street view and valuation (P/E primary on the street's disclosed method; multiple = own
// forward median since Apr-2021 on the post-bonus basis and EPS before one-offs x the FMCG factor for names outside the set;
// EV/EBITDA and DCF cross-checks; sensitivities incl. post-break windows, reported EPS, AWL and a SOTP).
const X = require('./PATANJALI.ctx2');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, n0, n1, pc, pc1, pc2, rup, ASOF_TXT, price, mv, FM, HB, HBW, HR, HRA, HW, WIN, FWDFY, troughRows, troughRep, peFY28, peSep28, peFY26b, peFY26r,
  P, MED5, MED5EV, derate, derateEv, SET, EXCL, sectorCalc, sectorEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, FACTOR_DIFF_EV, k, ownDr, ownDrScr, WMOVE, AWLW, shortName,
  MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, keV, roeSus, gSus, justPe, SENS, HEV, EVM, evTtmNow, sotpVal, setEvNow, awlEvNow, sotpBlend,
  rating, ST, withTp, medTp, CONS, fcfYield, shortDate, sys, jef, sysAtOurs, netDebtSep27 } = X;
const r10 = v => Math.round(v / 10) * 10;
const vsCmp = v => pc((v / price - 1) * 100);
const minRatio = Math.min(...troughRows.map(t => t.baseRatio)), minRow = troughRows.find(t => t.baseRatio === minRatio);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two dated Buy targets (₹${n0(Math.min(...withTp.map(s => s.tp)))}-${n0(Math.max(...withTp.map(s => s.tp)))}), thin coverage, and a P/E method from the one note that discloses it`,
  blocks: [
    { p: `Coverage of Patanjali Foods is thin. The notes standing on ${ASOF_TXT} that we could date: **Systematix** initiated with Buy, ₹${sys.tp} (18-Mar-2026) at ${sys.multiple} ${sys.on} (FY25-28E revenue/EPS CAGR 10%/17%; +170bp of operating margin); **Jefferies** maintained Buy, ₹${jef.tp} (3-Jun-2026), on a sum-of-the-parts set out at its Mar-2025 initiation (foods and HPC >70% of the value). An unnamed broker's Buy at 38x Sep-27E EPS (Jan-2026) is not in the table. Both dated notes predate Q1FY27's FMCG margin fall and the 24-Sep duty cut; the stock fell ~25% between the Systematix note and 30-Sep. No dated consensus EPS was available to us. The debate is simple: is this an FMCG company that happens to sell oil (the street), or an oil refiner with an FMCG arm (us)?` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(([a, w]) => [rup(a), rup(w)]), source: 'Broker summaries, call transcripts and filings to 30-Sep-2026' } },
  ],
};

const drRow = s => [shortName(s) + (EXCL.includes(s) ? ' (excluded)' : s === 'PATANJALI' ? ' (the company)' : s === 'AWL' ? ' (edible-oil peer; not in the set)' : ''), n1(P[s].pe), n1(MED5[s]), derate[s] == null ? '–' : pc1(derate[s]), n1(P[s].evEbitda), n1(MED5EV[s]), derateEv[s] == null ? '–' : pc1(derateEv[s]), EXCL.includes(s) ? rup(D.peers.excluded[s]) : s === 'PATANJALI' ? 'Outside the set; own move is a sensitivity only (trailing P/E distorted by the FY26 tax credit)' : s === 'AWL' ? 'Listed Feb-2022: move vs listing-period median is IPO premium; sensitivity only' : 'Used'];
const SR = [
  ['Reported EPS (incl. tax credit and exceptional items), same basis', `${SENS.rep}x (${n1(HR.med)}x)`, `Base uses EPS before one-offs (§4); on reported EPS FY23 is a trough year (FY20's debt write-back), all-dates median ${n1(HRA.med)}x`],
  ['All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HBW.med)}x)`, 'House function samples every 5th week'],
  [`House forwardMedian on the consolidated file (FY20-24 EPS missing: starts Apr-2023; reported EPS)`, `${SENS.house}x (${n1(FM.median)}x)`, 'Window cut short by Screener\'s missing consolidated years'],
  [`Post-FPO window (from ${WIN.fpo}): ${n1(HW.fpo.med)}x × peers' same-window move (${pc1(WMOVE.fpo)})`, `${SENS.fpo}x`, 'Regime break (float 1% → 19%) shown as a sensitivity, per the house rule on regime breaks'],
  [`Post-HPC window (from ${WIN.hpc}): ${n1(HW.hpc.med)}x × peers' same-window move (${pc1(WMOVE.hpc)})`, `${SENS.hpc}x`, 'Same; HPC changed the mix but not into a turnaround (no loss or near-zero EPS inside the window)'],
  [`Last 12 months (from ${WIN.ltm}): ${n1(HW.ltm.med)}x × peers' same-window move (${pc1(WMOVE.ltm)})`, `${SENS.ltm}x`, 'Short window; the stock de-rated through 2026'],
  ['No sector factor (own median only)', `${SENS.noFactor}x`, 'House rule applies the sector factor'],
  [`Own move: FY28E P/E now vs its median (${pc1(ownDr)})`, `${SENS.own}x`, 'Sector factor only, no own de-rating (§7c)'],
  [`Own move on Screener's trailing series (${pc1(ownDrScr)})`, `${SENS.ownScr}x`, 'Same; trailing P/E is also distorted by the tax credit'],
  [`Midpoint of sector (${pc2(SET_FACTOR)}) and own trailing (${pc1(ownDrScr)})`, `${SENS.mid}x`, 'No blending (§7c)'],
  [`AWL's five-year move (${pc1(AWLW.five)}) as the factor`, `${SENS.awl5}x`, 'One peer, and its listing-period median is IPO premium (thin-peer rule)'],
  [`Post-HPC window × AWL's same-window move (${pc1(AWLW.hpc)})`, `${SENS.awlHpc}x`, 'One peer only'],
  [`Returns-based (Gordon: ROE ${n1(roeSus)}%, g ${gSus}%, Ke ${n1(keV)}%)`, `${SENS.gordon}x`, 'Shows how little a 12-14% ROE business is worth on returns alone; not a traded multiple'],
];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}} ({{dcf.upside|chg}}). The rule says ${rating}; the cross-checks are all lower, which is the honest caveat`,
  blocks: [
    ...streetBlocks('PATANJALI', {
      rating,
      streetIntro: `Of the two dated notes, Systematix discloses **P/E** (${sys.multiple} ${sys.on}); Jefferies' standing note does not state its method, and its initiation used a SOTP. An unnamed Jan-2026 Buy also used P/E (38x Sep-27E). We therefore value on **P/E**, on the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}), and show a Jefferies-style SOTP as a sensitivity. With one disclosed P/E against one SOTP, the method choice is thin and we flag it for review.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ourThesis: 'Oil refiner with a growing FMCG arm; EPS ~15% a year; sector de-rating applied',
      streetSource: 'Systematix (18-Mar-2026, Whalesbook summary; multiple from the Business Standard headline, page refused our identity); Jefferies (3-Jun-2026, Whalesbook; method from the 17-Mar-2025 initiation, 5paisa). n.d. = not disclosed',
      derivationIntro: `We start from Patanjali's own one-year-forward P/E since Apr-2021, with prices and EPS on one post-bonus basis and EPS before one-offs, apply the FMCG sector factor for names outside the set (${pc2(SET_FACTOR)}), and round to the nearest half-turn. Post-break windows, the stock's own de-rating, growth and returns are sensitivities, not part of the base (§7c).`,
      derivation: [
        ['1. Its own history', `Every 5th weekly close since Apr-2021 (${HB.n} points), price ÷ next full year's EPS before one-offs: median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). Basis: Screener divides pre-bonus prices and EPS by 3 (2:1 bonus, Sep-2025; checked against NSE closes), the ₹363 close is post-bonus, and the 2022 FPO needs no adjustment (a public offer, not a rights issue). FY26 EPS excludes the ₹788 cr tax credit and ₹199 cr exceptional items (₹${n1(X.epsBase[2026])} vs ₹16.68). By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}`, `Starting point: ${n1(HB.med)}x`],
        ['2. Trough test (on P/E)', `No trough years on EPS before one-offs: forward EPS never below ${Math.round(minRatio * 100)}% of its prior three-year peak (lowest ${minRow.fy}). On reported EPS, ${troughRep.map(y => `FY${String(y).slice(2)}`).join(', ')} would be a trough (FY20's ₹86 EPS from the debt write-back)`, 'Nothing excluded'],
        ['3. Sector factor', `Patanjali is outside the FMCG set: median of all eleven names' trailing P/E at the ${ASOF_TXT} close vs their five-year medians, **${pc2(SET_FACTOR)}** (PLAYBOOK §7c; our reproduction ${pc2(sectorCalc)})`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(derived)}x → **${MULT.base}x**`],
        ['4. Structural breaks', `FPO (Apr-2022: float 1% → 19%), foods (Jul-2022), HPC (Nov-2024). Post-FPO ${n1(HW.fpo.med)}x, post-HPC ${n1(HW.hpc.med)}x, last 12 months ${n1(HW.ltm.med)}x; with the peers' same-window moves ${SENS.fpo}x / ${SENS.hpc}x / ${SENS.ltm}x. Not a turnaround (EPS never near zero)`, 'Sensitivity rows (house rule on regime breaks)'],
        ['5. Growth', `EPS before one-offs grew ${n1(epsCagrHist)}% a year FY22-26; we forecast ${n1(epsCagrFwd)}% a year FY26-29E`, 'No growth uplift in the base (§7c)'],
        ['6. Peers', `AWL (the only listed edible-oil peer) ${n1(P.AWL.pe)}x trailing; FMCG set from ${n1(P.ITC.pe)}x (ITC) to ${n1(P.TATACONSUM.pe)}x (Tata Consumer); Patanjali ${n1(P.PATANJALI.pe)}x reported trailing, ${n1(price / X.ttmEpsBei)}x before one-offs`, `${MULT.base}x Sep-28E = ${n1(V.tp / F.eps[1])}x our FY28E: an FMCG-style multiple on a mostly-oil business`],
        ['7. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E) vs cost of equity ${n1(keV)}%; Gordon P/E ~${n1(justPe)}x`, 'Far below the traded history: sensitivity only'],
        ['8. Street', `Systematix ${sys.multiple} ${sys.on}; at 36x our Dec-27E EPS ≈ ₹${n0(sysAtOurs)}`, 'Same method, lower multiple and lower EPS'],
      ],
      derivationSource: 'Screener.in prices and EPS (standalone FY20-24, consolidated FY25-26); NSE close file; Patanjali Foods annual reports; peersAsOf at the NSE close; GAM Research (PATANJALI.ctx.js / ctx2.js)',
      crossNote: `**What the cross-checks tell us.** EV/EBITDA: Screener's trailing EV/EBITDA for Patanjali since Apr-2021 has a median of ${n1(HEV.med)}x; times the FMCG EV/EBITDA factor (${pc1(SET_FACTOR_EV)}) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} on trailing EBITDA at the target date less net debt, ${pc(mv('ev').vsTarget)} vs the target. The DCF (₹${n0(mv('dcf').value)}, ${vsCmp(mv('dcf').value)} vs the price) disagrees sharply: with working capital at 20% of sales and margins of ~5%, free cash flow is thin (FCF yield ~${n1(fcfYield)}% in FY28E). A Jefferies-style SOTP on 30-Sep peer multiples (edible oils at AWL's ${n1(awlEvNow)}x, FMCG at the set's ${n1(setEvNow)}x trailing EV/EBITDA) gives ~₹${n0(sotpVal)}. The P/E history carries a premium the cash flows have never earned; the rule uses it, and we say so.`,
    }),
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HB.med)}x; ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ next full-year EPS before one-offs (x), every weekly close; post-bonus basis', x: X.sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (post-bonus); EPS before one-offs (FY26 ex tax credit and exceptional items); GAM FY27-28E' },
      { type: 'line', title: `Trailing EV/EBITDA (Screener): median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Enterprise value ÷ trailing EBITDA (x), Screener standalone series', x: X.scrEv.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: X.scrEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in EV/EBITDA chart (standalone; consolidated blank before FY25); GAM (now: market value plus net debt over trailing EBITDA)' },
    ] },
    { exhibit: { type: 'table', title: `The sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...SET].sort((a, c) => derate[c] - derate[a]).map(drRow), ...EXCL.map(drRow), drRow('AWL'), drRow('PATANJALI'),
      { hl: true, cells: ['**Median of the eleven set names**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Set factors ${pc2(SET_FACTOR)} (P/E) and ${pc1(SET_FACTOR_EV)} (EV/EBITDA, cross-check only)${FACTOR_DIFF || FACTOR_DIFF_EV ? '; reproduction differs' : '; reproduction matches'}`] },
    ], source: `Screener.in P/E and EV/EBITDA charts, scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); medians Sep-2021 to Sep-2026 (sector-factor.js method); PLAYBOOK §7c FMCG set; Patanjali medians on the standalone series` } },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
      ...SR.map(([v, m, why]) => [v, m, n0(val(parseFloat(m))), vsCmp(val(parseFloat(m))), why]),
      [`SOTP on 30-Sep peer EV/EBITDA (oils ${n1(awlEvNow)}x, FMCG ${n1(setEvNow)}x, unallocated at ${n1(sotpBlend)}x, less ₹${n0(netDebtSep27)} cr net debt)`, '–', n0(sotpVal), vsCmp(sotpVal), 'Jefferies\' method shape with today\'s peer multiples; not derived from the stock\'s history'],
      [`Systematix: ${sys.multiple} ${sys.on} on our EPS`, sys.multiple, n0(sysAtOurs), vsCmp(sysAtOurs), 'Street multiples are judgement calls, not derived'],
      ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), '0%', 'By construction: the price already assumes it'],
      { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median (post-bonus, before one-offs) × sector factor'] },
    ], source: 'GAM Research (PATANJALI.ctx2.js)' } },
  ],
};

module.exports = { street, valuation, r10, vsCmp };
