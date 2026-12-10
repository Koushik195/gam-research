// Cochin Shipyard report, part 5: street view and valuation (derivation, trough exclusion, regime-break flag, sensitivities,
// DCF, peers).
const X = require('./COCHINSHIP.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, FM, OWN, OWNALL, OWNB, OWN23, OWNPRE, byFY, fwdNow, P, dr5, med5, SET, sector, subsets, k, shortName, MULT, ALT, altTp, epsSep, EVS, EVALL, EV_FROM, evMULT, DCFALT, mv, rating, ST, latest, medTp, nBuy, shortDate, epsCagr, epsCagrHist, PEERS, DEF_EXCLUDED, isrfCashPs } = X;
const peMult = MULT.base, evMult = evMULT.base;
const vs = v => pc((v / price - 1) * 100);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${latest.length} positive, median target ₹${n0(medTp)}; P/E on FY28E`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'Older views still on record (not in the median)', head: ['Broker', 'Rating', 'Target (₹)', 'Date / note'], rows: D.street.older.map(([a, r, t, d]) => [a, r, n0(t), d]), source: 'HDFC Securities stock update (12-Feb-2026); no later update found by 30-Sep-2026' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, company calls and filings to 30-Sep-2026' } },
  ],
};

const trTxt = FM.troughYears.length ? `${FM.troughYears.join(', ')} (EPS ₹${A.eps[b - 3].toFixed(2)} against ₹${A.eps[b - 6].toFixed(2)} in FY20: below half), so the Apr-2021 to Mar-2022 dates are left out` : 'none';
const rrTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const row = (lbl, der, m, tp) => [lbl, der, `${m}x`, n0(tp), vs(tp)];
const sensRows = [
  row('**Base: own median since Apr-2021, FY23 trough out × five-year peer move (the rule)**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, peMult, V.tp),
  row('Post-break window: own median since 1-Apr-2024 × same-window peer move (1-Dec rule: sensitivity, flagged)', `${n1(OWNB.med)}x × ${(1 + subsets.breakWin / 100).toFixed(3)}`, ALT.postBreak, altTp.postBreak),
  row('Own median since 1-Apr-2023 × same-window peer move', `${n1(OWN23.med)}x × ${(1 + subsets.win23 / 100).toFixed(3)}`, ALT.since23, altTp.since23),
  row('Pre-break only (Apr-2022 to Mar-2023) × five-year move', `${n1(OWNPRE.med)}x × ${k.toFixed(3)}`, ALT.preBreak, altTp.preBreak),
  row('Trough years kept in (all dates since Apr-2021) × five-year move', `${n1(OWNALL.med)}x × ${k.toFixed(3)}`, ALT.withTrough, altTp.withTrough),
  row('Shipyard sub-set move (MAZDOCK, GRSE)', `${n1(OWN.med)}x × ${(1 + subsets.shipyards / 100).toFixed(3)}`, ALT.shipyards, altTp.shipyards),
  row('Peer move without the shipyards', `${n1(OWN.med)}x × ${(1 + subsets.noShipyards / 100).toFixed(3)}`, ALT.noShipyards, altTp.noShipyards),
  row('Peer move incl. the excluded BEML, DATAPATTNS', `${n1(OWN.med)}x × ${(1 + subsets.withExcluded / 100).toFixed(3)}`, ALT.withExcluded, altTp.withExcluded),
  row('No sector move (own median only)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row(`Street: median P/E multiple (${Math.min(...X.stMults)}-${Math.max(...X.stMults)}x FY28E) on our Sep-28E EPS`, '', X.stMult, X.tpAt(X.stMult)),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}, a HOLD; the risk is in the earnings, not the multiple`,
  blocks: [
    ...streetBlocks('COCHINSHIP', {
      rating,
      streetIntro: 'Brokers that disclose a method value CSL on **P/E on FY28E earnings** (ICICI Direct 45x, Choice 35x; HDFC Securities 33.5x in Feb-2026). We use the same method on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year: the gap to the street is mostly the earnings.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A scarce large-ship and repair franchise whose earnings reset lower as nominated work and carrier refits end',
      streetSource: rup(D.street.src),
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since April 2021 (the house window, trough years excluded), adjust it by how far the defence peer set traded above its five-year medians on 30-Sep-2026, and nothing else (house rule §7c). Growth, peers and returns are checks; the re-rating is shown as a sensitivity and flagged.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E: median ${n1(OWN.med)}x since Apr-2021 (trough years excluded: ${trTxt}; with them ${n1(OWNALL.med)}x); 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by fiscal year ${[2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Defence peers (HAL.ctx.js set; CSL is not in it, so all seven count) vs their five-year median trailing P/E on ${ASOF_TXT}: ${SET.map(rrTxt).join(', ')}; median ${pc1(sector)}. CSL itself ${pc1(dr5.COCHINSHIP)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS grew ${Math.round(epsCagrHist)}% a year in FY21-26 (FY23 trough in between); we forecast ${n1(epsCagr)}% a year for FY26-29E (revenue +12-14%, margin 15%, other income down, interest up)`, 'No growth to justify a premium'],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; CSL ${n1(P.COCHINSHIP.pe)}x`, `${peMult}x Sep-28E is above both other listed shipyards (Mazagon Dock, GRSE ~30x trailing)`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 against a ${n1(V.ke)}% cost of equity; ~{{F.roe.2|pct}} by FY29E on our forecasts`, 'Returns at or below the cost of equity: the multiple is generous'],
        ['6. Regime break (flag)', `Forward P/E was 5-17x in 2022-23 (~29x by Mar-2024) and 45-100x since Apr-2024. Since 1-Apr-2024 the median is ${n1(OWNB.med)}x; peers moved ${pc1(subsets.breakWin)} against their own same-window medians → ${ALT.postBreak}x, ₹${n0(altTp.postBreak)}`, 'Not used for the target (1-Dec decision); same answer here'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); HAL.ctx.js peer set; GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median (FY23 trough out): ${n1(OWN.med)}x`, title: `One-year-forward P/E: our ${peMult}x vs history`, yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA less net debt) gives ₹${n0(mv('ev').value)}: ${evMult}x is the ${n1(EVS.med)}x median of CSL's own forward EV/EBITDA on the same dates as the P/E (from ${shortDate(EV_FROM)}, FY23 trough out; ${n1(EVALL.med)}x with it) times the same ${pc1(sector)} sector move. The DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) is far lower because free cash flow is negative until the expansion ends (₹2,900 cr of capex in FY27-29E fading to 3% of sales by FY35E) and working capital stays at FY26's ${Math.round(F.owcPct)}% of revenue (export ships paid on delivery). With working capital on new revenue at 10% or 0% of sales (Navy-style advances), our replica gives ₹${n0(DCFALT.owc10)} and ₹${n0(DCFALT.owc0)}. The market is paying for the long-term option on naval and repair growth that a 12.5% discount rate does not capture.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per HAL.ctx.js' } },
    { callout: `**Regime-break flag (1-Dec decision).** CSL re-rated from 5-17x forward earnings in 2022-23 to 45-100x from 2024. The house rule (median since Apr-2021, FY23 trough out) gives ${n1(OWN.med)}x; the post-2024 window gives ${n1(OWNB.med)}x, but the defence peers have since fallen ${pc1(-subsets.breakWin).replace('+', '')} below their own post-2024 medians, so the same method lands on ${ALT.postBreak}x either way. Two choices matter more: keeping the FY23 trough dates in would give ${ALT.withTrough}x (₹${n0(altTp.withTrough)}, a SELL), and using only the shipyard peers' de-rating (${pc1(subsets.shipyards)}) would give ${ALT.shipyards}x (₹${n0(altTp.shipyards)}, a SELL). We publish on the rule and flag both.` },
    { callout: `**Not in the target: the ISRF JV.** If approved, the ₹900 cr cash consideration is ~₹${n0(isrfCashPs)} a share (before tax), partly offset by giving up half of ISRF's profit. It would not change the rating.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th-percentile forward P/E since 2021, trough out, × the sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th-percentile forward P/E since 2021 × the sector move: the 2022-23 regime, when CSL traded at 5-10x forward; shown because the house method produces it).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-35E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed defence peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'COCHINSHIP' ? '**Cochin Shipyard**' : `${shortName(p.symbol)}${DEF_EXCLUDED[p.symbol] ? ' (excl.)' : ''}`, n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Excluded from the sector move: ${Object.entries(DEF_EXCLUDED).map(([s, why]) => `${shortName(s)} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
