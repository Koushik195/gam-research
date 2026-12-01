// Godfrey Phillips report, part 5: street view and valuation (P/E primary; multiple = own forward median since Apr-2021 on EPS from
// continuing operations x the FMCG sector factor, PLAYBOOK §7c thin-peer-set rule; EV/EBITDA and DCF cross-checks). Sensitivities,
// scenarios, DCF detail and risks are in part5b.
const X = require('./GODFRYPHLP.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, n0, n1, pc, pc1, pc2, rup, ASOF_TXT, price, mv, FM, HR, HX, HPB, HPB2, FWDFY, CALYR, troughCheck, P, MED5, MED5EV, derate, derateEv, SET, CIG, sectorCalc, sectorEv, cigCalc, cigEvCalc, SET_FACTOR, SET_FACTOR_EV, CIG_FACTOR, CIG_FACTOR_EV, FACTOR_DIFF, k, ownDr, ownDrEv, shortName,
  MULT, derived, epsSep, epsCagrHist, epsCagrFwd, keV, HEV, HEVS, EVM, evTtmNow, rating, fcfYield, peSep28, retailMax, epsCont, SENS, pbFmcg, BREAK } = X;
const vsCmp = v => pc((v / price - 1) * 100);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker note was standing on 30-Sep-2026; the stock has no sell-side anchor',
  blocks: [
    { p: `${rup(D.street._note)} In practice the Godfrey share price has been set by retail and a handful of domestic funds (institutions own ~11.5% in all), with Philip Morris and the Modi family holding 72.6% and not trading. That matters for two reasons: nobody publishes the earnings path the market is paying for, and our own estimates cannot be checked against a consensus.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(([a, w]) => [rup(a), rup(w)]), source: 'Annual reports, results and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const drRow = s => [shortName(s) + (s === 'GODFRYPHLP' ? ' (the company)' : CIG.includes(s) && !SET.includes(s) ? ' (cigarettes, sensitivity)' : s === 'NESTLEIND' ? ' (not in the set)' : ''), n1(P[s]?.pe), MED5[s] == null ? '–' : n1(MED5[s]), derate[s] == null ? '–' : pc1(derate[s]), n1(P[s]?.evEbitda), MED5EV[s] == null ? '–' : n1(MED5EV[s]), derateEv[s] == null ? '–' : pc1(derateEv[s]), s === 'GODFRYPHLP' ? 'Not used (own move: sensitivity only)' : s === 'NESTLEIND' ? rup(D.peers.excluded.NESTLEIND) : s === 'VSTIND' ? 'Cigarette pair only' : s === 'ITC' ? 'FMCG set and cigarette pair' : 'FMCG set'];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the rule's window spans a ~7x stock and a 25-45x stock, and every variant we tried is below the price`,
  blocks: [
    ...streetBlocks('GODFRYPHLP', {
      rating, noOurEps: true,
      streetIntro: `With no standing broker note, we use **P/E**: the method of the last institutional initiation on Godfrey (HDFC Securities, Feb-2021, 10.1x FY23E EPS) and how the street values cigarette businesses inside ITC's sum-of-the-parts (PL 12x, ICICI Direct 16x, Emkay 9x P/E on cigarettes, Jul-Aug 2026). We apply it to the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}).`,
      street: [],
      ourThesis: 'Tax reset costs two years of EPS growth; the own-history multiple is low and the sector has de-rated',
      streetSource: 'No broker note on Godfrey dated to 30-Sep-2026 was found (deep.json gaps). ITC cigarette multiples from the broker notes cited in our ITC report',
      derivationIntro: `We start from Godfrey's own one-year-forward P/E since Apr-2021 on EPS from continuing operations (before the discontinued 24Seven losses, which were up to ${n1(retailMax)}% of a year's EPS), apply the FMCG sector factor and round to the nearest half-turn (PLAYBOOK §4 and §7c). The cigarette peer set excluding Godfrey is only ITC and VST, below the minimum of three, so the thin-peer-set rule gives the factor for names outside the FMCG set (${SET_FACTOR}%). Godfrey's own move, growth views and the post-break window are sensitivities, not in the base.`,
      derivation: [
        ['1. Its own history', `Forward P/E on continuing-ops EPS, every 5th week since Apr-2021 (${HX.n} points): **${n1(HX.med)}x** (25th-75th percentile ${n1(HX.p25)}-${n1(HX.p75)}x; range ${n1(HX.min)}-${n1(HX.max)}x). House forwardMedian on reported EPS: ${n1(FM.median)}x (sensitivity). By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}. By calendar year: ${CALYR.map(c => `${c.y} ${n1(c.med)}x`).join(', ')}`, `Starting point: ${n1(HX.med)}x`],
        ['2. Trough and turnaround tests', `No trough years: forward EPS never fell below half of its prior three-year peak (lowest ${Math.round(Math.min(...troughCheck.map(t => t.ratio)) * 100)}%, FY27E). Turnaround rule (PLAYBOOK §7c) not met: EPS rose ~3.5x in FY22-26 but from ₹${n1(epsCont[2022])}, not from a loss or near zero`, 'Window as written (house rule for regime breaks); post-break window a sensitivity'],
        ['3. Sector factor', `Thin-peer-set rule: FMCG set (eleven names, Godfrey outside) at the ${ASOF_TXT} close vs five-year medians: **${SET_FACTOR}%** (PLAYBOOK §7c; our reproduction ${pc2(sectorCalc)}). Cigarette pair (ITC, VST): ${CIG_FACTOR}% (reproduction ${pc2(cigCalc)}), sensitivity`, `${n1(HX.med)}x × ${k.toFixed(3)} = ${n1(derived)}x → **${MULT.base}x**`],
        ['4. Growth', `EPS from continuing operations grew ${n1(epsCagrHist)}% a year FY22-26; we forecast ${n1(epsCagrFwd)}% a year FY26-29E. The market paid ~7x in 2021-23 for growth it did not foresee, and 25-45x in 2024-26 for growth that has now stopped`, 'Slower growth argues for less; no adjustment in the base (§7c)'],
        ['5. Peers', `Trailing P/E on ${ASOF_TXT}: ITC ${n1(P.ITC.pe)}x, VST ${n1(P.VSTIND.pe)}x, HUL ${n1(P.HINDUNILVR.pe)}x, Emami ${n1(P.EMAMILTD.pe)}x; Godfrey ${n1(P.GODFRYPHLP.pe)}x (${pc1(ownDr)} vs its five-year median)`, `${MULT.base}x Sep-28E = ${n1(V.tp / F.eps[1])}x our FY28E EPS, below VST's trailing ${n1(P.VSTIND.pe)}x`],
        ['6. Post-break window', `Since ${BREAK.slice(0, 7)} (the re-rating): median ${n1(HPB.med)}x × the FMCG set's same-window move ${pc1(pbFmcg)} = ${SENS.pb}x; since Apr-2023: ${n1(HPB2.med)}x → ${SENS.pb2}x`, `Sensitivity rows: ₹${n0(Math.round(SENS.pb * epsSep.base / 10) * 10)} / ₹${n0(Math.round(SENS.pb2 * epsSep.base / 10) * 10)}, both SELL`],
        ['7. Returns', `ROE ~${Math.round(F.roe[1])}% in FY28E (diluted by ₹2,400 cr of treasury and ₹759 cr of KKMIFS shares); cost of equity ${n1(keV)}%`, 'Supports a multiple above the rule\'s, not in the base'],
      ],
      derivationSource: `Screener.in prices (post-bonus), EPS and P/E history to ${ASOF_TXT}; AR FY23-FY26 for the retail losses; peersAsOf at the NSE close; GAM Research (computed in GODFRYPHLP.ctx.js)`,
      history: { field: 'eps', from: '2016-04-01', median: FM.median, label: `Median since Apr-2021 (reported EPS): ${n1(FM.median)}x`, title: 'Forward P/E on reported EPS since 2016 (house series)', yearStep: 2 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA: Godfrey's own trailing EV/EBITDA since Apr-2021 has a median of ${n1(HEV.med)}x (Screener's series ${n1(HEVS.med)}x); times the EV/EBITDA analogue of the factor (${SET_FACTOR_EV}%) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} on trailing EBITDA at the target date plus net cash, ${pc(mv('ev').vsTarget)} vs the target: higher, because net cash (₹${n0(F.treasury[0])} cr at Mar-27, ~₹${n0(F.treasury[0] / X.SHARES)} a share) is added on top, but still ${vsCmp(mv('ev').value)} vs the price. Godfrey trades at ${n1(evTtmNow)}x trailing EBITDA today. The DCF (₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target, ${vsCmp(mv('dcf').value)} vs the price) is the most generous method: at an ${n1(keV)}% cost of equity and 5% terminal growth it credits a full recovery and long growth, yet it too sits well below ₹${n0(price)}. It counts the associate at book (₹114 cr) although it earned ₹283 cr in FY26; valuing that stream at our ${MULT.base}x would add ~₹${n0(283 * MULT.base / X.SHARES - 114 / X.SHARES)} a share.`,
    }),
    { exhibit: { type: 'table', title: `The sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...SET].sort((a, c) => derate[c] - derate[a]).map(drRow), drRow('VSTIND'), drRow('GODFRYPHLP'), drRow('NESTLEIND'),
      { hl: true, cells: ['**FMCG set median (eleven names)**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Set factors ${SET_FACTOR}% / ${SET_FACTOR_EV}%${FACTOR_DIFF ? '; reproduction differs' : '; reproduction matches'}`] },
      { cells: ['Cigarette pair median (ITC, VST)', '', '', pc2(cigCalc), '', '', pc2(cigEvCalc), `${CIG_FACTOR}% / ${CIG_FACTOR_EV}%: sensitivity only (two names)`] },
    ], source: `Screener.in P/E and EV/EBITDA charts, multiples scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); five-year window Sep-2021 to Sep-2026; PLAYBOOK §7c FMCG set. Godfrey own move: P/E ${pc1(ownDr)}, EV/EBITDA ${pc1(ownDrEv)}` } },
  ],
};

module.exports = { street, valuation, _u: { HR, peSep28, fcfYield, epsSep } };
