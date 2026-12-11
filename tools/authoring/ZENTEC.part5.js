// Zen Technologies report, part 5: street view and valuation (turnaround-rule derivation, sensitivities, DCF, peers).
const X = require('./ZENTEC.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, FM, OWN, OWNW, OWN21, OWN24, OWN25, OWN12, OWNPRE, byFY, fwd, fwdNow, trailPe, P, drB, dr5, medB, med5, SET, EXCL, sectorB, sector5, sectorEv, subsets, k, k5, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, fwdEvNow, mv, rating, ST, latest, medTp, nBuy, nHold, stMults, stMult, stEps28, sd, epsCagr, PEERS, DEF_EXCLUDED, tpAt, epsRep, fyOf, stat, half, BREAK, fy26Trough } = X;
const peMult = MULT.base, evMult = evMULT.base;
const vs = t => pc((t / price - 1) * 100);
const fy = y => `FY${y - 2000} ${n1(byFY(y).med)}x`;
// Sensitivity: since the break, leaving out dates whose forward year was FY26 (EPS fell 31%: the realised forward P/E of ~78x
// reflects earnings that did not arrive, not what the market paid for expected earnings).
const OWNX26 = stat(fwd.filter(([d]) => fyOf(d) !== 2026), BREAK), exFy26 = half(OWNX26.med * k);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${latest.length} positive, median target ₹${n0(medTp)}; all on P/E FY28E at 30-40x`,
  blocks: [
    { p: `${rup(D.street.summary)} The median target (₹${n0(medTp)}) is ${vs(medTp)} from the ${ASOF_TXT} close (₹${n0(price)}). The targets cluster tightly (₹1,600-2,170) because the brokers apply lower multiples (30-40x) to higher EPS (implied FY28E ₹53-58) than we do. ${rup(D.street.notFound)}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, company calls and filings to 30-Sep-2026' } },
  ],
};

const row = (label, deriv, m, t) => [label, deriv, `${m}x`, n0(t), vs(t)];
const sensRows = [
  row('**Base: own median since the 1-Apr-2023 break × same-window peer move (turnaround rule)**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, peMult, V.tp),
  row('Since Apr-2021 (house forwardMedian, no trough years caught) × five-year peer move', `${n1(OWN21.med)}x × ${k5.toFixed(3)}`, ALT.since21, altTp.since21),
  row('Since the break, every weekly close (not every 5th)', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, ALT.weekly, altTp.weekly),
  row('Since the break, leaving out dates priced on FY26 (the year EPS fell)', `${n1(OWNX26.med)}x × ${k.toFixed(3)}`, exFy26, tpAt(exFy26)),
  row('Own median since 1-Apr-2024 × same-window peer move', `${n1(OWN24.med)}x × ${(1 + subsets.w24 / 100).toFixed(3)}`, ALT.w24, altTp.w24),
  row('Own median since 1-Apr-2025 × same-window peer move', `${n1(OWN25.med)}x × ${(1 + subsets.w25 / 100).toFixed(3)}`, ALT.w25, altTp.w25),
  row('Last 12 months × same-window peer move', `${n1(OWN12.med)}x × ${(1 + subsets.r12 / 100).toFixed(3)}`, ALT.r12, altTp.r12),
  row('Pre-break only (Apr-2021 to Mar-2023) × five-year move', `${n1(OWNPRE.med)}x × ${k5.toFixed(3)}`, ALT.preBreak, altTp.preBreak),
  row('Peer move: BEL, HAL, BDL only', `${n1(OWN.med)}x × ${(1 + subsets.electronics / 100).toFixed(3)}`, ALT.electronics, altTp.electronics),
  row('Peer move incl. excluded names (Cochin, BEML, Data Patterns)', `${n1(OWN.med)}x × ${(1 + subsets.withExcl / 100).toFixed(3)}`, ALT.withExcl, altTp.withExcl),
  row(`Street: median disclosed multiple (${Math.min(...stMults)}-${Math.max(...stMults)}x) on our Sep-28E EPS`, '', stMult, tpAt(stMult)),
  row(`Street multiple on the street's median implied FY28E EPS (₹${n1(stEps28)})`, `${stMult}x × ₹${n1(stEps28)}`, stMult, tpAt(stMult, stEps28)),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; a higher multiple than the street on lower earnings`,
  blocks: [
    ...streetBlocks('ZENTEC', {
      rating,
      streetIntro: 'Every broker that discloses a method values Zen on **P/E on FY28E (Motilal Oswal: Sep-28E) EPS**, at 30-40x. We use the same method on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our FY28E EPS.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A niche leader whose earnings rebuild with the order book; we are below the street on EPS but the stock\'s own history supports a higher multiple',
      streetSource: rup(D.street.src),
      derivationIntro: `Zen's earnings broke structurally upward inside the five-year window: EPS was ₹0.39 in FY21 and ₹0.25 in FY22, then ₹5.38, ₹15.22 and ₹31.04 in FY23-25 (₹21.43 in FY26). The house trough rule does not catch the pre-break dates (their forward years, FY23-24, were not troughs), so the since-2021 median mixes the market's pricing of a near-zero-profit company with today's business. Under the house turnaround rule (as applied to Schneider Electric Infrastructure and GE Vernova T&D) the own window starts at the break, 1-Apr-2023 (the first date whose last completed year, FY23, and forward year, FY25, were both at the new level), and is paired with the defence peers' move over the same window. Nothing else (§7c). We also checked FY26: EPS fell 31% but stayed above half the FY23-25 peak (₹15.52), so it is ${fy26Trough ? '' : 'not '}a trough year.`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E (house grid, every 5th weekly close): median ${n1(OWN.med)}x since 1-Apr-2023 (${OWN.n} points); 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by forward year ${[2025, 2026, 2027, 2028].map(fy).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E. Since Apr-2021 (house forwardMedian): ${n1(FM.median)}x, trough years ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Defence peers (HAL.ctx.js set) vs their own median trailing P/E since 1-Apr-2023 on ${ASOF_TXT}: ${SET.map(s => `${shortName(s)} ${pc1(drB[s])}`).join(', ')}; median ${pc1(sectorB)}. Zen itself ${pc1(drB.ZENTEC)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on our numbers (street higher); FY23-25 EPS grew ~140% a year off a tiny base`, 'Supports a high multiple only if the order recovery holds'],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Zen ${n1(P.ZENTEC.pe)}x (depressed FY26-27 EPS)`, `${peMult}x Sep-28E = ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E: within the range of defence names on forward earnings`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 (cash-heavy) against a ${n1(V.ke)}% cost of equity; ~{{F.roe.1|pct}} in FY28E on our forecasts`, 'Returns do not justify the multiple on their own; growth must'],
        ['6. Sensitivity (not used)', `Since Apr-2021 × the five-year peer move (${pc1(sector5)}): ${ALT.since21}x, ₹${n0(altTp.since21)}; leaving out the FY26-priced dates: ${exFy26}x, ₹${n0(tpAt(exFy26))}`, 'Shown below'],
      ],
      derivationSource: `Screener.in (weekly prices, EPS and P/E history to ${ASOF_TXT}); HAL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(Math.round(mv('ev').value / 5) * 5)}: ${evMult}x is the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2023 (bank deposits and the QIP cash counted as cash) times the peers' EV/EBITDA move (${pc1(sectorEv)}); it trades at ${n1(fwdEvNow)}x our FY28E EBITDA today. The DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) is far lower: at a ${n1(V.ke)}% discount rate and working capital held at FY26's ${Math.round(F.owcPct)}% of revenue, growth absorbs most of the cash it creates. If working capital settles at the 140-150 days management targets, the DCF rises materially; it is a cross-check, not the target, but it shows the price assumes years of fast growth.`,
    }),
    { pair: [
      { type: 'line', title: `One-year-forward P/E since Apr-2021: our ${peMult}x vs history`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.filter(x => x[0] >= X.FROM).map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.filter(x => x[0] >= X.FROM).map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2023: ${n1(OWN.med)}x` }, { v: OWN21.med, text: `Since Apr-2021: ${n1(OWN21.med)}x` }], source: 'Screener.in prices (every 5th week); actual EPS, GAM EPS for FY27-28E' },
      { type: 'hbar', title: `Peers vs their own medians since Apr-2023: median ${pc1(sectorB)}`, unit: 'Trailing P/E on 30-Sep-2026 vs median since 1-Apr-2023 (%)', x: SET.map(shortName), series: [{ name: 'Move', values: SET.map(s => Math.round(drB[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in P/E series; HAL.ctx.js peer set' },
    ] },
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per HAL.ctx.js' } },
    { callout: `**Which window, and why it hardly matters here.** The turnaround rule gives ${peMult}x; the since-2021 window with the five-year peer move gives ${ALT.since21}x, because the low pre-break multiples are offset by the sector's larger five-year re-rating (${pc1(sector5)} vs ${pc1(sectorB)}). The real caveat is the FY26-priced dates: through FY25 the stock traded at ~${n1(byFY(2026).med)}x the EPS FY26 actually delivered (the earnings did not come). Leaving those dates out gives ${exFy26}x and ₹${n0(tpAt(exFy26))}, a ${require('../../src/ratings').ratingFor((tpAt(exFy26) / price - 1) * 100)} on our rule. The brokers' 30-40x on their higher EPS gives ₹${n0(tpAt(stMult, stEps28))}, close to our target.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own median since the break, no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th-percentile forward P/E since the break × the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27 (incl. bank deposits)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed defence peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median P/E since Apr-23', 'vs median', '5-yr move', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ZENTEC' ? '**Zen Technologies**' : `${shortName(p.symbol)}${EXCL.includes(p.symbol) ? ' (excl.)' : ''}`, n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), medB[p.symbol] ? n1(medB[p.symbol]) : '–', drB[p.symbol] != null ? pc1(drB[p.symbol]) : '–', dr5[p.symbol] != null ? pc1(dr5[p.symbol]) : '–', n1(p.evEbitda), p.roe != null ? n1(p.roe) + '%' : '–']), source: `Screener.in at the 30-Sep-2026 close (asof-peers); excluded: ${EXCL.map(s => `${shortName(s)} (${DEF_EXCLUDED[s].split(':')[0]})`).join(', ')}` } },
  ],
};
module.exports = { street, valuation, OWNX26, exFy26 };
