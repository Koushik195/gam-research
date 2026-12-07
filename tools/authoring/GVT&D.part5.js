// GE Vernova T&D report, part 5: street view and valuation (turnaround-window derivation, sensitivities, DCF, peers).
const X = require('./GVT&D.ctx');
const { streetBlocks } = require('./valuation-blend');
const { SYM, D, F, V, A, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, FM, OWN, OWNW, OWN23, OWN25, OWN12, OWN21, OWNPRE, byFY, fwdNow, trailPe, P, dr5, drB, med5, medB, SET, sectorB, sector5, sectorEv, subsets, k, k5, kEv, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, medTp, medTpPost, nBuy, nHold, nSell, sd, epsCagr, PEERS, EE_EXCLUDED, stMults, stMult, tpAt } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} positive, ${nHold} Hold, ${nSell} negative; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `${rup(D.street.summary)} The median of the notes published after the Q1FY27 results is ₹${n0(medTpPost)}. ${rup(D.street.older)}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who / source'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = (dr, s) => `${shortName(s)} ${pc1(dr[s])}`;
const sensRows = [
  ['**Base: own median since the 1-Apr-2024 break × same-window peer move (turnaround rule)**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['Own median since Apr-2021 (house window; FY23-forward loss dates have no P/E) × five-year move', `${n1(OWN21.med)}x × ${k5.toFixed(3)}`, `${ALT.since21}x`, n0(altTp.since21), up(altTp.since21)],
  ['Break dated 1-Apr-2023 (first date whose forward EPS, FY25, was at the new level) × same-window move', `${n1(OWN23.med)}x × ${(1 + subsets.w23 / 100).toFixed(3)}`, `${ALT.w23}x`, n0(altTp.w23), up(altTp.w23)],
  ['Post-re-rating window from 1-Apr-2025 × same-window move (1-Dec rule: sensitivity, flagged)', `${n1(OWN25.med)}x × ${(1 + subsets.w25 / 100).toFixed(3)}`, `${ALT.w25}x`, n0(altTp.w25), up(altTp.w25)],
  ['Last 12 months (all weekly closes) × same-window move', `${n1(OWN12.med)}x × ${(1 + subsets.r12 / 100).toFixed(3)}`, `${ALT.r12}x`, n0(altTp.r12), up(altTp.r12)],
  ['Base window on every weekly close', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, `${ALT.weekly}x`, n0(altTp.weekly), up(altTp.weekly)],
  ['Base window on FY26 EPS before the labour-code charge (₹50.03)', `${n1(OWNPRE.med)}x × ${k.toFixed(3)}`, `${ALT.preExc}x`, n0(altTp.preExc), up(altTp.preExc)],
  ['Peer move: electrical names only (CG Power, Thermax)', `${n1(OWN.med)}x × ${(1 + subsets.electricalB / 100).toFixed(3)}`, `${ALT.electrical}x`, n0(altTp.electrical), up(altTp.electrical)],
  ['Peer move: capital-goods names only', `${n1(OWN.med)}x × ${(1 + subsets.capgoodsB / 100).toFixed(3)}`, `${ALT.capgoods}x`, n0(altTp.capgoods), up(altTp.capgoods)],
  ['Peer move incl. the excluded names (ABB, Siemens, Hitachi, Schneider, BHEL, KEC)', `${n1(OWN.med)}x × ${(1 + subsets.withExclB / 100).toFixed(3)}`, `${ALT.withExcl}x`, n0(altTp.withExcl), up(altTp.withExcl)],
  ['No sector move (own median only; = bull multiple)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  [`Street: median disclosed P/E (${Math.min(...stMults)}-${Math.max(...stMults)}x) on our Sep-28E EPS`, '', `${stMult}x`, n0(tpAt(stMult)), up(tpAt(stMult))],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the price needs the post-2025 multiple to last`,
  blocks: [
    ...streetBlocks(SYM, {
      rating,
      streetIntro: 'Brokers value GE Vernova T&D on **P/E**, at 58-65x FY28E, Jun-28E, Sep-28E or Dec-28E earnings (MOSL averages its P/E value with a DCF). We use P/E on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A real turnaround and HVDC franchise, priced for peak margins and a multiple formed after the re-rating',
      streetSource: rup(D.street.src),
      derivationIntro: `GE Vernova T&D is a turnaround: EPS was a loss in FY20, FY22 and FY23, then ₹7.07 (FY24), ₹23.76 (FY25) and ₹48.17 (FY26). The market did not anticipate the jump, so forward P/E on realised EPS was ${n1(byFY(2025).med)}x in FY24 (on FY25 EPS); the trough rule removes only the dates whose forward year was a loss (FY23), so the since-2021 median (${n1(OWN21.med)}x) is dragged down by the pre-turnaround years. Following the house turnaround rule we start the own window at the break, 1-Apr-2024 (the first date whose last full year, FY24, was profitable after the losses and whose forward year, FY26, was at the new level), and pair it with the peers' move over the same window. Growth, peers and returns are checks only (§7c).`,
      derivation: [
        ['1. Its own history (from the break)', `One-year-forward P/E since 1-Apr-2024: median ${n1(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x; ${OWN.n} points). By forward year: FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x. Since Apr-2021 (house): ${n1(OWN21.med)}x`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move (same window)', `Peers (BHEL.ctx.js set) vs their own median since 1-Apr-2024 on ${ASOF_TXT}: ${SET.map(s => rrTxt(drB, s)).join(', ')}; median ${pc1(sectorB)}. Five-year move ${pc1(sector5)}. GE Vernova T&D itself: ${pc1(drB[SYM])}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on our numbers (street ~25-30%); FY24-26 growth came from margin, which we expect to ease`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth: full`],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; GE Vernova T&D ${n1(P[SYM].pe)}x trailing, ${n1(fwdNow)}x our FY28E`, `${peMult}x Sep-28E = ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E: still the top of the set`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 vs a ${n1(V.ke)}% cost of equity; {{F.roe.2|pct}} in FY29E on our numbers`, 'Exceptional returns today; they justify a premium, which the base already carries'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); peer set at the top of BHEL.ctx.js; GAM Research`,
      history: { field: 'eps', from: '2022-04-01', median: OWN.med, label: `Median since Apr-2024: ${n1(OWN.med)}x`, title: `One-year-forward P/E: our ${peMult}x vs history (loss-year forward dates not shown)`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since 1-Apr-2024 times the peers' EV/EBITDA move over the same window (${pc1(sectorEv)}), so it tells the same story. The DCF is lower still (₹${n0(Math.round(mv('dcf').value / 10) * 10)}): at a ${n1(V.ke)}% discount rate, 6% terminal growth and a margin fading to ${X.AS.dcf.fadeMarginTo}% (management's own baseline is 20%), cash flows support about two-thirds of the price. The price assumes today's scarcity margins and growth last much longer than our 15-year fade.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js' } },
    { callout: `**Window flag (turnaround and re-rating).** The stock re-rated inside the window: ${n1(byFY(2026).med)}x on FY26 EPS (Apr-24 to Mar-25), ${n1(byFY(2027).med)}x on FY27E (FY26) and ${n1(byFY(2028).med)}x on FY28E (since Apr-2026). The rule takes the median of the whole post-break window. Starting the window a year later (Apr-2025, after FY25 confirmed the new level) gives ${ALT.w25}x and ₹${n0(altTp.w25)} (${up(altTp.w25)}, HOLD); the last 12 months give ₹${n0(altTp.r12)}; the plain since-2021 rule gives ₹${n0(altTp.since21)}. We publish on the rule (1-Dec decision) and flag that the rating depends on the window. Even the street's own multiples on our EPS give ₹${n0(tpAt(stMult))}, below most targets, because our EPS is lower.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own post-break median, no sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile since the break × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27 (incl. the cash-pool loan)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Electrical-equipment and capital-goods peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median since Apr-24', 'vs that median', '5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === SYM ? '**GE Vernova T&D**' : `${shortName(p.symbol)}${EE_EXCLUDED[p.symbol] ? ' (excl.)' : ''}`, n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), ...(p.symbol === 'ABB' ? ['n.m.', 'n.m.', 'n.m.'] : [medB[p.symbol] ? n1(medB[p.symbol]) : '–', drB[p.symbol] == null ? '–' : pc1(drB[p.symbol]), med5[p.symbol] ? n1(med5[p.symbol]) : '–']), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; ABB and Siemens report on non-March years; n.m. = not meaningful (Screener's ABB P/E history is broken). Excluded from the sector move: ${Object.entries(EE_EXCLUDED).map(([s, why]) => `${shortName(s)} (${rup(why)})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
