// Persistent report, part 4: street view and valuation (street table, derivation with the per-peer factor table, forward
// P/E history, cross-checks, sensitivities, Nagarro pro-forma, scenarios, DCF, peers). Risks, glossary and notes in part4b.
const X = require('./PERSISTENT.ctx2');
const { streetBlocks } = require('./valuation-blend');
const { V, n0, n1, pc1, rup, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, F5A, F5R, FPA, FEV5, byFy, preRerate, fwdAdj, fwdNow, F5, K5, K5EV, MULT, SENS, NAG, P, PEERS, shortName, justified, solveG, impliedG, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, epsCagrFwd, epsCagr5, usdGrowth, ebitM, EPS26ADJ, UB } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`;
const used = f => f.rows.filter(r => !['PERSISTENT', 'TECHM'].includes(r.s));
const gNeed = solveG(peMult);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: mostly positive, targets ₹3,750-6,450, all on P/E, most at 32-37x FY28E',
  blocks: [
    { p: `Around the Q1FY27 results (3-4 Aug 2026) we count ${ST.length} brokers with a published view: ${nBuy} Buy/Accumulate, ${nHold} Hold and ${nSell} Sell. The ${tps.length} targets have a median of ₹${n0(medTp)} and an average of ₹${n0(avgTp)} (range ₹${n0(tps[0])}-${n0(tps.at(-1))}), mostly set with the stock at ~₹5,500-5,600; it was ₹${n0(price)} on ${ASOF_TXT}. Every house that discloses a method uses **P/E** on FY28E: MOSL 35x, ICICI Direct 37x (raised from 30x after the Nagarro announcement), PL 32x (downgraded to Accumulate on valuation), BOBCAPS a 16.9x target P/E with a Sell. Broker FY27E EPS ₹143-154 and FY28E ₹175-184 on the company basis; ours is ₹${n1(eps[0])} / ₹${n1(eps[1])}. The debate is not earnings; it is whether Persistent keeps a 30x+ multiple while its peers trade at 13-21x trailing.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: [
      ['Nagarro is "too big a bite": T&M-heavy (68%), lower-quality revenue, horizontal skills that cross-sell less well than the slides suggest', 'BOBCAPS (Aug-2026)'],
      ['The deal is strategically sound but expensive and execution-dependent; EPS-neutral at best near term', 'ICICI Direct (Jun-Aug 2026)'],
      ['Valuations stretched after the post-results rally; wage hike, hiring and AI investment cap margin near 16%', 'PL (3-Aug-2026)'],
      ['FX losses and delayed collections dented Q1 earnings and cash; FY27 EBIT at the low end of 16-17%', 'MOSL (3-Aug-2026)'],
      ['Industry-leading organic growth and record deal wins justify a premium', 'MOSL, ICICI Direct, ICICI Securities (Aug-2026)'],
    ].map(r => r.map(rup)), source: 'Broker notes and summaries to 30-Sep-2026' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own five-year median)', head: ['Peer', 'P/E now', 'Median since 30-Sep-21', 'Move', 'EV/EBITDA now', 'Median since 30-Sep-21', 'Move'], rows: [
  ...F5.rows.map(r => { const ex = r.s === 'PERSISTENT' ? ' (excluded: subject)' : r.s === 'TECHM' ? ' (excluded: FY24 trough)' : '';
    return [shortName(r.s) + ex, n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]; }),
  { hl: true, cells: ['**Factor: median of the eight peers**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`] },
], source: 'Screener.in P/E and EV/EBITDA history; current multiples from asof-peers at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). Tech Mahindra shown for reference only.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}`,
  blocks: [
    ...streetBlocks('PERSISTENT', {
      rating,
      streetIntro: 'Every broker that discloses a method values Persistent on **P/E** on FY28E. We use the same method, applied to the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year: our EPS is close to the street\'s, so the gap to our target is almost all multiple.',
      street: ST.map(s => { const m = /(\d+(\.\d+)?)x/.exec(s.method || ''); return [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, m ? 'P/E' : 'n.d.', m ? `${m[1]}x` : '–', m ? (/FY28/.test(s.method) ? 'FY28E' : '–') : '–', rup(s.note || '')]; }),
      ourThesis: 'Best-in-class growth, but priced for it; the sector de-rating applies to Persistent too, and Nagarro adds risk',
      streetSource: 'Broker PDFs (PL, ICICI Direct, BOBCAPS) and DSIJ / Trendlyne summaries (MOSL, ICICI Securities, Deven Choksey, Axis Direct). n.d. = not disclosed in what we could read.',
      derivationIntro: 'We start from Persistent\'s own one-year-forward P/E and adjust it only for how far the IT sector has de-rated (PLAYBOOK 7c): own five-year median × (1 + the peers\' median move over the same window). Persistent\'s own, smaller de-rating is shown as a sensitivity, not blended in; no growth premium is added; growth, returns and the street are tests of the result.',
      derivation: [
        ['1. Which history (the regime check)', `Before 2020 Persistent traded at ~${n1(preRerate.med)}x forward earnings (Apr-2019 to Sep-2020 median) while USD growth was 2-5%; it re-rated to 30x+ in 2020-21 as growth jumped to 13% and then 35%. The house five-year window starts in Apr-2021, after most of the re-rating; the first few points (Apr-Jun 2021, 16-20x) sit at its tail. Regime check: the window from Oct-2021 (after the re-rating) gives a median of ${n1(FPA.med)}x and, with the same-window factor, the same ${half2(FPA.med * K5)}x. EPS rose every year in the window: no trough years`, 'Five-year window, as the rule says; no break inside it that changes the answer'],
        ['2. Its own history', `House forwardMedian since Apr-2021: ${n1(F5R.med)}x on reported EPS. FY26 carried an ₹89 cr pre-tax Labour Codes charge (other exceptional items in the window are earn-out remeasurements under 2.5% of profit), so the base uses EPS before it: ${n1(F5A.med)}x (25th-75th percentile ${n1(F5A.p25)}-${n1(F5A.p75)}x; range ${n1(F5A.min)}-${n1(F5A.max)}x; ${F5A.n} points). By year: ${byFy.map(([k, m]) => `${k} ${n1(m)}x`).join(', ')}. ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E`, `Starting point: ${n1(F5A.med)}x`],
        ['3. Sector factor, same window', `The eight IT peers' trailing P/E on ${ASOF_TXT} vs their own median since 30-Sep-2021: ${used(F5).map(fr).join(', ')}: median ${pc1(F5.pe)}. Persistent itself (${pc1(F5.own.move)}) and Tech Mahindra (FY24 trough) excluded`, `${n1(F5A.med)}x × ${K5.toFixed(4)} = ${n1(F5A.med * K5)}x → **${peMult}x** (nearest half-turn)`],
        ['4. Sensitivities (not the base)', SENS.slice(1).map(s => `${s.k}: ${s.how} = ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)})`).join('; '), 'Reported EPS and the post-re-rating window give the same multiple; only Persistent\'s own move or the street\'s multiple give more'],
        ['5. Growth and returns (test)', `We forecast ~${n1(epsCagrFwd)}% EPS growth a year in FY26-29E from ₹${n1(EPS26ADJ)} before one-offs (FY21-26: ${n1(epsCagr5)}% on profit before exceptional items). A Gordon-growth P/E at a ${n1(V.ke)}% cost of equity and ~${n1(X.roeFwd)}% ROE: ${n1(justified(6))}x for 6%, ${n1(justified(8))}x for 8%, ${n1(justified(10))}x for 10% long-run growth`, `${peMult}x already needs ~${n1(gNeed)}% long-run rupee earnings growth, well above the ~6-7% we would assume for a mature IT firm: the rule is not harsh on Persistent`],
        ['6. The street and the price', `Street 32-37x FY28E (MOSL 35x, PL 32x, ICICI Direct 37x; BOBCAPS 16.9x). At ₹${n0(price)} Persistent trades at ${n1(price / epsSep28)}x our Sep-28E, consistent with ~${n1(impliedG)}% a year rupee earnings growth forever`, `Our ${peMult}x sits between BOBCAPS and the rest; the price needs the 2024-25 premium to return`],
      ],
      derivationSource: `Screener.in (P/E history, peers at the ${ASOF_TXT} close), Persistent EPS before the FY26 Labour Codes charge, broker notes, GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: Math.round(F5R.med), label: `Median since Apr-2021 (reported EPS): ${n1(F5R.med)}x`, title: `One-year-forward P/E since Apr-2021: our ${peMult}x vs history`, yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr) plus net cash gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the P/E target: ${evMult}x is Persistent's ${n1(FEV5.med)}x median forward EV/EBITDA since Apr-2021 × (1 ${pc1(F5.ev)}), the peers' five-year EV/EBITDA move. The DCF (₹${n0(mv('dcf').value)}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% ${mv('dcf').vsTarget < 0 ? 'below' : 'above'}, at a 12.5% cost of equity with growth fading from ~16% to 6% over 15 years and a 5% terminal rate. Three methods, ₹${n0(Math.min(...X.BMV))}-${n0(Math.max(...X.BMV))}: none supports today's price. They are cross-checks, not blended into the target.`,
    }),
    factorTable,
    { exhibit: { type: 'line', title: 'One-year-forward P/E since 2019: ~10x before the re-rating, 33x median since, ~30x now', unit: 'Price ÷ next full-year EPS before the FY26 one-off (x)', x: fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E (GAM, EPS before one-off)', values: fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: F5A.med, text: `Median since Apr-2021: ${n1(F5A.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (post-split basis); GAM EPS before the FY26 Labour Codes charge; GAM estimates FY27-29E' } },
    { exhibit: { type: 'table', title: 'Multiple sensitivities on our Sep-28E EPS (₹' + n1(epsSep28) + ')', head: ['Case', 'Arithmetic', 'Multiple', 'Value (₹)', 'vs CMP'], wide: [0], rows: SENS.map((s, i) => (i === 0 ? { hl: true, cells: [`**${s.k}**`, s.how, `**${s.m}x**`, `**${n0(s.v)}**`, `**${pc1(s.up)}**`] } : [s.k, s.how, `${s.m}x`, n0(s.v), pc1(s.up)])).concat([['EV/EBITDA, five-year window (cross-check)', `${n1(FEV5.med)}x × ${K5EV.toFixed(4)}`, `${MULT.ev.base}x`, n0(mv('ev').value), pc1((mv('ev').value / price - 1) * 100)]]), source: 'GAM Research (PERSISTENT.ctx2.js). The street row applies 34.5x to our FY28E EPS.' } },
    ...require('./PERSISTENT.part4a').blocks,
  ],
};
function half2(x) { return Math.round(x * 2) / 2; }

module.exports = { street, valuation, ...require('./PERSISTENT.part4b') };
