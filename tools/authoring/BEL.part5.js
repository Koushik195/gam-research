// Bharat Electronics report, part 5: street view and valuation (derivation, regime-break flag, sensitivities, DCF, peers).
const X = require('./BEL.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, FM, OWN, OWNB, OWN23, OWNPRE, OWN16, byFY, fwdNow, sepNow, trailPe, P, dr5, drB, dr23, med5, SET, sector, subsets, k, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, DCFALT, mv, rating, ST, latest, medTp, nBuy, nSell, shortDate, epsCagr, epsCagrHist, PEERS, DEF_EXCLUDED } = X;
const peMult = MULT.base, evMult = evMULT.base;
const tps = latest.map(s => s.tp).sort((a, c) => a - c);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: latest.length ? `The street: ${nBuy} of ${latest.length} positive, median target ₹${n0(medTp)}; almost all on P/E` : 'The street',
  blocks: [
    { p: rup(D.street.summary || '') },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, company calls and filings to 30-Sep-2026' } },
  ],
};

const trTxt = FM.troughYears.length ? FM.troughYears.join(', ') : 'none (EPS rose every year)';
const rrTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const sensRows = [
  ['**Base: own median since Apr-2021 × five-year peer move (the rule)**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), pc((V.tp / price - 1) * 100)],
  ['Post-break window: own median since 1-Apr-2024 × same-window peer move (1-Dec rule: sensitivity, flagged)', `${n1(OWNB.med)}x × ${(1 + subsets.breakWin / 100).toFixed(3)}`, `${ALT.postBreak}x`, n0(altTp.postBreak), pc((altTp.postBreak / price - 1) * 100)],
  ['Own median since 1-Apr-2023 × same-window peer move', `${n1(OWN23.med)}x × ${(1 + subsets.win23 / 100).toFixed(3)}`, `${ALT.since23}x`, n0(altTp.since23), pc((altTp.since23 / price - 1) * 100)],
  ['Pre-break only (Apr-2021 to Mar-2023) × five-year move', `${n1(OWNPRE.med)}x × ${k.toFixed(3)}`, `${ALT.preBreak}x`, n0(altTp.preBreak), pc((altTp.preBreak / price - 1) * 100)],
  ['Peer move without the two shipyards (MAZDOCK, GRSE)', `${n1(OWN.med)}x × ${(1 + subsets.noShipyards / 100).toFixed(3)}`, `${ALT.noShipyards}x`, n0(altTp.noShipyards), pc((altTp.noShipyards / price - 1) * 100)],
  ['Peer move incl. the excluded COCHINSHIP, BEML, DATAPATTNS', `${n1(OWN.med)}x × ${(1 + subsets.withExcluded / 100).toFixed(3)}`, `${ALT.withExcluded}x`, n0(altTp.withExcluded), pc((altTp.withExcluded / price - 1) * 100)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), pc((altTp.noMove / price - 1) * 100)],
  [`Street: median disclosed multiple (${Math.min(...X.stMults)}-${Math.max(...X.stMults)}x FY28E/Sep-28E) on our Sep-28E EPS`, '', `${X.stMult}x`, n0(X.tpAt(X.stMult)), pc((X.tpAt(X.stMult) / price - 1) * 100)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the 2023-24 re-rating is the swing factor`,
  blocks: [
    ...streetBlocks('BEL', {
      rating,
      streetIntro: 'Brokers value BEL on **P/E**, on FY28E or Sep-28E earnings (a few use DCF as a check). We use the same method on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year: almost all of the gap to the street is the multiple, not the earnings.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'High-quality franchise, but the price assumes the 2024-26 multiple is permanent',
      streetSource: rup(D.street.src || 'Broker notes and press reports to 30-Sep-2026'),
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since April 2021 (the house window, trough years excluded), adjust it by how far the defence peer set traded above its five-year medians on 30-Sep-2026, and nothing else (house rule §7c). Growth, peers and returns are checks; the 2023-24 re-rating is shown as a sensitivity and flagged.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E: median ${n1(OWN.med)}x since Apr-2021 (trough years excluded: ${trTxt}); 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by fiscal year ${[2022, 2023, 2024, 2025, 2026].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Defence peers (HAL.ctx.js set, BEL excluded) vs their five-year median trailing P/E on ${ASOF_TXT}: ${SET.map(rrTxt).join(', ')}; median ${pc1(sector)}. BEL itself ${pc1(dr5.BEL)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS grew ${Math.round(epsCagrHist)}% a year in FY21-26 as margins expanded; we forecast ~${Math.round(epsCagr)}% for FY26-29E with a flat-to-lower margin`, 'Slower growth than the history: no case for a premium'],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; BEL ${n1(P.BEL.pe)}x`, `${peMult}x Sep-28E = ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E, below HAL's ${n1(P.HAL.pe)}x trailing`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 against an ${n1(V.ke)}% cost of equity; ~25% ROE on our forecasts`, 'Supports a quality multiple'],
        ['6. Regime break (flag)', `Forward P/E was 16-19x in FY22-24 and 35-45x since Apr-2024. Since 1-Apr-2024 the median is ${n1(OWNB.med)}x; peers moved ${pc1(subsets.breakWin)} against their own same-window medians → ${ALT.postBreak}x, ₹${n0(altTp.postBreak)}`, 'Not used for the target (1-Dec decision); shown below'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); HAL.ctx.js peer set; GAM Research`,
      history: { field: 'eps', from: '2016-04-01', median: OWN.med, label: `Median since 2021: ${n1(OWN.med)}x`, title: `One-year-forward P/E: our ${peMult}x vs history`, yearStep: 2 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is BEL's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since 2021 times the same sector move, so it tells the same story as P/E. The DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) is lower still: at an ${n1(V.ke)}% discount rate, 6% terminal growth and working capital held at FY26's ${Math.round(F.owcPct)}% of revenue, the cash flows support about ${Math.round(mv('dcf').value / price * 100)}% of today's price. With working capital on new revenue at 30% or 25% of sales (closer to FY22-24), our own replica gives ₹${n0(DCFALT.owc30)} and ₹${n0(DCFALT.owc25)}. BEL's price rests on a multiple well above where its cash flows or its own pre-2024 history would put it.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per HAL.ctx.js' } },
    { callout: `**Regime-break flag (1-Dec decision).** BEL re-rated in 2023-24 from a ~17-19x forward P/E to ~35-45x, and has stayed there for two and a half years. The house rule uses the median since Apr-2021, which mixes both regimes and gives ${n1(OWN.med)}x. If the market's post-2024 view is the new normal, the same method on the post-break window gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)} (${pc((altTp.postBreak / price - 1) * 100)}), a HOLD. We publish on the rule, as decided, and flag that the rating depends on which regime holds.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th-percentile forward P/E since 2021 × the sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th-percentile forward P/E since 2021 × the sector move, where it traded before 2024).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed defence peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'BEL' ? '**Bharat Electronics**' : `${shortName(p.symbol)}${DEF_EXCLUDED[p.symbol] ? ' (excl.)' : ''}`, n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Excluded from the sector move: ${Object.entries(DEF_EXCLUDED).map(([s, why]) => `${shortName(s)} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
