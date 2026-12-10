// LTTS report, part 4: street view and valuation (street table, derivation with the per-peer factor table, forward P/E
// history, cross-checks, sensitivities incl. the Intelliswift window and SWC variant). Scenarios, DCF and peers in part4a;
// risks in part4b.
const X = require('./LTTS.ctx2');
const { streetBlocks } = require('./valuation-blend');
const { V, D, n0, n1, pc1, rup, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, F5A, F5R, FDA, F5S, FEV5, byFy, fwdAdj, fwdNow, F5, FBD, K5, K5EV, KD, MULT, SENS, STREET_MULT, shortName, justified, solveG, impliedG, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, epsCagrFwd, epsCagr5, EPS26ADJ, EPS26, SWC_EPS, pct, epsHist } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`;
const used = f => f.rows.filter(r => !['LTTS', 'TECHM'].includes(r.s));
const gNeed = solveG(peMult);
const preW = fwdAdj.filter(x => x[0] < '2021-04-01').map(x => x[1]), preMed = pct(preW, 0.5);
const trR = epsHist.map(([l, e], i) => [l, e, i >= 3 ? e / Math.max(...epsHist.slice(i - 3, i).map(x => x[1])) : 9]).filter(x => +x[0].slice(2) >= 23);
const minEps = trR.reduce((m, x) => (x[2] < m[2] ? x : m));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: mostly Hold/Neutral, targets ₹3,180-4,064, every disclosed method P/E at 20-21x FY28E',
  blocks: [
    { p: `After the Q1FY27 results (14-Jul-2026) we count ${ST.length} brokers with a published view: ${nBuy} Buy, ${nHold} Hold/Neutral and ${nSell} Reduce. The ${tps.length} targets have a median of ₹${n0(medTp)} and an average of ₹${n0(avgTp)} (range ₹${n0(tps[0])}-${n0(tps.at(-1))}), set with the stock at ~₹3,290; it was ₹${n0(price)} on ${ASOF_TXT}. Every house that discloses a method uses **P/E**: MOSL 20x FY28E (cut from 23x in April with the target unchanged), PL 21x (raised from 20x), Nomura 20x FY28F, and Arihant 26x FY29E with the only Buy. FY27E EPS is ₹141-142 and FY28E ₹160-162 at MOSL and PL; ours is ₹${n1(eps[0])} / ₹${n1(eps[1])}. The street sees the quarter as good and the stock as fairly priced: "valuations capped" (PL).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(c => [c.what, c.who]).concat([['Leaner, higher-quality base after SWC; mid-16% EBIT increasingly achievable after four quarters of expansion', 'Arihant (15-Jul-2026), the bull case']]).map(r => r.map(rup)), source: 'Broker notes and summaries to 30-Sep-2026; GAM Research' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own five-year median)', head: ['Peer', 'P/E now', 'Median since 30-Sep-21', 'Move', 'EV/EBITDA now', 'Median since 30-Sep-21', 'Move'], rows: [
  ...F5.rows.map(r => { const ex = r.s === 'LTTS' ? ' (excluded: subject)' : r.s === 'TECHM' ? ' (excluded: FY24 trough)' : '';
    return [shortName(r.s) + ex, n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]; }),
  { hl: true, cells: ['**Factor: median of the eight peers**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`] },
], source: 'Screener.in P/E and EV/EBITDA history; current multiples from asof-peers at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). Our recomputation matches the set factors (-32.10% P/E, -34.20% EV/EBITDA) exactly. Tech Mahindra shown for reference only.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}`,
  blocks: [
    ...streetBlocks('LTTS', {
      rating,
      streetIntro: 'Every broker that discloses a method values LTTS on **P/E**, three of four on FY28E. We use the same method, applied to the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year: our EPS is close to the street\'s, so the gap to our target is the multiple and the year.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.multiple ? 'P/E' : 'n.d.', s.multiple || '–', s.on || '–', rup(s.note || '')]),
      ourThesis: 'A cleaner ER&D business with rising margins but slow growth; the sector de-rating applies in full, which still leaves ~15% upside',
      streetSource: D.street.sources + ' n.d. = not disclosed in what we could read.',
      derivationIntro: 'We start from LTTS\'s own one-year-forward P/E and adjust it only for how far the IT sector has de-rated (PLAYBOOK 7c): own five-year median × (1 + the peers\' median move over the same window). LTTS\'s own de-rating is shown as a sensitivity, not blended in; no growth premium is added; growth, returns and the street are tests of the result.',
      derivation: [
        ['1. Which history (window, trough and deal checks)', `Before Apr-2021 LTTS traded at ~${n1(preMed)}x forward earnings (Apr-2019 to Mar-2021 median), before the ER&D re-rating; the house window starts in Apr-2021. **Trough check:** the weakest year in the window was ${minEps[0]} (EPS ₹${n1(minEps[1])}, ${Math.round(minEps[2] * 100)}% of the prior three-year peak; the rule needs below 50%): no trough years. **Deal check:** SWC (bought from L&T for ₹800 cr cash in FY24, sold for ₹452 cr on 1-Sep-2026) and Intelliswift (₹795 cr cash, Jan-2025) issued no shares and each moved EPS by under 5% (SWC ~₹${n1(SWC_EPS)} a share). As in our LTM and Coforge reports, the since-deal window and an SWC variant are sensitivities, not the base`, 'Five-year window, as the rule says; the per-share base is unbroken'],
        ['2. Its own history', `House forwardMedian since Apr-2021: ${n1(F5R.med)}x on reported EPS. FY26 carried ₹72.4 cr of exceptional items (Labour Codes and restructuring, 5.6% of profit), so the base uses EPS before them (₹${n1(EPS26ADJ)} vs ₹${n1(EPS26)}): ${n1(F5A.med)}x, the same median (25th-75th percentile ${n1(F5A.p25)}-${n1(F5A.p75)}x; range ${n1(F5A.min)}-${n1(F5A.max)}x; ${F5A.n} points). By year: ${byFy.map(([k, m]) => `${k} ${n1(m)}x`).join(', ')}. ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E`, `Starting point: ${n1(F5A.med)}x`],
        ['3. Sector factor, same window', `The eight IT peers' trailing P/E on ${ASOF_TXT} vs their own median since 30-Sep-2021: ${used(F5).map(fr).join(', ')}: median ${pc1(F5.pe)}. LTTS itself (${pc1(F5.own.move)}) and Tech Mahindra (FY24 trough) excluded`, `${n1(F5A.med)}x × ${K5.toFixed(3)} = ${n1(F5A.med * K5)}x → **${peMult}x** (nearest half-turn)`],
        ['4. Sensitivities (not the base)', SENS.slice(1).map(s => `${s.k}: ${s.how} = ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)})`).join('; '), `Reported EPS and the SWC variant give the same ${peMult}x; the Intelliswift window gives ${SENS[2].m}x, a HOLD at ₹${n0(SENS[2].v)}`],
        ['5. Growth and returns (test)', `We forecast ~${n1(epsCagrFwd)}% EPS growth a year in FY26-29E from ₹${n1(EPS26ADJ)} before one-offs (FY21-26 reported: ${n1(epsCagr5)}% a year). A Gordon-growth P/E at a ${n1(V.ke)}% cost of equity and ~${n1(X.roeFwd)}% ROE: ${n1(justified(6))}x for 6%, ${n1(justified(8))}x for 8%, ${n1(justified(10))}x for 10% long-run growth`, `${peMult}x needs ~${n1(gNeed)}% long-run rupee earnings growth: demanding but not unreasonable for ER&D if growth returns`],
        ['6. The street and the price', `Street 20-21x FY28E (MOSL 20x, PL 21x, Nomura 20x; Arihant 26x FY29E). At ₹${n0(price)} LTTS trades at ${n1(price / epsSep28)}x our Sep-28E, consistent with ~${n1(impliedG)}% a year rupee earnings growth forever`, `Our ${peMult}x on Sep-28E is ~${n1(peMult * epsSep28 / eps[1])}x FY28E: above the street's 20-21x because the rule starts from LTTS's own (high) history`],
      ],
      derivationSource: `Screener.in (P/E history, peers at the ${ASOF_TXT} close), LTTS EPS before the FY26 exceptional items, broker notes, GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: Math.round(F5R.med), label: `Median since Apr-2021 (reported EPS): ${n1(F5R.med)}x`, title: `One-year-forward P/E since Apr-2021: our ${peMult}x vs history`, yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr) plus net cash gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the P/E target: ${evMult}x is LTTS's ${n1(FEV5.med)}x median forward EV/EBITDA since Apr-2021 × ${K5EV.toFixed(3)} (the peers' five-year EV/EBITDA move, −34.20%). The DCF (₹${n0(mv('dcf').value)}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% ${mv('dcf').vsTarget < 0 ? 'below' : 'above'}, at a 12.5% cost of equity with growth fading from ~10% to 6% over 15 years and a 5% terminal rate: it says today's price is about what the cash flows are worth on our assumptions. The relative methods sit 15-20% above the price, the DCF at it. They are cross-checks, not blended into the target.`,
    }),
    factorTable,
    { exhibit: { type: 'line', title: `One-year-forward P/E since 2019: ${n1(F5A.med)}x median since Apr-2021, ~${Math.round(fwdNow)}x now`, unit: 'Price ÷ next full-year EPS before the FY26 exceptional items (x)', x: fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E (GAM, EPS before one-offs)', values: fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: F5A.med, text: `Median since Apr-2021: ${n1(F5A.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM EPS before the FY26 exceptional items; GAM estimates FY27-29E' } },
    { exhibit: { type: 'table', title: 'Multiple sensitivities on our Sep-28E EPS (₹' + n1(epsSep28) + ')', head: ['Case', 'Arithmetic', 'Multiple', 'Value (₹)', 'vs CMP'], wide: [0], rows: SENS.map((s, i) => (i === 0 ? { hl: true, cells: [`**${s.k}**`, s.how, `**${s.m}x**`, `**${n0(s.v)}**`, `**${pc1(s.up)}**`] } : [s.k, s.how, `${s.m}x`, n0(s.v), pc1(s.up)])).concat([['EV/EBITDA, five-year window (cross-check)', `${n1(FEV5.med)}x × ${K5EV.toFixed(3)}`, `${MULT.ev.base}x`, n0(mv('ev').value), pc1((mv('ev').value / price - 1) * 100)]]), source: `GAM Research (LTTS.ctx2.js). Same-window factor since 3-Jan-2025: ${pc1(FBD.pe)} P/E. The street row applies ${STREET_MULT}x to our FY28E EPS.` } },
    ...require('./LTTS.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./LTTS.part4b') };
