// Transformers & Rectifiers report, part 5: street view and valuation (house-window derivation, regime-break flag,
// sensitivities, DCF, peers).
const X = require('./TARIL.ctx');
const { streetBlocks } = require('./valuation-blend');
const { SYM, D, F, V, A, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, OWN, OWNW, OWN23, OWNPREB, OWN24, OWN25, OWN12, OWNPRE, epsPreWb, byFY, fwdNow, P, dr5, drB, med5, SET, sector5, sectorEv, subsets, k, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, latest, medTp, nBuy, nHold, nSell, sd, epsCagr, PEERS, EE_EXCLUDED, tpAt } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc(Math.round((t / price - 1) * 100) || 0);
const dcfV = Math.round(mv('dcf').value / 5) * 5;
const kx = x => (1 + x / 100).toFixed(3);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy, ${nSell} Reduce; targets ₹${n0(Math.min(...latest.map(s => s.tp)))}-${n0(Math.max(...latest.map(s => s.tp)))}, median ₹${n0(medTp)}`,
  blocks: [
    { p: `${rup(D.street.summary)} ${rup(D.street.older)}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who / source'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = (dr, s) => `${shortName(s)} ${pc1(dr[s])}`;
const sensRows = [
  ['**Base: own median since Apr-2021 × five-year peer move (the rule; no trough year)**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['**Regime-break flag: own median since 1-Apr-2023 (first dates whose next full-year EPS is at the new level) × same-window peer move**', `${n1(OWN23.med)}x × ${kx(subsets.w23)}`, `${ALT.w23}x`, n0(altTp.w23), up(altTp.w23)],
  ['Since 1-Apr-2024 (forward EPS at the new level, boom prices) × same-window move', `${n1(OWN24.med)}x × ${kx(subsets.w24)}`, `${ALT.w24}x`, n0(altTp.w24), up(altTp.w24)],
  ['Since 1-Apr-2025 × same-window move', `${n1(OWN25.med)}x × ${kx(subsets.w25)}`, `${ALT.w25}x`, n0(altTp.w25), up(altTp.w25)],
  ['Last 12 months (all weekly closes) × same-window move', `${n1(OWN12.med)}x × ${kx(subsets.r12)}`, `${ALT.r12}x`, n0(altTp.r12), up(altTp.r12)],
  ['Apr-2021 to Mar-2023 only × five-year move', `${n1(OWNPREB.med)}x × ${k.toFixed(3)}`, `${ALT.preBreak}x`, n0(altTp.preBreak), up(altTp.preBreak)],
  ['House window on every weekly close', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, `${ALT.weekly}x`, n0(altTp.weekly), up(altTp.weekly)],
  [`House window on FY26 EPS before the write-backs in other income (₹${epsPreWb.toFixed(2)})`, `${n1(OWNPRE.med)}x × ${k.toFixed(3)}`, `${ALT.preExc}x`, n0(altTp.preExc), up(altTp.preExc)],
  ['Peer move: electrical names only (CG Power, Thermax)', `${n1(OWN.med)}x × ${kx(subsets.electrical)}`, `${ALT.electrical}x`, n0(altTp.electrical), up(altTp.electrical)],
  ['Peer move: capital-goods names only', `${n1(OWN.med)}x × ${kx(subsets.capgoods)}`, `${ALT.capgoods}x`, n0(altTp.capgoods), up(altTp.capgoods)],
  ['Peer move incl. excluded names with a usable series (Siemens, Hitachi, GE Vernova T&D, Schneider, BHEL, KEC)', `${n1(OWN.med)}x × ${kx(subsets.withExcl)}`, `${ALT.withExcl}x`, n0(altTp.withExcl), up(altTp.withExcl)],
  ['Peer move: transformer maker only (Voltamp)', `${n1(OWN.med)}x × ${kx(subsets.voltamp)}`, `${ALT.voltamp}x`, n0(altTp.voltamp), up(altTp.voltamp)],
  ['Peer move: transformer makers (Voltamp, CG Power)', `${n1(OWN.med)}x × ${kx(subsets.transf)}`, `${ALT.transf}x`, n0(altTp.transf), up(altTp.transf)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  ...ST.filter(s => /P\/E/.test(s.method || '')).map(s => { const m = parseFloat(s.multiple); return [`Street: ${s.broker}'s ${m}x on our Sep-28E EPS`, '', `${m}x`, n0(tpAt(m)), up(tpAt(m))]; }),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; a ${rating} on the house rule, with a window flag`,
  blocks: [
    ...streetBlocks(SYM, {
      rating,
      streetIntro: 'Every broker that discloses a method uses **P/E**: ICICI Direct 21x and Nuvama 25x FY28E (both Reduce), Sushil Finance 35x FY29E (Buy, a 24-30 month view). InCred (Reduce) did not disclose its method in the press report we could read. We use P/E on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'Strong demand at a fair price; execution, cash and governance unproven',
      streetSource: rup(D.street.src),
      derivationIntro: `We start from the stock's own one-year-forward P/E since Apr-2021, adjust it by how far the peer set's P/E sat from its own five-year median on ${ASOF_TXT}, and nothing else (§7c). Growth, peers and returns are checks only. The one real judgement is the window, tested in rows 2 and 4.`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E since Apr-2021: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; ${OWN.n} points). By period: ${[[2023, 'FY22'], [2024, 'FY23'], [2025, 'FY24'], [2026, 'FY25'], [2027, 'FY26']].map(([y, l]) => `${l} ${n1(byFY(y).med)}x`).join(', ')}, since Apr-2026 ${n1(byFY(2028).med)}x; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Trough and turnaround tests', 'No trough year: forward EPS never fell below half the prior three-year high. Turnaround rule (a jump from a loss or near-zero EPS): EPS was near zero in FY20-22 (₹0.02-0.53, ROE 0-4%), but the two years before the FY25 jump were FY23-24, at ₹1.54-1.56 and a 9-11% ROE: low but normal. The first forward EPS in the window is FY23, so near-zero earnings never enter the median', 'Rule does not apply; window stays at Apr-2021'],
        ['3. Sector move (five-year)', `Peers (electrical-equipment and capital-goods set) vs their own five-year median on ${ASOF_TXT}: ${SET.map(s => rrTxt(dr5, s)).join(', ')}; median ${pc1(sector5)}. TARIL itself: ${pc1(dr5[SYM])}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Regime break (flag)', `The multiple stepped up with the EPS jump: ~10-18x before Apr-2024, 44-53x in the FY25-26 boom, ${n1(byFY(2028).med)}x since. Since 1-Apr-2023 the median is ${n1(OWN23.med)}x; peers moved ${pc1(subsets.w23)} over the same window → ${ALT.w23}x, ₹${n0(altTp.w23)}`, 'Shown, not used for the target'],
        ['5. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on our numbers; ICICI Direct ~24% (FY26-28E)`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth: fair if growth is delivered`],
        ['6. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Voltamp ${n1(P.VOLTAMP.pe)}x; TARIL ${n1(P[SYM].pe)}x trailing, ${n1(fwdNow)}x our FY28E`, `${peMult}x Sep-28E = ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E: a discount to most of the set, for weaker cash flow and governance`],
        ['7. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 vs a ${n1(V.ke)}% cost of equity; {{F.roe.2|pct}} in FY29E on our numbers; but little free cash flow`, 'Returns above the cost of equity, not exceptional; no premium'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); peer set at the top of BHEL.ctx.js; GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median since Apr-2021: ${n1(OWN.med)}x`, title: `One-year-forward P/E: our ${peMult}x vs history (${n1(fwdNow)}x on 30-Sep-2026; chart is every fifth week)`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA less net debt) gives ₹${n0(mv('ev').value)}: ${evMult}x is the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}). It is lower than the P/E answer because net debt builds in our forecasts and because interest swallowed much of EBITDA in the early years, so the stock looked cheaper on EBITDA than on profit. The DCF is far lower (₹${n0(dcfV)}): at a ${n1(V.ke)}% discount rate, 5.5% terminal growth and a margin fading to ${X.AS.dcf.fadeMarginTo}%, with working capital held at FY26's ~50% of revenue, growth eats most of the cash the business earns. On cash flows the price is not supported unless working capital falls toward management's 120-130 day target. Both cross-checks point below the target, not above it.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js; Voltamp (standalone) fetched for this report' } },
    { callout: `**Regime-break flag, and why this is a close call.** TARIL's EPS jumped from ₹1.56 (FY24) to ₹7.14 (FY25) and the stock re-rated with it. The house window since Apr-2021 mixes ~10-18x before the jump, 44-53x in the 2024-25 transformer boom and ${n1(byFY(2028).med)}x since Apr-2026; its median is ${n1(OWN.med)}x, close to today's ${n1(fwdNow)}x. If we counted only the years since Apr-2023 the method would give ${ALT.w23}x and ₹${n0(altTp.w23)} (${up(altTp.w23)}, a BUY); since Apr-2025 ₹${n0(altTp.w25)}, and the last 12 months ₹${n0(altTp.r12)}. We publish on the rule and flag the gap: the rating depends on the window. The ${rating} is also near the line (BUY starts at +15%): one more turn of P/E would cross it. Against that, the DCF, EV/EBITDA and three of the four brokers sit at or below our target, and the higher post-2023 multiples were mostly paid before the guidance misses and the World Bank case.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own 75th percentile since Apr-2021 × the sector move, a return toward the 2024-25 boom multiple) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (own 25th percentile since Apr-2021 × the sector move, the FY22-24 level) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27 (negative = net debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      ['DCF value at Mar-27 (rounded)', '{{dcf.intrinsicTp|inr}}'], { hl: true, cells: ['**Rolled forward 6 months at the cost of equity (used in the cross-checks)**', '**₹' + n0(mv('dcf').value) + '**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Electrical-equipment, capital-goods and transformer peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median', 'vs that median', 'vs median since Apr-23', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === SYM ? '**Transformers & Rectifiers**' : `${shortName(p.symbol)}${EE_EXCLUDED[p.symbol] ? ' (excl.)' : p.symbol === 'VOLTAMP' ? ' (sensitivity)' : ''}`, n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), ...(p.symbol === 'ABB' ? ['n.m.', 'n.m.', 'n.m.'] : [med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), drB[p.symbol] == null ? '–' : pc1(drB[p.symbol])]), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; ABB and Siemens report on non-March years; n.m. = not meaningful (Screener's ABB P/E history is broken). Excluded from the sector move: ${Object.entries(EE_EXCLUDED).map(([s, why]) => `${shortName(s)} (${rup(why)})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
