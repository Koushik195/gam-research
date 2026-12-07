// BHEL report, part 5: street view and valuation (turnaround-window derivation, sensitivities, DCF, peers).
const X = require('./BHEL.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, FM, OWN, OWNW, OWNT, OWN12, OWN21, byFY, fwdNow, trailPe, P, dr5, drB, med5, medB, SET, sectorB, sector5, subsets, k, k5, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, DCFALT, mv, rating, ST, medTp, nBuy, nHold, nSell, sd, epsCagr, PEERS, EE_EXCLUDED, stMults, stMult, tpAt } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} positive, ${nHold} neutral, ${nSell} negative; median target ₹${n0(medTp)}`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, company filings to 30-Sep-2026' } },
  ],
};

const rrTxt = (dr, s) => `${shortName(s)} ${pc1(dr[s])}`;
const sensRows = [
  ['**Base: own median since the 1-Apr-2024 break × same-window peer move (turnaround rule)**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  [`Own median since Apr-2021, ${FM.troughYears.join(', ')} left out (house window) × five-year move`, `${n1(OWN21.med)}x × ${k5.toFixed(3)}`, `${ALT.since21}x`, n0(altTp.since21), up(altTp.since21)],
  ['Same window on every weekly close', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, `${ALT.weekly}x`, n0(altTp.weekly), up(altTp.weekly)],
  ['Trailing-based break (from 1-Apr-2026, FORCEMOT analogue; 6 months) × same-window move', `${n1(OWNT.med)}x × ${(1 + subsets.trail / 100).toFixed(3)}`, `${ALT.trail}x`, n0(altTp.trail), up(altTp.trail)],
  ['Last 12 months × same-window move', `${n1(OWN12.med)}x × ${(1 + subsets.r12 / 100).toFixed(3)}`, `${ALT.r12}x`, n0(altTp.r12), up(altTp.r12)],
  ['Peer move: electrical names only (CG Power, Thermax)', `${n1(OWN.med)}x × ${(1 + subsets.electricalB / 100).toFixed(3)}`, `${ALT.electrical}x`, n0(altTp.electrical), up(altTp.electrical)],
  ['Peer move: capital-goods names only', `${n1(OWN.med)}x × ${(1 + subsets.capgoodsB / 100).toFixed(3)}`, `${ALT.capgoods}x`, n0(altTp.capgoods), up(altTp.capgoods)],
  ['Peer move incl. the excluded names (ABB, Siemens, Hitachi, GE Vernova T&D, Schneider, KEC)', `${n1(OWN.med)}x × ${(1 + subsets.withExclB / 100).toFixed(3)}`, `${ALT.withExcl}x`, n0(altTp.withExcl), up(altTp.withExcl)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  [`Street: median disclosed P/E (${Math.min(...stMults)}-${Math.max(...stMults)}x) on our Sep-28E EPS`, '', `${stMult}x`, n0(tpAt(stMult)), up(tpAt(stMult))],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the price already discounts the turnaround`,
  blocks: [
    ...streetBlocks('BHEL', {
      rating,
      streetIntro: 'Most brokers value BHEL on **P/E**, on FY28E or Sep-28E earnings (25-40x); Kotak uses a reverse valuation. We use P/E on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'The turnaround is real and largely in the price; execution and the cycle carry the risk',
      streetSource: rup(D.street.src),
      derivationIntro: 'BHEL is a turnaround: EPS was a loss in FY20-21 and ₹0.81-1.88 in FY22-25, then ₹4.60 in FY26 and ~₹9 on our FY27E. On near-zero forward EPS the P/E was 46-156x, and the trough rule removes only FY24, so the since-2021 median overstates the multiple. Following the house turnaround rule we start the own window at the break, 1-Apr-2024 (the first date whose one-year-forward EPS, FY26, is at the new level), and pair it with the peers\' move over the same window. Growth, peers and returns are checks only (§7c).',
      derivation: [
        ['1. Its own history (from the break)', `One-year-forward P/E since 1-Apr-2024: median ${n1(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x; ${OWN.n} points). By forward year: FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x. Since Apr-2021 (house): ${n1(OWN21.med)}x with FY24 left out; FY25-forward ${n1(byFY(2025).med)}x on EPS of ₹1.53`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move (same window)', `Peers (BHEL.ctx.js set) vs their own median since 1-Apr-2024 on ${ASOF_TXT}: ${SET.map(s => rrTxt(drB, s)).join(', ')}; median ${pc1(sectorB)}. Five-year move ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E from a low base; most of it is margin recovery`, 'High growth, but cyclical and early: no case for a premium'],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; BHEL ${n1(P.BHEL.pe)}x trailing, ${n1(fwdNow)}x our FY28E`, `${peMult}x Sep-28E = ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E: above L&T, below CG Power and Thermax on trailing earnings`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 vs a ${n1(V.ke)}% cost of equity; {{F.roe.2|pct}} in FY29E on our numbers`, 'Returns only now approaching the cost of capital'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); peer set at the top of BHEL.ctx.js; GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median since Apr-2024: ${n1(OWN.med)}x`, title: `One-year-forward P/E: our ${peMult}x vs history (near-zero EPS before FY26)`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is BHEL's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since 1-Apr-2024 times the same sector move, so it tells the same story. The DCF is far lower (₹${n0(Math.round(mv('dcf').value / 10) * 10)}): at a ${n1(V.ke)}% discount rate, with margins fading to ${X.AS.dcf.fadeMarginTo}% and working capital held at FY26's ${Math.round(F.owcPct)}% of revenue, growth consumes the cash. With working capital on new revenue at 35% or 25%, our replica gives ₹${n0(DCFALT.owc35)} and ₹${n0(DCFALT.owc25)}. The share price assumes BHEL earns much more, for much longer, than its own cash history suggests (Kotak's point).`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js' } },
    { callout: `**Turnaround flag (house rule).** The since-2021 median (${n1(OWN21.med)}x) is inflated by years when BHEL earned almost nothing (forward P/E of 46-156x on FY25 EPS of ₹1.53), so we use the post-break window. The choice barely matters for the rating: the house window gives ${ALT.since21}x and ₹${n0(altTp.since21)} (${up(altTp.since21)}), still a HOLD; the last 12 months give ₹${n0(altTp.r12)}.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own post-break median, no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile since the break × the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Electrical-equipment and capital-goods peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median since Apr-24', 'vs that median', '5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'BHEL' ? '**BHEL**' : `${shortName(p.symbol)}${EE_EXCLUDED[p.symbol] ? ' (excl.)' : ''}`, n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), ...(p.symbol === 'ABB' ? ['n.m.', 'n.m.', 'n.m.'] : [medB[p.symbol] ? n1(medB[p.symbol]) : '–', drB[p.symbol] == null ? '–' : pc1(drB[p.symbol]), med5[p.symbol] ? n1(med5[p.symbol]) : '–']), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; ABB and Siemens report on non-March years; n.m. = not meaningful (Screener's ABB P/E history is broken). Excluded from the sector move: ${Object.entries(EE_EXCLUDED).map(([s, why]) => `${shortName(s)} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
