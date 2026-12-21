// NLC India report, part 4: street view and valuation (street table, SOTP derivation with the P/B factor table and the
// regime-break checks, forward P/B and EV/EBITDA history, sensitivities). How firm, scenarios, DCF in part4a; risks in 4b.
const X = require('./NLCINDIA.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, D, n0, n1, n2, pc1, rup, ASOF_TXT, price, mv, epsSep28, peMult, HPB, HPB_RR, HPB_L6, HEV, HPE, HPE_ALL, HPE_R, byFy, PB5, PBRR, PBL6, OWNPB, PE5, OWNPE, MULT, SENSV, NIRLSENS, PESENS, TROUGH, shortName, rating, ST, tps, medTp, nBuy, nHold, nSell, shortDate, R, S0, NR, SH, coreImplied, sPb, EVR, AX } = X;
const k = 1 + PB5.f / 100, med = (r, s) => r.rows.find(x => x.s === s), tr = TROUGH.find(t => t.t);
const coreAt = tp => (tp - S0.nirl) / S0.core, evS = EVR.filter((x, i) => i % 5 === 0 || i === EVR.length - 1);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy, ${nHold} Hold, ${nSell} Sell among the notes we could read; targets ₹${n0(tps[0])}-${n0(tps.at(-1))}, set in May-June when the stock was ~₹350`,
  blocks: [
    { p: `We found only ${ST.length} broker views dated up to ${ASOF_TXT} that we could read: Axis Securities (${shortDate(AX.date)}, BUY, ₹${AX.tp}) and SBI Securities (${shortDate(X.SB.date)}, BUY, ₹${X.SB.tp}). Both came after the FY26 results and before the Q1FY27 results, when the stock traded at ~₹350; it closed at ₹${n2(price)} on ${ASOF_TXT}, so their targets sit ${Math.round((medTp / price - 1) * 100)}% above it. Axis spells out its method: a **sum of the parts**, with the thermal and mining businesses on **multiples of regulated equity** (thermal 1.8x FY33 regulated equity discounted to FY26; mining 2.5x Mar-28E) and the renewables and merchant coal on **EV/EBITDA** (6.5x and 7.0x Mar-28E). SBI gives no method, only the consensus EV/EBITDA (9.9x / 9.2x FY27E / FY28E). Bajaj Broking's May call was a 30-day technical pick and is excluded.` },
    { callout: `**Where we differ:** on earnings and on the multiple. Axis's FY27E PAT of ₹${n0(AX.pat.FY27E)} cr includes regulatory income and assumes a fast ramp of new capacity; ours is ₹${n0(X.F.pat[0])} cr before regulatory items. And 1.8-2.5x regulated equity is well above where NLC's own book has traded for most of the last five years (median ${n2(HPB.med)}x forward). On our core book, the street's median target (₹${n0(medTp)}) implies ~${n2(coreAt(medTp))}x.` },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The power sector factor, peer by peer (30-Sep-2026 close vs each peer\'s own median; P/B on exact published book)', head: ['Peer', 'P/B now', 'P/B five-year median', 'P/B move', 'Since Jul-2023', 'Since Apr-2026', 'P/E move', 'EV/EBITDA move'], rows: [
  ...PB5.rows.map(r => { const pe = PE5.rows.find(x => x.s === r.s) || {}; return [shortName(r.s), n2(r.cur), n2(r.med), pc1(r.move), pc1(med(PBRR, r.s).move), pc1(med(PBL6, r.s).move), pe.move != null ? pc1(pe.move) : '–', pe.moveEv != null ? pc1(pe.moveEv) : '–']; }),
  { hl: true, cells: ['**Factor: median of the nine peers**', '', '', `**${pc1(PB5.f)}**`, `**${pc1(PBRR.f)}**`, `**${pc1(PBL6.f)}**`, `**${pc1(PE5.pe)}**`, `**${pc1(PE5.ev)}**`] },
  ['NLC India itself (not used)', n2(OWNPB.cur), n2(OWNPB.med), pc1(OWNPB.move), '', '', pc1(OWNPE.move), pc1(OWNPE.moveEv)],
], source: `P/B: weekly NSE closes from 1-Oct-2021 ÷ the latest book value per share published by each date (Screener.in balance sheets), close of 30-Sep-2026 (asof-peers); GAM Research (NLCINDIA.mult.js). P/E and EV/EBITDA moves reproduce the brief's factors exactly (${pc1(PE5.pe)} and ${pc1(PE5.ev)}). NLC's own five-year P/B move (${pc1(OWNPB.move)}) matches the brief.` } };

const breakTable = { exhibit: { type: 'table', title: 'Regime-break checks (sensitivities, flagged; not the base)', head: ['Window', 'NLC forward P/B (median)', 'Same-window peer move', 'Core multiple', 'Value', 'Rating'], rows: [
  ['Base: since Apr-2021', `${n2(HPB.med)}x (${HPB.n} points)`, pc1(PB5.f), SENSV[0].m, `₹${n0(SENSV[0].v)}`, X.ratingFor(SENSV[0].up)],
  ['Since the power/PSU re-rating (from 1-Jul-2023)', `${n2(HPB_RR.med)}x (${HPB_RR.n} points)`, pc1(PBRR.f), SENSV[1].m, `₹${n0(SENSV[1].v)}`, X.ratingFor(SENSV[1].up)],
  ['Last six months (from 1-Apr-2026; not the rule)', `${n2(HPB_L6.med)}x (${HPB_L6.n} points)`, pc1(PBL6.f), SENSV[2].m, `₹${n0(SENSV[2].v)}`, X.ratingFor(SENSV[2].up)],
], source: 'Screener.in weekly prices and published book values; GAM Research (NLCINDIA.mult.js). NIRL is valued as in the base in every row.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: a sum of the parts gives {{dcf.tp|inr}}: the core at ${n2(S0.mult)}x Sep-28E book plus NIRL at ${S0.em}x EV/EBITDA`,
  blocks: [
    ...streetBlocks('NLCINDIA', {
      rating, noOurEps: true,
      streetIntro: 'The street (Axis, the only broker with a stated method) values NLC as a **sum of the parts**: the regulated thermal and mining businesses on book (multiples of regulated equity) and renewables and merchant coal on EV/EBITDA. NLC does not publish regulated equity by plant or mine, so we use the nearest thing with a price history: owners\' book, on the book the market will look at in September 2027 (Sep-28E: half Mar-28E, half Mar-29E). We value NIRL separately on EV/EBITDA. The engine carries the SOTP as one composite multiple of consolidated Sep-28E book.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', rup((s.multiple || '').split('; ')[0] || '–'), s.on || '–', rup(s.thesis || '–')]),
      ourThesis: `Same method; the core at ${n2(S0.mult)}x book from NLC's own history and the sector factor, not 1.8-2.5x regulated equity; earnings without regulatory income`,
      streetSource: D.street.sources.join('; ') + '. n.d. = not disclosed.',
      derivationTitle: `Our SOTP: core ${n2(S0.mult)}x + NIRL ${S0.em}x = ₹${n1(S0.total)} (${S0.composite.toFixed(3)}x consolidated Sep-28E book)`,
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward multiple since Apr-2021, on the street\'s method, adjusted only by how far the power sector has moved against its own five-year median; P/B rounded to 0.05x, EV/EBITDA to the half-turn. A part with no listed history of its own (NIRL) uses NLC\'s own median on that part\'s metric × the factor. No growth premium, no blend with NLC\'s own de-rating. Bull and bear use the 75th and 25th percentiles times the same factor.',
      derivation: [
        ['1. Trough and turnaround checks', `EPS before one-offs fell below half its prior three-year peak in ${tr.y} (₹${n2(tr.eps)} vs ₹${n2(tr.peak)}): those dates are left out of the P/E cross-check. Book value per share rose every year (₹${n1(X.BKV.bvps.FY22)} at FY22 to ₹${n1(X.BKV.bvps.FY26)} at FY26), so the P/B window is kept in full. Turnaround rule: not applicable (no loss years).`, 'Full window since Apr-2021 (P/B)'],
        ['2. Own forward P/B since Apr-2021', `Median ${n2(HPB.med)}x (${HPB.n} points; 25th-75th percentile ${n2(HPB.p25)}-${n2(HPB.p75)}x), price ÷ next year-end book (exact, Screener). Yearly medians: ${byFy.map(r => `${r[0]} ${n2(r[1])}x`).join(', ')}. The history has two regimes (0.5-0.7x to FY23, 1.4-1.9x since FY25); the median sits between them.`, `${n2(HPB.med)}x`],
        ['3. Power sector P/B factor (nine peers, five years)', `Peers trade a median ${Math.abs(PB5.f).toFixed(2)}% below their own five-year median P/B (table below)`, `${n2(HPB.med)}x × ${k.toFixed(4)} = ${n2(HPB.med * k)}x → **${n2(S0.mult)}x**`],
        ['4. Core book, Sep-28E', `Consolidated owners' book ₹${n2(S0.cons)} a share less NIRL's Sep-28E book (₹${n0(NR.bookSep28)} cr = ₹${n2(S0.nirlBv)} a share)`, `₹${n2(S0.core)} × ${n2(S0.mult)}x = ₹${n1(S0.coreVal)}`],
        ['5. NIRL (no listed history)', `NLC's own forward EV/EBITDA since Apr-2021: median ${n2(HEV.med)}x (${HEV.n} weekly points; 25th-75th ${n2(HEV.p25)}-${n2(HEV.p75)}x) × the sector EV/EBITDA factor (${pc1(PE5.ev)}). Sep-28E EBITDA ₹${n0(NR.ebitda)} cr (${n0(NR.avgMw)} MW × ₹${X.ASJ.reBuild.ebitdaPerMw} cr); less net debt ~₹${n0(NR.netDebt)} cr`, `${S0.em}x → ₹${n0(S0.nirlEq)} cr = ₹${n1(S0.nirl)}/share`],
        ['6. Minorities', 'Deducted once: the core is owners\' book, so UPRVUNL\'s 49% of NUPPL and TNPGCL\'s 11% of NTPL are already outside it. NIRL is 100% owned; its JV partners\' share (26% of NRPL\'s 810 MW, not yet running) is not deducted (~₹2-3 a share). NIRL\'s book is taken out of the core before NIRL is added on EV/EBITDA, so nothing is counted twice.', '–'],
        ['7. Merchant coal', 'Not valued separately: NLC does not report coal profit apart from lignite (a gap); Axis values it at 7.0x its own EBITDA estimate. It stays in the core book at the core multiple.', '–'],
        ['8. Total', `₹${n1(S0.coreVal)} + ₹${n1(S0.nirl)} = ₹${n1(S0.total)}; ÷ consolidated Sep-28E book ₹${n2(S0.cons)}`, `**${S0.composite.toFixed(3)}x → {{dcf.tp|inr}}**`],
        ['9. Regime breaks', `The Jul-2023 power/PSU re-rating: NLC's median since is ${n2(HPB_RR.med)}x, but the peers have fallen ${pc1(PBRR.f)} against their own medians for that window, giving ${SENSV[1].m} (₹${n0(SENSV[1].v)}, ${X.ratingFor(SENSV[1].up)}). Published on the rule; flagged.`, 'Sensitivity only'],
      ],
      derivationSource: `Screener.in (weekly prices; published book values and balance sheets; peers at the ${ASOF_TXT} close); GAM Research (NLCINDIA.mult.js, NLCINDIA.val.js, NLCINDIA.build.js)`,
      crossNote: `**What the cross-checks tell us.** P/E at ${peMult}x Sep-28E EPS (₹${n2(epsSep28)}) gives ₹${n0(mv('pe').value)}, ${Math.abs(Math.round(mv('pe').vsTarget))}% below the target: NLC's own median forward P/E since Apr-2021 is ${n1(HPE.med)}x on EPS before one-offs (trough dates out; ${n1(HPE_ALL.med)}x with them, ${n1(HPE_R.med)}x on reported EPS), ×${pc1(PE5.pe)}. The P/E history is unstable because the "before one-offs" EPS itself swings with true-ups (the 25th-75th range is ${n1(HPE.p25)}-${n1(HPE.p75)}x), so we give it little weight. The DCF is negative (part below): at our capex, free cash flow stays negative to FY33. Neither supports a value above the price.`,
    }).map(x => (x.h && /^How the street values /.test(x.h) ? { ...x, h: 'How the street values NLC India' } : x)),
    factorTable,
    breakTable,
    { pair: [
      { type: 'line', title: `Forward P/B since Apr-2021: median ${n2(HPB.med)}x; ${n2(sPb.at(-1)[1])}x in Sep-2026`, unit: 'Price ÷ next year-end book (x, exact)', x: sPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: sPb.map(x => x[1]), fmt: 'n2' }, { name: 'Median', values: sPb.map(() => Math.round(HPB.med * 100) / 100), fmt: 'n2', nolabel: true }], labels: 'extremes', source: 'Screener.in; GAM Research' },
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(HEV.med)}x (the NIRL yardstick)`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evS.map(x => x.d), series: [{ name: 'Forward EV/EBITDA', values: evS.map(x => Math.round(x.m * 100) / 100), fmt: 'n2' }, { name: 'Median', values: evS.map(() => Math.round(HEV.med * 100) / 100), fmt: 'n2', nolabel: true }], labels: 'extremes', source: 'Screener.in; GAM Research (EV at the latest published March balance sheet)' },
    ] },
    { exhibit: { type: 'table', title: 'Sensitivities (₹ per share; not the target)', head: ['Change', 'Multiple', 'Value', 'vs CMP', 'Rating'], rows: [
      ...[...SENSV, ...NIRLSENS, ...PESENS].map(s => [s.k, s.m, `₹${n0(s.v)}`, pc1(s.up), X.ratingFor(s.up)]),
      [`Street median target (₹${n0(medTp)}) on our core book (NIRL as in the base)`, `${n2(coreAt(medTp))}x core`, `₹${n0(medTp)}`, pc1((medTp / price - 1) * 100), X.ratingFor((medTp / price - 1) * 100)],
      ['What the price implies for the core (NIRL as in the base)', `${n2(coreImplied)}x core`, `₹${n2(price)}`, '0%', '–'],
    ], source: 'GAM Research (NLCINDIA.mult.js, NLCINDIA.ctx.js). Reported-EPS P/E includes regulatory-deferral income; see earnings quality.' } },
    ...require('./NLCINDIA.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./NLCINDIA.part4b') };
