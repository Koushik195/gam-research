// TITAGARH report, part 5: street view and valuation (turnaround window, one-offs, peer sets, sensitivities, DCF, peers).
const X = require('./TITAGARH.ctx');
const { streetBlocks } = require('./valuation-blend');
const { C, D, F, V, A, n0, n1, pc, pc1, rup, half, ASOF_TXT, POST, price, shares, b, FM, OWN, OWNREP, OWN21, exSeries, fyOf, stats, byFY, exEps, fwd27, fwdNow, P, drP, medP, med5, RAIL_SET, CAPGOODS, ROLLING, ROLL_EXCLUDED,
  sector, sector5, subsets, k, k5, shortName, MULT, ALT, altTp, tpAt, epsSep, EVS, evMULT, DCFALT, mv, rating, ST, latest, medTp, stMult, nBuy, shortDate, PEERS } = X;
const peMult = MULT.base, evMult = evMULT.base;
const vs = v => pc((v / price - 1) * 100);
const fx = p => (1 + p / 100).toFixed(3);
const r10 = v => Math.round(v / 10) * 10;
// Sensitivity: base window without the FY26-slump dates (Apr-2024 to Mar-2025, priced on FY26 EPS)
const NO26 = stats(exSeries.filter(([d]) => fyOf(d) !== 2026)), no26M = half(NO26.med * k);
const cagr = (Math.pow(F.eps[2] / exEps[2026], 1 / 3) - 1) * 100;
const JV_EQ = 500 * 0.49, jvPs = JV_EQ * 2.5 / shares; // Jefferies' Apr-2026 2.5x on Titagarh's 49% of the ₹500 cr JV equity

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: all ${latest.length} positive, median target ₹${n0(medTp)}; P/E on earnings two to three years out`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'Older views (superseded or over a year old; not in the median)', head: ['Broker', 'Rating', 'Target (₹)', 'Date / note'], wide: [3], rows: D.street.older.map(([a, r, t, d]) => [a, r, n0(t), rup(d)]), source: 'Press reports as dated in the table; Trendlyne' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Why'], wide: [1], rows: D.critiques.map(r => r.map(rup)), source: 'Company calls, presentations and AR FY26; broker notes to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = s => `${shortName(s)} ${pc1(drP[s])}`;
const row = (lbl, der, m, tp) => [lbl, der, `${m}x`, n0(tp), vs(tp)];
const sensRows = [
  row('**Base: own median since 1-Apr-2023, EPS before one-offs × railway move over the same window (the rule)**', `${n1(OWN.med)}x × ${k.toFixed(4)}`, peMult, V.tp),
  row('Since-2021 window, EPS before one-offs × five-year railway move', `${n1(OWN21.med)}x × ${k5.toFixed(4)}`, ALT.since21, altTp.since21),
  row(`Since-2021 window, reported EPS (house function, ${FM.troughYears.join(' and ')} out as troughs) × five-year railway move`, `${n1(FM.median)}x × ${k5.toFixed(4)}`, ALT.house21, altTp.house21),
  row('Since 1-Apr-2023, reported EPS (FY25 and FY26 out as troughs) × same-window move', `${n1(OWNREP.med)}x × ${k.toFixed(4)}`, ALT.reported, altTp.reported),
  row('Base window without the Apr-2024 to Mar-2025 dates (the rally, priced on slump-year FY26 EPS)', `${n1(NO26.med)}x × ${k.toFixed(4)}`, no26M, tpAt(no26M)),
  row('Last 18 months only × same-window move', `${n1(X.OWN25.med)}x × ${fx(subsets.win25)}`, ALT.last18, altTp.last18),
  row('Capital-goods move (CG Power, Thermax, L&T, Cummins, Kalpataru, Triveni Turbine)', `${n1(OWN.med)}x × ${fx(subsets.cap)}`, ALT.cap, altTp.cap),
  row('Railway + capital-goods sets combined', `${n1(OWN.med)}x × ${fx(subsets.combined)}`, ALT.combined, altTp.combined),
  row('Rolling-stock makers only (JWL, Texmaco, BEML; all distorted)', `${n1(OWN.med)}x × ${fx(subsets.rolling)}`, ALT.rolling, altTp.rolling),
  row('No sector move (own median only)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row(`Street: ICICI Securities' and Arihant's multiple on our Sep-28E EPS`, 'Both 35x', stMult, tpAt(stMult)),
  row('Street: Jefferies\' core multiple (Apr-2026) on our Sep-28E EPS, wheel JV not added', '25x', 25, tpAt(25)),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}, a ${rating}; the result rests on when the history starts`,
  blocks: [
    ...streetBlocks('TITAGARH', {
      rating,
      streetIntro: 'Every broker that discloses a method values Titagarh on **P/E**, two to three years out: ICICI Securities 35x H1FY29E (12 months to Sep-2028), Arihant 35x FY29E, Jefferies 25x Mar-28E for the core business plus the wheel JV (Apr-2026 note). We use the same method on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', /H1FY29E/.test(s.on || '') ? 'Sep-28E EPS (H1FY29E)' : s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'Passenger ramp and freight recovery lift EPS ~2.5x from FY26; delivery is the risk',
      streetSource: rup(D.street.src),
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E. Titagarh lost money in FY18-21 and earned about zero in FY22, then ₹10.9 a share in FY23, so the house turnaround rule starts the history on 1 April 2023, not April 2021: before that the market was not yet paying for profits it could not see. We use EPS before the Firema one-offs and adjust by the move of the listed railway stocks over the same window, and nothing else (house rule). Growth, peers and returns are checks.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2023 on EPS before one-offs (FY25 ₹${n1(exEps[2025])} as first reported, FY26 ₹${n1(exEps[2026])}): median ${n1(OWN.med)}x, 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by earnings year ${[2025, 2026, 2027, 2028].map(y => `FY${y - 2000} ${n1(byFY(exEps, y))}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E. On this EPS no year is a trough`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Railway set vs each name's own median trailing P/E since 1-Apr-2023, on ${ASOF_TXT}: ${RAIL_SET.map(rrTxt).join(', ')}; median ${pc1(sector)}. Titagarh itself ${pc1(drP.TITAGARH)}. The natural peers (JWL, Texmaco, BEML) are all distorted, so the set is widened`, `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS before one-offs ₹${n1(exEps[2026])} (FY26) to ₹${n1(F.eps[2])} (FY29E): ${Math.round(cagr)}% a year. ICICI Securities has a 52% PAT CAGR on reported FY26; Jefferies a 43% EPS CAGR to FY30E`, `${peMult}x on Sep-28E needs growth to continue after FY29`],
        ['4. Peers (check)', `Trailing P/E: ${RAIL_SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Jupiter Wagons ${n1(P.JWL.pe)}x, Texmaco ${n1(P.TEXRAIL.pe)}x, BEML ${n1(P.BEML.pe)}x`, 'Titagarh\'s multiple is above the railway service names, in line with the other train and wagon makers'],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 (${n1(A.roe[b - 2])}% in FY24) against a ${n1(V.ke)}% cost of equity; {{F.roe.2|pct}} by FY29E on our forecasts`, 'Returns only reach the cost of equity by FY28-29E: no premium is earned yet'],
        ['6. Turnaround flag', `Since April 2021 the same median is ${n1(OWN21.med)}x (EPS before one-offs) or ${n1(FM.median)}x (reported, troughs out), because 2021-23 prices were only 4-10x the profits that followed`, `${ALT.since21}x → ₹${n0(altTp.since21)} (${vs(altTp.since21)}) or ${ALT.house21}x → ₹${n0(altTp.house21)} (${vs(altTp.house21)}): shown, not used`],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); AR FY26; railway set as in the GAM reports on RailTel, HBL Engineering and BEML; GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: FM.median, label: `Median since Apr-2021, troughs out: ${n1(FM.median)}x`, title: 'Forward P/E on reported EPS: 4-10x before the turnaround; 2024 spike is the Firema-hit FY26 EPS', yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA less net debt) gives ₹${n0(r10(mv('ev').value))} (${vs(mv('ev').value)}): ${evMult}x is the ${n1(EVS.med)}x median of Titagarh's own forward EV/EBITDA on the same dates times the same railway move. It agrees with the P/E on direction. **The DCF does not:** ₹${n0(r10(mv('dcf').value))}, because the model holds working capital at ${Math.round(F.owcPct)}% of revenue and adds capex of ₹${n0(F.capex.reduce((s, x) => s + x, 0))} cr over three years, so free cash flow is negative through FY29E. With working capital on new revenue at 20% of sales (management's ~75-day norm for passenger work) our replica gives ₹${n0(DCFALT.owc20)}, and at 10% ₹${n0(DCFALT.owc10)}. Even then the cash flows in our 10-year horizon do not support today's price: buyers are paying for growth well beyond the current order book.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: `GAM Research; Screener.in price, EPS and P/E series to ${ASOF_TXT}; peer sets as defined in this report` } },
    { callout: `**Read the rating with this flag.** The BUY depends on the turnaround rule. Starting the history in April 2021 instead gives ₹${n0(altTp.since21)} on EPS before one-offs (a HOLD, just short of the +15% line) and ₹${n0(altTp.house21)} on reported EPS (a SELL, but that median is built on prices paid before anyone knew the turnaround would happen). Every version that starts in April 2023 gives ₹${n0(tpAt(no26M))}-${n0(altTp.rolling)}, all BUYs. Our ${peMult}x is also above the highest multiple any broker uses (35x, which would give ₹${n0(tpAt(35))}); at Jefferies' 25x the target would be ₹${n0(tpAt(25))}, below the market.` },
    { p: `**What we leave out.** The 49% forged-wheel JV is in our numbers only as a start-up loss. Jefferies valued it at 2.5x the money invested in April 2026; on Titagarh's share of the ₹500 cr of equity both partners have put in, that would be ~₹${n0(JV_EQ * 2.5)} cr or ~₹${n0(jvPs)} a share. We treat it as upside, not base value, until it invoices. The promoter warrants (₹947) would add ~1.6% to the share count and ₹150 cr of further cash if converted.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th-percentile forward P/E since Apr-2023 × the railway move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th-percentile forward P/E since Apr-2023 × the railway move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash (negative = net debt) at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median P/E since Apr-2023', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'TITAGARH' ? '**Titagarh**' : `${shortName(p.symbol)}${RAIL_SET.includes(p.symbol) ? ' (base set)' : ROLLING.includes(p.symbol) ? ' (excl.)' : ' (sens.)'}`, n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), medP[p.symbol] ? n1(medP[p.symbol]) : '–', drP[p.symbol] == null ? '–' : pc1(drP[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; trailing EPS as reported. Excluded from the sector move: ${Object.entries(ROLL_EXCLUDED).map(([s, why]) => `${shortName(s)} (${why})`).join('; ')}. Sensitivity names are shown, not used in the base.` } },
  ],
};
module.exports = { street, valuation };
