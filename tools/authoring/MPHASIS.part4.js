// Mphasis report, part 4: street view and valuation (street table, derivation with the per-peer factor table, forward
// P/E history, cross-checks, sensitivities incl. the Blackstone windows). Scenarios, DCF and peers in part4a; risks in part4b.
const X = require('./MPHASIS.ctx2');
const { streetBlocks } = require('./valuation-blend');
const { V, D, n0, n1, pc1, rup, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, F5A, F5R, FB1, FB2, FEV5, byFy, fwdAdj, fwdNow, F5, FBW1, FBW2, K5, K5EV, KB1, KB2, MULT, SENS, shortName, justified, solveG, impliedG, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, epsCagrFwd, epsCagr5, EPS26ADJ, EPS26, pct } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`;
const used = f => f.rows.filter(r => !['MPHASIS', 'TECHM'].includes(r.s));
const gNeed = solveG(peMult);
const preW = fwdAdj.filter(x => x[0] < '2021-04-01').map(x => x[1]), preMed = pct(preW, 0.5);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: six of seven positive, targets ₹2,195-3,200, all disclosed methods on P/E at 16-25x',
  blocks: [
    { p: `Around the Q1FY27 results (23-Jul-2026) we count ${ST.length} brokers with a published view: ${nBuy} Buy/Overweight, ${nHold} Hold and ${nSell} Sell. The ${tps.length} targets have a median of ₹${n0(medTp)} and an average of ₹${n0(avgTp)} (range ₹${n0(tps[0])}-${n0(tps.at(-1))}), set with the stock at ~₹2,500-2,600; it was ₹${n0(price)} on ${ASOF_TXT}, so most targets now imply 20-50% upside. Every house that discloses a method uses **P/E**: ICICI Direct 20x, MOSL 21x, PL 22x (cut from 23x) and Nuvama 25x FY28E; BOBCAPS 16.2x forward with a Hold (a 15% premium to its Tier-1 benchmark of 14.1x). Broker FY27E EPS is ₹112-117 and FY28E ₹128-133; ours is ₹${n1(eps[0])} / ₹${n1(eps[1])}. The debate is not earnings; it is whether a concentrated, high-single-digit grower deserves 20x+ while the sector trades at 12-21x trailing.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(c => [c.what, c.who]).concat([['Record pipeline, five quarters of US$400 m+ TCV and contract purchases make FY27-28 growth visible; margin dip temporary', 'ICICI Direct, PL, Nuvama (Jul-2026)']]).map(r => r.map(rup)), source: 'Broker notes and summaries to 30-Sep-2026; Q4FY26 call' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own five-year median)', head: ['Peer', 'P/E now', 'Median since 30-Sep-21', 'Move', 'EV/EBITDA now', 'Median since 30-Sep-21', 'Move'], rows: [
  ...F5.rows.map(r => { const ex = r.s === 'MPHASIS' ? ' (excluded: subject)' : r.s === 'TECHM' ? ' (excluded: FY24 trough)' : '';
    return [shortName(r.s) + ex, n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]; }),
  { hl: true, cells: ['**Factor: median of the eight peers**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`] },
], source: 'Screener.in P/E and EV/EBITDA history; current multiples from asof-peers at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). Set factors -34.45% (P/E) and -36.85% (EV/EBITDA) are used; our EV/EBITDA recomputation differs by 0.02 pt. Tech Mahindra shown for reference only.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}`,
  blocks: [
    ...streetBlocks('MPHASIS', {
      rating,
      streetIntro: 'Every broker that discloses a method values Mphasis on **P/E**, almost all on FY28E. We use the same method, applied to the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year: our EPS is close to the street\'s, so the gap to our target is almost all multiple.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.multiple ? 'P/E' : 'n.d.', s.multiple || '–', s.on || '–', rup(s.note || '')]),
      ourThesis: 'A steady 15%-margin compounder at ~9% USD growth, but concentrated; the sector de-rating applies, and the price is already near fair value',
      streetSource: D.street.sources + ' n.d. = not disclosed in what we could read.',
      derivationIntro: 'We start from Mphasis\'s own one-year-forward P/E and adjust it only for how far the IT sector has de-rated (PLAYBOOK 7c): own five-year median × (1 + the peers\' median move over the same window). Mphasis\'s own de-rating is shown as a sensitivity, not blended in; no growth premium is added; growth, returns and the street are tests of the result.',
      derivation: [
        ['1. Which history (window, trough and ownership checks)', `Before Apr-2021 Mphasis traded at ~${n1(preMed)}x forward earnings (Apr-2019 to Mar-2021 median), before the 2020-21 IT re-rating; the house window starts in Apr-2021, when BCP Topco IX took over Blackstone's holding. **Trough check:** EPS fell only once in the window (FY24 ₹82.3 vs ₹86.9, −5%), nowhere near half: no trough years. **Ownership check:** Blackstone sold 15.1% (Jun-2024) and 9.46% (Nov-2025) as secondary blocks; no new shares, no change in control, strategy or the per-share base. As in our LTM and Coforge reports, the since-deal windows are sensitivities, not the base`, 'Five-year window, as the rule says; the per-share base is unbroken'],
        ['2. Its own history', `House forwardMedian since Apr-2021: ${n1(F5R.med)}x on reported EPS. FY26 carried a ₹35.5 cr pre-tax Labour Codes charge (the other exceptional items in the window are small), so the base uses EPS before it (₹${n1(EPS26ADJ)} vs ₹${n1(EPS26)}): ${n1(F5A.med)}x, the same (25th-75th percentile ${n1(F5A.p25)}-${n1(F5A.p75)}x; range ${n1(F5A.min)}-${n1(F5A.max)}x; ${F5A.n} points). By year: ${byFy.map(([k, m]) => `${k} ${n1(m)}x`).join(', ')}. ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E`, `Starting point: ${n1(F5A.med)}x`],
        ['3. Sector factor, same window', `The eight IT peers' trailing P/E on ${ASOF_TXT} vs their own median since 30-Sep-2021: ${used(F5).map(fr).join(', ')}: median ${pc1(F5.pe)}. Mphasis itself (${pc1(F5.own.move)}) and Tech Mahindra (FY24 trough) excluded`, `${n1(F5A.med)}x × ${K5.toFixed(4)} = ${n1(F5A.med * K5)}x → **${peMult}x** (nearest half-turn)`],
        ['4. Sensitivities (not the base)', SENS.slice(1).map(s => `${s.k}: ${s.how} = ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)})`).join('; '), 'Reported EPS and both Blackstone windows give 16.5-17x: the base is robust; only Mphasis\'s own move or the street\'s multiple give more'],
        ['5. Growth and returns (test)', `We forecast ~${n1(epsCagrFwd)}% EPS growth a year in FY26-29E from ₹${n1(EPS26ADJ)} before one-offs (FY21-26: ${n1(epsCagr5)}% on profit before exceptional items). A Gordon-growth P/E at a ${n1(V.ke)}% cost of equity and ~${n1(X.roeFwd)}% ROE: ${n1(justified(6))}x for 6%, ${n1(justified(8))}x for 8%, ${n1(justified(10))}x for 10% long-run growth`, `${peMult}x already needs ~${n1(gNeed)}% long-run rupee earnings growth, above the ~6-7% we would assume for a mature IT firm: the rule is not harsh on Mphasis`],
        ['6. The street and the price', `Street 20-25x FY28E (ICICI Direct 20x, MOSL 21x, PL 22x, Nuvama 25x; BOBCAPS 16.2x forward). At ₹${n0(price)} Mphasis trades at ${n1(price / epsSep28)}x our Sep-28E, consistent with ~${n1(impliedG)}% a year rupee earnings growth forever`, `Our ${peMult}x sits next to BOBCAPS; the price is already close to it`],
      ],
      derivationSource: `Screener.in (P/E history, peers at the ${ASOF_TXT} close), Mphasis EPS before the FY26 Labour Codes charge, broker notes, GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: Math.round(F5R.med), label: `Median since Apr-2021 (reported EPS): ${n1(F5R.med)}x`, title: `One-year-forward P/E since Apr-2021: our ${peMult}x vs history`, yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr) plus net cash gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the P/E target: ${evMult}x is Mphasis's ${n1(FEV5.med)}x median forward EV/EBITDA since Apr-2021 × ${K5EV.toFixed(4)} (the peers' five-year EV/EBITDA move, −36.85%). The DCF (₹${n0(mv('dcf').value)}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% ${mv('dcf').vsTarget < 0 ? 'below' : 'above'}, at a 12.5% cost of equity with growth fading from ~10% to 6% over 15 years and a 5% terminal rate. Three methods, ₹${n0(Math.min(...X.BMV))}-${n0(Math.max(...X.BMV))}, all within 5% of today's price: Mphasis looks fairly valued. They are cross-checks, not blended into the target.`,
    }),
    factorTable,
    { exhibit: { type: 'line', title: `One-year-forward P/E since 2019: ~15x before 2021, ${n1(F5A.med)}x median since, ~17-18x now`, unit: 'Price ÷ next full-year EPS before the FY26 one-off (x)', x: fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E (GAM, EPS before one-off)', values: fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: F5A.med, text: `Median since Apr-2021: ${n1(F5A.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM EPS before the FY26 Labour Codes charge; GAM estimates FY27-29E' } },
    { exhibit: { type: 'table', title: 'Multiple sensitivities on our Sep-28E EPS (₹' + n1(epsSep28) + ')', head: ['Case', 'Arithmetic', 'Multiple', 'Value (₹)', 'vs CMP'], wide: [0], rows: SENS.map((s, i) => (i === 0 ? { hl: true, cells: [`**${s.k}**`, s.how, `**${s.m}x**`, `**${n0(s.v)}**`, `**${pc1(s.up)}**`] } : [s.k, s.how, `${s.m}x`, n0(s.v), pc1(s.up)])).concat([['EV/EBITDA, five-year window (cross-check)', `${n1(FEV5.med)}x × ${K5EV.toFixed(4)}`, `${MULT.ev.base}x`, n0(mv('ev').value), pc1((mv('ev').value / price - 1) * 100)]]), source: `GAM Research (MPHASIS.ctx2.js). Same-window factors: since 10-Jun-2024 ${pc1(FBW1.pe)}, since 18-Nov-2025 ${pc1(FBW2.pe)}. The street row applies 22x to our FY28E EPS.` } },
    ...require('./MPHASIS.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./MPHASIS.part4b') };
