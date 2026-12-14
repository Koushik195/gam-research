// JWL report, part 5: street view and valuation (house multiple, windows, trough years, peer sets, sum of the parts, DCF, peers).
const X = require('./JWL.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, FM, OWN, WIN, byFY, fwd27, fwdNow, trailPe, P, dr5, med5, RAIL_SET, ROLLING, sector, subsets, k, mk, shortName, shortDate,
  MULT, ALT, altTp, tpAt, epsSep, EVS, evMULT, DCFALT, mv, SOTP, rating, ST, latest, medTp, PEERS, repEps } = X;
const peM = MULT.base, evM = evMULT.base, vs = v => pc((v / price - 1) * 100), r10 = v => Math.round(v / 10) * 10, f4 = v => v.toFixed(3);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two standing views, neither a Buy, median target ₹${n0(medTp)}`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'Older views (replaced or from before the FY26 slump; not in the median)', head: ['Broker', 'Rating', 'Target (₹)', 'Date / note'], wide: [3], rows: D.street.older.map(([a, r, t, d]) => [a, r, n0(t), rup(d)]), source: 'Press reports and broker notes as dated in the table' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Why'], wide: [1], rows: D.critiques.map(r => r.map(rup)), source: 'Company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const row = (lbl, der, m, tp) => [lbl, der, m == null ? '–' : `${m}x`, n0(tp), vs(tp)];
const sensRows = [
  row('**Base: own median since 1-Apr-2021, trough years out × railway move (the rule)**', `${n1(OWN.med)}x × ${f4(k)}`, peM, V.tp),
  row(`FY26 EPS before the one-off (₹${n1(X.ex26)}; still a trough year)`, `${n1(WIN.ex.med)}x × ${f4(k)}`, ALT.ex, altTp.ex),
  row('FY27E kept in the history (it would be if its EPS were ₹4.5, not ₹4.0)', `${n1(WIN.fy27in.med)}x × ${f4(k)}`, ALT.fy27in, altTp.fy27in),
  row('History from the merger (18-May-2022) × same-window move', `${n1(WIN.merged.med)}x × ${f4(mk(subsets.merged))}`, ALT.merged, altTp.merged),
  row('**Later window: since 1-Apr-2023 × same-window move**', `${n1(WIN.since23.med)}x × ${f4(mk(subsets.since23))}`, ALT.since23, altTp.since23),
  row('Since 1-Apr-2024 (five data points) × same-window move', `${n1(WIN.since24.med)}x × ${f4(mk(subsets.since24))}`, ALT.since24, altTp.since24),
  row('Nothing left out (trough years FY26 and FY27E kept)', `${n1(WIN.withTrough.med)}x × ${f4(k)}`, ALT.withTrough, altTp.withTrough),
  row('Capital-goods move (CG Power, Thermax, L&T, Cummins, Kalpataru, Triveni Turbine)', `${n1(OWN.med)}x × ${f4(mk(subsets.cap))}`, ALT.cap, altTp.cap),
  row('Railway and capital-goods sets together', `${n1(OWN.med)}x × ${f4(mk(subsets.combined))}`, ALT.combined, altTp.combined),
  row('Rolling-stock makers only (Titagarh, Texmaco, BEML; all distorted)', `${n1(OWN.med)}x × ${f4(mk(subsets.rolling))}`, ALT.rolling, altTp.rolling),
  row('No sector move', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row('Jefferies\' 24x on our Sep-28E EPS, wheel plant not added', '24x', 24, tpAt(24)),
  row('Jefferies\' method: 24x plus the wheel plant at 3.5x the equity put in', `24x + ₹${n0(SOTP.jvBook35)} a share`, null, SOTP.atBook35),
  row('The same, wheel plant at the price Lucchini and SIMEST are paying', `24x + ₹${n0(SOTP.jvShare)} a share`, null, SOTP.atDeal),
];
const rr = s => `${shortName(s)} ${pc1(dr5[s])}`;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peM}x Sep-28E earnings gives {{dcf.tp|inr}}; later windows give ₹${n0(altTp.since23)}-${n0(altTp.since24)}, and none gives a BUY`,
  blocks: [
    { callout: `**Read this first.** Our rule gives a very low target because Jupiter's own price history has two halves. Until early 2023 the stock traded at 5-15x next year's earnings; since late 2023 it has traded at 34x or more. The rule uses the whole period and lands in the first half. If the second half is the right guide, the target is ₹${n0(altTp.since23)} (${vs(altTp.since23)}), still a SELL; on the few usable readings since April 2024 it is ₹${n0(altTp.since24)} (${vs(altTp.since24)}), a HOLD. So the rating is firmer than the target: no version we tested gives a BUY.` },
    ...streetBlocks('JWL', {
      rating,
      streetIntro: 'Both brokers with a standing view use **P/E** on earnings one to two years out. Jefferies values the wagon business at 24x Sep-28E EPS and adds the wheel plant at 3.5x the equity invested. Antique uses 26x FY28E. We use P/E on the same Sep-28E year (half FY28E, half FY29E). The "At our EPS" column puts each broker\'s multiple on our EPS for its year, without Jefferies\' wheel plant.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method, s.multiple, s.on, rup(s.thesis)]),
      ourThesis: 'Earnings recover, but to below the FY25 peak; the old multiple was paid for growth that has stopped',
      streetSource: rup(D.street.src),
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since April 2021, leave out years when earnings collapsed, and adjust by how far listed railway stocks have moved from their own five-year medians. That is the house rule, applied the same way to every company. Growth, peers and returns are checks.',
      derivation: [
        ['1. Its own history', `Median ${n1(OWN.med)}x since 1-Apr-2021 (${OWN.n} readings; 25th to 75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). By the year being priced: ${[2023, 2024, 2025, 2028].map(y => `FY${y - 2000}${y > 2026 ? 'E' : ''} ${n1(byFY(y))}x`).join(', ')}. Left out: ${FM.troughYears.map(t => (t === 'FY27' ? 'FY27E' : t)).join(' and ')}, whose EPS (₹${n1(repEps[2026])} and ₹${n1(repEps[2027])}) is below half of FY25's ₹${n1(repEps[2025])}`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Railway stocks against their own five-year median P/E on ${ASOF_TXT}: ${RAIL_SET.map(rr).join(', ')}; median ${pc1(sector)}. Titagarh, Texmaco and BEML are left out because losses or one-offs distort their P/E`, `${n1(OWN.med)}x × ${f4(k)} = ${n1(OWN.med * k)}x → **${peM}x**`],
        ['3. Growth (check)', `EPS ₹${n1(A.eps[b])} (FY26) to ₹${n1(F.eps[2])} (FY29E), still below FY25's ₹${n1(A.eps[b - 1])}. Jefferies has 23% a year over FY26-30E`, 'Recovery, not new growth: argues against 35-50x'],
        ['4. Peers (check)', `Trailing P/E: ${[...RAIL_SET, ...ROLLING].map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Jupiter ${n1(P.JWL.pe)}x on the same Screener basis (${n1(trailPe)}x on the last four quarters of reported EPS)`, `${peM}x would be the lowest in the group: this check says our multiple is low`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26, {{F.roe.2|pct}} in FY29E, against a ${n1(V.ke)}% cost of equity`, 'A business earning less than its cost of capital does not deserve a premium'],
        ['6. Two halves (flag)', `Not a turnaround under our rule: EPS of ₹1.3-1.4 in FY21-22 was small but a normal profit (ROE ~8%), not a loss. It is a change in how the market prices the stock. Since 1-Apr-2023 the median is ${n1(WIN.since23.med)}x`, `${ALT.since23}x → ₹${n0(altTp.since23)} (${vs(altTp.since23)}): shown, not used`],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); railway set as in the GAM reports on Titagarh and RailTel; GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: FM.median, label: `Median since Apr-2021, troughs out: ${n1(FM.median)}x`, title: 'Forward P/E: 5-15x to early 2023, 34x+ after; the highest stretch is on collapsed FY26-27E EPS', yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks say.** EV/EBITDA (${evM}x, the stock's ${n1(EVS.med)}x median on the same dates times the same move) gives only ₹${n0(r10(mv('ev').value))}, because the Odisha debt comes off first. The DCF gives ₹${n0(r10(mv('dcf').value))}: free cash flow is negative through FY29E. If working capital on new sales needed only 28% of revenue, FY25's level, instead of ${Math.round(F.owcPct)}%, the DCF would be ₹${n0(DCFALT.owc28)}. Neither supports the share price. Both lean heavily on debt that is being spent now for profit that comes later.`,
    }),
    { exhibit: { type: 'table', title: 'What else the target could be (the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: `GAM Research; Screener.in price, EPS and P/E series to ${ASOF_TXT}` } },
    { callout: `**How fragile is ${peM}x?** Quite. ${OWN.n} readings go into the median: ${WIN.pre23.n} from before April 2023 and ${WIN.since23.n} from after. If our FY27E EPS were ₹4.5 instead of ₹${n1(F.eps[0])}, that year would count and the multiple would be ${ALT.fy27in}x, not ${peM}x (target ₹${n0(altTp.fy27in)}). We keep the rule, because changing it for one stock would make our ratings impossible to compare, and show the range instead. Jefferies' method on our earnings gives ₹${n0(SOTP.atBook35)}.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile of the stock's own history × the railway move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peM}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the railway move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { p: `The gap between bull and bear is wide for the same reason: the stock's own history runs from ${n1(OWN.min)}x to ${n1(OWN.max)}x. Book value was ~₹${n0(A.netWorth[b] / X.shares)} a share at Mar-2026, so the base target is close to book and the bear case is well below it.` },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash (negative = net debt) at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Five-year median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'JWL' ? '**Jupiter Wagons**' : `${shortName(p.symbol)}${RAIL_SET.includes(p.symbol) ? ' (base set)' : ROLLING.includes(p.symbol) ? ' (excluded)' : ' (sensitivity)'}`, n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Excluded from the sector move: ${Object.entries(D.peers.excluded).map(([s, w]) => `${shortName(s)} (${rup(w)})`).join('; ')}.` } },
  ],
};
if (altTp.since24 / price - 1 >= 0.15 || latest.length !== 2 || fwd27 < fwdNow) throw new Error('JWL part5: text assumptions changed (no window gives a BUY; two standing brokers)');
module.exports = { street, valuation };
