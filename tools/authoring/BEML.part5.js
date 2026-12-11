// BEML report, part 5: street view and valuation (derivation, trough and regime-break flags, sensitivities, DCF, peers).
const X = require('./BEML.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, FM, OWN, OWNB, OWN23, OWNPRE, OWNALL, OWNADJ, byFY, fwdNow, P, dr5, med5, SET, RAIL, ROLL, MINE, sector, subsets, k, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, DCFALT, mv, rating, ST, latest, medTp, nBuy, shortDate, epsCagr, PEERS, DEF_EXCLUDED, EPS_ADJ26 } = X;
const peMult = MULT.base, evMult = evMULT.base;
const vs = v => pc((v / price - 1) * 100);
const fx = p => (1 + p / 100).toFixed(3);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${latest.length} positive, median target ₹${n0(medTp)}; P/E on FY28E`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'Older views superseded by the same brokers (not in the median)', head: ['Broker', 'Rating', 'Target (₹)', 'Date / note'], rows: D.street.older.map(([a, r, t, d]) => [a, r, n0(t), d]), source: 'Business Today (19-Dec-2025); PL Capital rating history (13-Aug-2026)' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Why'], wide: [1], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const row = (lbl, der, m, tp) => [lbl, der, `${m}x`, n0(tp), vs(tp)];
const sensRows = [
  row('**Base: own median since Apr-2021 (FY26 trough out) × five-year defence move (the rule)**', `${n1(OWN.med)}x × ${k.toFixed(4)}`, peMult, V.tp),
  row('Post-break window: own median since 1-Apr-2024 × same-window peer move (1-Dec rule: sensitivity, flagged)', `${n1(OWNB.med)}x × ${fx(subsets.breakWin)}`, ALT.postBreak, altTp.postBreak),
  row('Own median since 1-Apr-2023 × same-window peer move', `${n1(OWN23.med)}x × ${fx(subsets.win23)}`, ALT.since23, altTp.since23),
  row('Pre-break only (Apr-2021 to Mar-2023) × five-year move', `${n1(OWNPRE.med)}x × ${k.toFixed(4)}`, ALT.preBreak, altTp.preBreak),
  row(`FY26 EPS before the one-time provisions (₹${n1(EPS_ADJ26)}, PL Capital; no trough year) × five-year move`, `${n1(OWNADJ.med)}x × ${k.toFixed(4)}`, ALT.adjEps, altTp.adjEps),
  row('Reported EPS with the FY26 trough dates kept in', `${n1(OWNALL.med)}x × ${k.toFixed(4)}`, ALT.withTrough, altTp.withTrough),
  row('Railway PSU move (RITES, CONCOR, IRCON, RVNL, RAILTEL)', `${n1(OWN.med)}x × ${fx(subsets.rail)}`, ALT.rail, altTp.rail),
  row('Rolling-stock makers\' move (TITAGARH, JWL)', `${n1(OWN.med)}x × ${fx(subsets.roll)}`, ALT.roll, altTp.roll),
  row('Construction-equipment move (ACE)', `${n1(OWN.med)}x × ${fx(subsets.mine)}`, ALT.mine, altTp.mine),
  row('Defence + railway sets combined', `${n1(OWN.med)}x × ${fx(subsets.defRail)}`, ALT.defRail, altTp.defRail),
  row('No sector move (own median only)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row(`Street: median P/E multiple (${Math.min(...X.stMults)}-${Math.max(...X.stMults)}x) on our Sep-28E EPS`, '', X.stMult, X.tpAt(X.stMult)),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}, a ${rating}; the street's targets need the street's margins`,
  blocks: [
    ...streetBlocks('BEML', {
      rating,
      streetIntro: 'Every broker that discloses a method values BEML on **P/E**: ICICI Securities 40x FY28E, PL Capital 27x Mar-28E, Geojit 40x one-year forward, Elara 37x Sep-27E (Dec-2025). We use the same method on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A real rail and defence-mobility franchise whose margins have never matched its multiple',
      streetSource: rup(D.street.src),
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since April 2021 (the house window), leave out the trough year (house rule), adjust by how far the defence peer set traded above its five-year medians on 30-Sep-2026, and nothing else (house rule §7c). Growth, peers and returns are checks; the re-rating and the one-off adjustment are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E: median ${n1(OWN.med)}x since Apr-2021 with trough year ${FM.troughYears.join(', ')} left out (FY26 EPS ₹${n1(A.eps[b])} < half of FY25's ₹${n1(A.eps[b - 1])}; the Apr-2024 to Mar-2025 dates, ~${n1(byFY(2026).med)}x on that EPS); 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by year ${[2022, 2023, 2024, 2025, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Defence peers (HAL.ctx.js set; BEML not in it, so all seven) vs their five-year median trailing P/E on ${ASOF_TXT}: ${SET.map(rrTxt).join(', ')}; median ${pc1(sector)}. BEML itself ${pc1(dr5.BEML)} (its trailing P/E is inflated by the FY26 trough)`, `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ₹${n1(A.eps[b - 1])} (FY25) to ₹${n1(F.eps[2])} (FY29E): ${n1(epsCagr)}% a year from the last normal year; street FY26-28E PAT CAGR ~100% from the trough`, 'Mid-teens growth from a normal base supports a market-plus multiple, not more'],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Titagarh ${n1(P.TITAGARH.pe)}x, Jupiter Wagons ${n1(P.JWL.pe)}x, ACE ${n1(P.ACE.pe)}x`, `${peMult}x Sep-28E sits inside the defence range and above the rolling-stock and equipment makers`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 (${n1(A.roe[b - 1])}% FY25) against a ${n1(V.ke)}% cost of equity; ~{{F.roe.2|pct}} by FY29E on our forecasts`, 'Returns below the cost of equity argue against a premium'],
        ['6. Regime break (flag)', `Forward P/E ~20-35x in 2021-23 and ~30-55x since 2024. Since 1-Apr-2024 the median is ${n1(OWNB.med)}x (trough dates out); peers moved ${pc1(subsets.breakWin)} against their same-window medians → ${ALT.postBreak}x, ₹${n0(altTp.postBreak)}`, 'Not used for the target (1-Dec decision); HOLD either way'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); HAL.ctx.js peer set; GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median since Apr-2021 (trough out): ${n1(OWN.med)}x`, title: `One-year-forward P/E: our ${peMult}x vs history`, yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA less net debt) gives ₹${n0(mv('ev').value)}: ${evMult}x is the ${n1(EVS.med)}x median of BEML's own forward EV/EBITDA since Apr-2021 (same dates as the P/E, FY26 trough out) times the same sector move. The DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) is far lower because the model holds working capital at ${Math.round(F.owcPct)}% of revenue, so free cash flow stays negative until the early 2030s; with working capital on new revenue at 35% or 25% of sales our replica gives ₹${n0(DCFALT.owc35)} and ₹${n0(DCFALT.owc25)}. The market price assumes BEML can grow without consuming cash, which it has not yet shown.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per HAL.ctx.js, HBLENGINE.ctx.js (railway set) and GAM fetches (TITAGARH, JWL, ACE)' } },
    { callout: `**Trough and one-off flag.** The FY26 trough (EPS ₹${n1(A.eps[b])}) comes mostly from ₹257 cr+ of one-time provisions booked in operating costs (not reported exceptional items), so we apply the house trough rule to reported EPS, as Cochin Shipyard did. On EPS before those provisions (₹${n1(EPS_ADJ26)}, no trough year) the median is ${n1(OWNADJ.med)}x → ${ALT.adjEps}x and ₹${n0(altTp.adjEps)} (${vs(altTp.adjEps)}). **Regime-break flag (1-Dec decision):** the post-2024 window gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)}. The rating is HOLD under the rule and under both flags; only the street's multiples on the street's earnings reach a BUY.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th-percentile forward P/E since 2021 × the sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th-percentile forward P/E since 2021 × the sector move: the 2021-23 regime).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash (negative = net debt) at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'BEML' ? '**BEML**' : `${shortName(p.symbol)}${DEF_EXCLUDED[p.symbol] ? ' (excl.)' : RAIL.includes(p.symbol) ? ' (rail)' : ROLL.includes(p.symbol) || MINE.includes(p.symbol) ? ' (sens.)' : ''}`, n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Excluded from the sector move: ${Object.entries(DEF_EXCLUDED).map(([s, why]) => `${shortName(s)} (${why})`).join('; ')}. Rail and sensitivity names are shown, not used in the base.` } },
  ],
};
module.exports = { street, valuation };
