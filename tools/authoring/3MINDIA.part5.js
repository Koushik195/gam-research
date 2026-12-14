// 3M India report, part 5: street view and valuation (derivation, peer-group flag, sensitivities, DCF, peers).
const X = require('./3MINDIA.ctx');
const { streetBlocks } = require('./valuation-blend');
const { ruleText } = require('../../src/ratings');
const { ME, C, D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, OWN, OWNP, byFY, fwd27, fwdNow, P, PEERS, dr5, drP, med5, SET, CUMI, SIX, MNC, sector5, sectorP, sectorEv, alt5, k, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ratingFor, ST, medTp, epsCagr, FM, trailCleanPe, trailRepPe, cleanEps } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100), dcfR = Math.round(mv('dcf').value / 10) * 10, IS = ST[0];
const rt = t => ratingFor((t / price - 1) * 100);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one broker, one dated target (₹${n0(medTp)}, March 2026), nothing since`,
  blocks: [
    { p: `${D.street.summary} So there is no real consensus: the "median target" is a single number, set when the stock was at ₹32,355, almost where it is now. ICICI Securities already warned then that the margin was at a decade high and the rupee was a threat. Q1FY27 proved the warning right.` },
    { p: `${D.street.older} ${D.street.notUsed}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'As cited; GAM Research' } },
  ],
};

const sRow = (name, calc, key) => [name, calc, `${ALT[key]}x`, n0(altTp[key]), up(altTp[key]), rt(altTp[key])];
const mult = m => `${n1(OWN.med)}x × ${(1 + m / 100).toFixed(3)}`;
const sensRows = [
  { hl: true, cells: ['**Base: own median × closest peers\' move**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `**${peMult}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', `**${rating}**`] },
  sRow(`Add Carborundum Universal to the peers (median ${pc1(alt5.cumi)})`, mult(alt5.cumi), 'withCumi'),
  sRow(`Closest peers plus the capital-goods six (${pc1(alt5.wide)})`, mult(alt5.wide), 'wide'),
  sRow(`Capital-goods six only: ${SIX.map(shortName).join(', ')} (${pc1(alt5.six)})`, mult(alt5.six), 'six'),
  sRow(`Foreign-owned manufacturers: ${MNC.map(shortName).join(', ')} (${pc1(alt5.mnc)})`, mult(alt5.mnc), 'mnc'),
  sRow(`Consumer-goods set, 11 companies (${pc1(alt5.fmcg)})`, mult(alt5.fmcg), 'fmcg'),
  sRow(`Shorter window: own median and peers' move since Apr-2024 (${pc1(sectorP)})`, `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, 'post24'),
  sRow('Reported EPS instead of clean EPS in the history', `${n1(FM.median)}x × ${k.toFixed(3)}`, 'reported'),
  sRow('No peer adjustment', `${n1(OWN.med)}x`, 'noMove'),
  sRow('ICICI Securities\' implied 50x on our Sep-28E EPS', '', 'street'),
];
const YRS = [2022, 2023, 2024, 2025, 2026, 2027];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the choice of peers decides the rating`,
  blocks: [
    ...streetBlocks(ME, {
      rating,
      streetIntro: 'The one broker sets its target with a **DCF** but explains it as a **forward P/E** (50x FY28E EPS), as it has done in every note we found (49x to 56x). The market also quotes 3M India on P/E. We therefore use P/E on Sep-28E earnings (half FY28E, half FY29E) and keep the DCF as a cross-check. Cash is small after the dividend and its income is already in EPS.',
      street: [[`${IS.broker} (23-Mar-26)`, IS.rating, IS.tp, IS.method, IS.multiple, IS.on, `${IS.thesis} [${IS.caveat}]`]],
      noOurEps: true,
      ourThesis: 'A good business on full margins, priced for more growth than a weak rupee allows',
      streetSource: 'ICICI Securities, "EBITDA margin at a decade peak, but INR depreciation risk lies ahead" (23-Mar-2026)',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since April 2021, on earnings before one-offs, and adjust it by how far similar companies\' P/Es now stand from their own five-year medians. Nothing else goes into the multiple.',
      derivation: [
        ['1. Its own history', `Median ${n1(OWN.med)}x since 1-Apr-2021 on clean EPS; middle half of the range ${n1(OWN.p25)}-${n1(OWN.p75)}x. By year: ${YRS.map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}. Now ${n1(fwdNow)}x FY28E (${n1(fwd27)}x FY27E). No trough years`, `Starting point: ${n1(OWN.med)}x`],
        ['2. One-offs', `On reported EPS the median would be ${n1(FM.median)}x, inflated by the FY25-26 tax settlements and by FY23 earnings that left the subsidiary out`, 'We use clean EPS'],
        ['3. Stable history?', `Median ${n1(OWNP.med)}x since Apr-2024 against ${n1(OWN.med)}x for the whole window`, 'Little changed: no separate window needed'],
        ['4. Peers\' move', `Trailing P/E on ${ASOF_TXT} against own five-year median: ${SET.map(s => `${shortName(s)} ${pc1(dr5[s])}`).join(', ')}; median ${pc1(sector5)}. Carborundum Universal left out: its profit has collapsed, so its P/E (${n0(P[CUMI].pe)}x) means little`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['5. Growth (check)', `~${Math.round(epsCagr)}% a year EPS growth FY26-29E before one-offs`, `${peMult}x is ${n1(peMult / epsCagr)} times growth: still not cheap`],
        ['6. Returns (check)', `ROE {{F.roe.1|pct}} in FY28E against an ${n1(V.ke)}% cost of equity`, 'Supports a premium to the market'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); GAM Research`,
      crossNote: `**What the cross-checks say.** EV/EBITDA (${evMult}x Sep-28E) gives ₹${n0(mv('ev').value)}, close to the P/E answer because it uses the same peers: their EV/EBITDA has moved ${pc1(sectorEv)} and 3M India's own median is ${n1(EVS.med)}x. Our DCF gives ₹${n0(dcfR)}, far below both, and far below ICICI Securities' DCF (₹${n0(IS.tp)}). The broker's cost of equity less terminal growth (11.0% − 5.0%) is no kinder than ours (${n1(V.ke)}% − 6.0%), so its higher value must come from stronger cash flows in between, which it does not show. The gap shows how much of any target rests on distant years.`,
    }),
    { exhibit: { type: 'table', title: 'The same method with other choices', head: ['Choice', 'Calculation', 'Multiple', 'Target (₹)', 'vs price', 'Rating it would give'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series' } },
    { callout: `**Flag: this rating depends on the peer group.** 3M India fits no sector. We use the four listed companies closest to it in products, customers or ownership, and their P/Es have fallen about a quarter. Adding Carborundum Universal gives ₹${n0(altTp.withCumi)} (${rt(altTp.withCumi)}); judging it against capital-goods or a wider foreign-owned group, whose P/Es have held up, gives ₹${n0(altTp.mnc)}-${n0(altTp.six)} (${rt(altTp.six)}). Our ${rating} is therefore a close call, not a strong one.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x (75th percentile × the peers' move) on Sep-28E EPS of ₹${n0(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n0(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (25th percentile × the peers' move) on Sep-28E EPS of ₹${n0(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { p: ruleText },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Closest peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'Latest-year revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => p.symbol === ME
      ? ['**3M India (P/E before one-offs)**', n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(trailCleanPe), '–', '–', n1(p.evEbitda), p.roe + '%']
      : [shortName(p.symbol) + (p.symbol === CUMI ? ' (not used)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), n1(med5[p.symbol]), pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Screener shows ${n1(P[ME].pe)}x for 3M India because it counts the Q3FY26 tax settlement; on reported EPS of the last four quarters it is ${n1(trailRepPe)}x. Schaeffler's median uses its standalone history (consolidated starts Feb-2023); its year ends in December.` } },
  ],
};
module.exports = { street, valuation };
