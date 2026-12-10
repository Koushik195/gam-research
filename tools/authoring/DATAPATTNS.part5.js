// Data Patterns report, part 5: street view and valuation (derivation, recent-listing window, regime-break flag,
// sensitivities, DCF, peers).
const X = require('./DATAPATTNS.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, FM, OWN, OWNL, OWNB, OWN24, OWN12, OWNPRE, byFY, fwd, fwdNow, sepNow, trailPe, P, drW, dr5, medW, SET, EXCL, sector, subsets, k, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, fwdEvNow, mv, rating, ST, latest, medTp, nBuy, stMults, stMult, stEps28, shortDate, epsCagr, epsCagrHist, PEERS, DEF_EXCLUDED, troughYears, tpAt } = X;
const peMult = MULT.base, evMult = evMULT.base;
const vs = t => pc((t / price - 1) * 100);
const fy = y => `FY${y - 2000} ${n1(byFY(y).med)}x`;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${latest.length} positive, median target ₹${n0(medTp)}; all on P/E FY28E`,
  blocks: [
    { p: `${rup(D.street.summary)} The median target (₹${n0(medTp)}) is level with the ${ASOF_TXT} price (₹${n0(price)}): even the brokers with Buy ratings see limited upside after the stock more than doubled from its January low. The two notes written after Q1FY27 split: ICICI Direct upgraded to Buy (₹4,920, 65x FY28E) on the pipeline; Motilal Oswal stayed Neutral (₹4,000, 50x) after a quarter that came in at half its revenue estimate. ${rup(D.street.notFound)}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, company calls and filings to 30-Sep-2026' } },
  ],
};

const trTxt = troughYears.length ? troughYears.join(', ') : 'none (EPS rose every year FY22-29E)';
const row = (label, deriv, m, t) => [label, deriv, `${m}x`, n0(t), vs(t)];
const sensRows = [
  row('**Base: own median since 1-Apr-2022 × same-window peer move (the rule for a recent listing)**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, peMult, V.tp),
  row('Since listing (24-Dec-2021, IPO months included) × since-listing peer move', `${n1(OWNL.med)}x × ${(1 + subsets.listed / 100).toFixed(3)}`, ALT.sinceListing, altTp.sinceListing),
  row('Own median since 1-Apr-2022 × the peers\' five-year move (HAL.ctx.js factor)', `${n1(OWN.med)}x × ${(1 + subsets.five / 100).toFixed(3)}`, ALT.fiveYearMove, altTp.fiveYearMove),
  row('Post-break: own median since 1-Apr-2023 × same-window peer move (1-Dec rule: sensitivity, flagged)', `${n1(OWNB.med)}x × ${(1 + subsets.breakWin / 100).toFixed(3)}`, ALT.postBreak, altTp.postBreak),
  row('Own median since 1-Apr-2024 × same-window peer move', `${n1(OWN24.med)}x × ${(1 + subsets.break24 / 100).toFixed(3)}`, ALT.post24, altTp.post24),
  row('Last 12 months only × same-window peer move', `${n1(OWN12.med)}x × ${(1 + subsets.l12 / 100).toFixed(3)}`, ALT.l12, altTp.l12),
  row('Pre-break only (FY23) × base move', `${n1(OWNPRE.med)}x × ${k.toFixed(3)}`, ALT.preBreak, altTp.preBreak),
  row('Peer move: electronics/missile names only (BEL, HAL, BDL)', `${n1(OWN.med)}x × ${(1 + subsets.electronics / 100).toFixed(3)}`, ALT.electronics, altTp.electronics),
  row('No sector move (own median only)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row(`Street: median disclosed multiple (${Math.min(...stMults)}-${Math.max(...stMults)}x FY28E) on our Sep-28E EPS`, '', stMult, tpAt(stMult)),
  row(`Street multiple on the street's median FY28E EPS (₹${n1(stEps28)})`, `${stMult}x × ₹${n1(stEps28)}`, stMult, tpAt(stMult, stEps28)),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; our lower EPS, not the multiple, sets us apart`,
  blocks: [
    ...streetBlocks('DATAPATTNS', {
      rating,
      streetIntro: 'Every broker that discloses a method values Data Patterns on **P/E on FY28E EPS** (45-65x). We use the same method on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our FY28E EPS: on our earnings, even the most bullish multiple gives little upside.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A high-quality designer, but our earnings are ~15% below the street and the multiple already assumes the options pay off',
      streetSource: rup(D.street.src),
      derivationIntro: `Data Patterns listed on 24-Dec-2021, so it has no five-year history. Following the house rule for recent listings (PLAYBOOK §7c; Shyam Metalics and Hyundai precedents), we skip the IPO months and take the stock's own one-year-forward P/E from 1-Apr-2022 to ${ASOF_TXT} on every weekly close (trough years excluded), and adjust it by how far the defence peer set traded above its own medians over the same window. Nothing else (§7c). Growth, peers and returns are checks; the 2023 re-rating is shown as a sensitivity and flagged.`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E: median ${n1(OWN.med)}x since 1-Apr-2022 (${OWN.n} weekly points; trough years: ${trTxt}); 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by fiscal year ${[2023, 2024, 2025, 2026, 2027].map(fy).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E. House forwardMedian (every 5th week) gives ${n1(FM.median)}x`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Defence peers (HAL.ctx.js set) vs their own median trailing P/E since 1-Apr-2022 on ${ASOF_TXT}: ${SET.map(s => `${shortName(s)} ${pc1(drW[s])}`).join(', ')}; median ${pc1(sector)}. Data Patterns itself ${pc1(drW.DATAPATTNS)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS grew ${Math.round(epsCagrHist)}% a year in FY22-26; we forecast ~${Math.round(epsCagr)}% for FY26-29E (street ~25-29%)`, 'Slower growth than the history and the street: no case for a premium'],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Data Patterns ${n1(P.DATAPATTNS.pe)}x`, `${peMult}x Sep-28E = ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E: inside the peer range of trailing multiples, below Solar Industries and Bharat Dynamics`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 against a ${n1(V.ke)}% cost of equity; ~16-18% on our forecasts`, 'A modest spread: the multiple rests on growth, not returns'],
        ['6. Regime break (flag)', `Forward P/E (interquartile range) was 24-41x in FY23, 47-61x in FY24-26 and 63-70x in FY27 to date. Since 1-Apr-2023 the median is ${n1(OWNB.med)}x; peers moved ${pc1(subsets.breakWin)} against their own same-window medians → ${ALT.postBreak}x, ₹${n0(altTp.postBreak)}`, 'Not used for the target (1-Dec decision); shown below'],
      ],
      derivationSource: `Screener.in (weekly prices, EPS and P/E history to ${ASOF_TXT}); HAL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(Math.round(mv('ev').value / 5) * 5)}: ${evMult}x is the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2022 times the same sector move (it trades at ${n1(fwdEvNow)}x our FY28E EBITDA today), so it agrees with P/E. The DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) is far lower: at a ${n1(V.ke)}% discount rate, 6% terminal growth and working capital held at FY26's ${Math.round(F.owcPct)}% of revenue, growth absorbs almost all the cash it creates. To justify ₹${n0(price)} on cash flows, revenue would need to compound ~20% for well over a decade with far less working capital. The DCF is a cross-check, not the target, but it shows how much of today's price is the options in the pipeline.`,
    }),
    { pair: [
      { type: 'line', title: `One-year-forward P/E since Apr-2022: our ${peMult}x vs history`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.filter(x => x[0] >= X.FROM).map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.filter(x => x[0] >= X.FROM).map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median: ${n1(OWN.med)}x` }, { v: OWNB.med, text: `Since Apr-2023: ${n1(OWNB.med)}x` }], source: 'Screener.in weekly closes plus the 30-Sep-2026 close; GAM EPS for FY27-28E' },
      { type: 'hbar', title: `Peers vs their own medians since Apr-2022: median ${pc1(sector)}`, unit: 'Trailing P/E on 30-Sep-2026 vs median since 1-Apr-2022 (%)', x: SET.map(shortName), series: [{ name: 'Move', values: SET.map(s => Math.round(drW[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in P/E series; HAL.ctx.js peer set' },
    ] },
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per HAL.ctx.js' } },
    { callout: `**Which window, and the regime-break flag.** We use the since-listing rule with the IPO months skipped (from 1-Apr-2022) and the peers' move over the same window. Including the IPO months changes nothing (${ALT.sinceListing}x); the five-year peer factor (${pc1(subsets.five)}) would give ${ALT.fiveYearMove}x and ₹${n0(altTp.fiveYearMove)}, still a SELL. The stock re-rated in 2023: its forward P/E moved from ~${n1(byFY(2023).med)}x in FY23 to ~50x and has stayed there. On the post-break window the same method gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)}, because the peers now trade below their post-2023 medians. We publish on the rule, as decided on 1-Dec, and flag that every reasonable window gives a multiple of ${Math.min(ALT.post24, ALT.postBreak)}-${ALT.fiveYearMove}x. The rating is driven by our EPS: the street's own ${stMult}x on its higher FY28E EPS gives ₹${n0(tpAt(stMult, stEps28))}, below today's price.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th-percentile forward P/E since Apr-2022 × the sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th-percentile forward P/E since Apr-2022 × the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27 (incl. margin money)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed defence peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median P/E since Apr-22', 'vs median', '5-yr move', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'DATAPATTNS' ? '**Data Patterns**' : `${shortName(p.symbol)}${EXCL.includes(p.symbol) ? ' (excl.)' : ''}`, n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), medW[p.symbol] ? n1(medW[p.symbol]) : '–', drW[p.symbol] != null ? pc1(drW[p.symbol]) : '–', dr5[p.symbol] != null ? pc1(dr5[p.symbol]) : '–', n1(p.evEbitda), p.roe != null ? n1(p.roe) + '%' : '–']), source: `Screener.in at the 30-Sep-2026 close (asof-peers); excluded: ${EXCL.map(s => `${shortName(s)} (${DEF_EXCLUDED[s].split(':')[0]})`).join(', ')}` } },
  ],
};
module.exports = { street, valuation };
