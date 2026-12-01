// United Breweries report, part 5v: the valuation chapter (P/E, as the street does; multiple = own forward median since
// Apr-2021 on EPS before exceptional items x the FMCG factor for names outside the set; EV/EBITDA and DCF cross-checks;
// sector factor per peer; sensitivities). Scenarios, DCF detail and risks are in part5b.
const X = require('./UBL.ctx');
const { F, V, SC, n0, n1, pc, pc1, pc2, price, mv, MULT, EVM, HB, epsSep, ebitdaSep, val, rating, ST, shortDate, atOurs, jun28,
  P, MED5, MED5EV, derate, derateEv, SET, ALCO, sectorCalc, sectorEv, alcoCalc, alcoEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, shortName, FM, peSep28, peFY28, fwdNowVsMed, ASOF_TXT, epsCagrFwd, pre, ND26, evNow } = X;
const M = X.X, k = 1 + SET_FACTOR / 100, kev = 1 + SET_FACTOR_EV / 100, vsCmp = v => pc((v / price - 1) * 100);
const houseMult = M.half(FM.median * k), r10 = v => Math.round(v / 10) * 10;
const scen = kase => (kase === 'base' ? V : SC[kase]).blend.methods, mval = (kase, key) => scen(kase).find(m => m.key === key).value;

const streetRows = ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', atOurs(s) ? n0(atOurs(s)) : '–', s.thesis + (s.srcNote ? ' [search summary; page blocked]' : '')]);
const drRow = s => [shortName(s) + (s === 'UBL' ? ' (the company; sensitivity only)' : ALCO.includes(s) ? ' (alcobev; sensitivity)' : ''), n1(P[s].pe), n1(MED5[s]), pc1(derate[s]), n1(P[s].evEbitda), n1(MED5EV[s]), pc1(derateEv[s]), SET.includes(s) ? 'FMCG set: used' : 'Not in the base'];
const SR = [
  [`House forwardMedian (Screener prices, reported EPS: ${n1(FM.median)}x) × factor`, houseMult, 'Reported EPS carries exceptional items (FY26 land gain); same answer here'],
  [`Reported EPS, same sampling (${n1(M.HREP.med)}x) × factor`, M.SENS.reported, 'Exceptional items are material (FY26 10% of profit); A18 practice uses EPS before them'],
  [`All weekly closes (${n1(M.HALL.med)}x) × factor`, M.SENS.allWeeks, 'House sampling is every 5th week'],
  [`Since Apr-2022, dropping the FY23-forward year (${n1(M.HP22.med)}x) × factor`, M.SENS.post22, 'FY23 (input squeeze) is not a trough year under the rule (76% of FY20)'],
  [`Last 12 months only (${n1(M.H12.med)}x) × factor`, M.SENS.last12m, 'Not a structural break: the multiple fell because the price fell and FY28E EPS jumps'],
  [`Last 12 months, no factor (${n1(M.H12.med)}x)`, M.SENS.last12mOwn, 'Shown for the recent de-rating; the rule is five-year own × sector'],
  [`Alcobev factor: United Spirits and Radico (${M.FACTOR.alcoPe}%)`, M.SENS.alco, 'Two names: below the three-name minimum (thin-peer-set rule)'],
  [`Alcobev incl. UBL (${M.FACTOR.alco3Pe}%)`, M.SENS.alco3, 'A company is excluded from its own factor (§7c)'],
  [`UBL's own move on Screener's trailing P/E (${pc1(derate.UBL)})`, M.SENS.own, 'No own de-rating in the base (§7c)'],
  [`Midpoint of FMCG (${SET_FACTOR}%) and own (${pc1(derate.UBL)})`, M.SENS.mid, 'No blending (§7c)'],
  ['No sector factor (own median only)', M.SENS.noFactor, 'The house rule applies the sector factor'],
];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} gives {{dcf.tp|inr}} ({{dcf.upside|chg}}); the multiple is UBL's own ${n1(HB.med)}x forward median since 2021 after the FMCG de-rating, far above the street's 48-60x`,
  blocks: [
    { h: 'How the street values United Breweries' },
    { p: `Every broker that discloses a method values UBL on **P/E** (Motilal Oswal 50x Mar-28E, Equirus 48x Jun-28E, an unnamed Buy 60x FY28E). We use the same method on the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}).` },
    { exhibit: { type: 'table', title: 'How the street values the stock (notes standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [...streetRows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Own history × FMCG de-rating; EPS below the street'] }],
      source: 'Motilal Oswal (5-Aug-2026 PDF); Equirus (5-May-2026 PDF); Business Standard (14-Sep-2026; blocked, search summary); ICICI Securities, JPMorgan, Kotak via Investing.com. n.d. = not disclosed' } },
    { h: `Our multiple: ${MULT.base}x, and why` },
    { p: `We start from UBL's own one-year-forward P/E since Apr-2021 (price ÷ next full year's EPS before exceptional items), apply the FMCG factor for names outside the set (${SET_FACTOR}%) and round to the nearest half-turn. The alcobev set excluding UBL (United Spirits, Radico) has only two names, so under the thin-peer-set rule it is a sensitivity (${M.FACTOR.alcoPe}%), not the base. **Be clear about what this does:** UBL has traded at 90-160x forward earnings for most of the window because its earnings were depressed (EPS ₹12-17 against ₹21 in FY19) and the market paid for a recovery. Applying that history (after the de-rating) to our FY28-29E EPS, which already assumes much of the recovery, gives a value far above the price and every broker target. The rule as written does not adjust for this; we flag it rather than override it.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Its own history', `Every 5th weekly close since Apr-2021 (${HB.n} points), price ÷ next full year's EPS before exceptional items: median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By forward year: ${M.FWDFY.map(f => `${f.fy} ${n1(f.med)}x (EPS ₹${n1(f.eps)})`).join(', ')}`, `Starting point: ${n1(HB.med)}x`],
      ['2. Trough rule (P/E, the metric used)', `Forward EPS a loss or below half the best of the prior three years. FY21 (COVID, EPS ₹${n1(pre[2021])} = ${Math.round(pre[2021] / pre[2019] * 100)}% of FY19's ₹${n1(pre[2019])}) is a trough year but never a forward year in the window (Apr-2021 dates look to FY23). FY23 (input squeeze, ₹${n1(pre[2023])}) is ${Math.round(pre[2023] / pre[2020] * 100)}% of FY20's ₹${n1(pre[2020])}: not a trough. FY27E (₹${n1(F.eps[0])}) is ${Math.round(F.eps[0] / pre[2025] * 100)}% of FY25: not a trough`, '**No years removed**'],
      ['3. Sector factor', `FMCG set (11 names) median trailing P/E at the ${ASOF_TXT} close vs five-year medians: **${SET_FACTOR}%** (PLAYBOOK §7c; our reproduction ${pc2(sectorCalc)}). Alcobev (United Spirits ${pc1(derate.UNITDSPR)}, Radico ${pc1(derate.RADICO)}): ${pc2(alcoCalc)}, too thin`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${MULT.base}x**`],
      ['4. Growth', `EPS before one-offs fell from ₹${n1(pre[2019])} (FY19) to ₹${n1(pre[2026])} (FY26); we forecast ${n1(epsCagrFwd)}% a year FY26-29E, mostly margin recovery. The window's multiples were paid on depressed EPS`, 'No growth adjustment in the base (§7c); see the street and sensitivity rows'],
      ['5. Peers', `Trailing P/E at the close: UBL ${n1(P.UBL.pe)}x, United Spirits ${n1(P.UNITDSPR.pe)}x, Radico ${n1(P.RADICO.pe)}x, Allied Blenders ${n1(P.ABDL.pe)}x, Varun Beverages ${n1(P.VBL.pe)}x, HUL ${n1(P.HINDUNILVR.pe)}x, Nestle ${n1(P.NESTLEIND.pe)}x`, `${MULT.base}x Sep-28E = ${n1(V.tp / F.eps[1])}x our FY28E EPS: above every listed consumer peer on forward earnings`],
      ['6. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E), ~${Math.round(F.roe[2])}% (FY29E); cost of equity ${n1(V.ke)}%`, 'Returns only just cover the cost of equity: they do not support a premium multiple'],
      ['7. Street', `Motilal Oswal 50x Mar-28E, Equirus 48x Jun-28E, unnamed Buy 60x FY28E; on our EPS: ₹${n0(atOurs(X.mosl))}, ₹${n0(atOurs(X.eqr))} and ₹${n0(r10(60 * F.eps[1]))}`, `Same method; our multiple is ${Math.round((MULT.base / 50 - 1) * 100)}% above the median street multiple`],
    ], source: 'Screener.in prices and EPS (profit excluding exceptional items); peersAsOf at the NSE close; broker notes; GAM Research (UBL.mult.js, UBL.ctx.js)' } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks (₹ per share)', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value', 'vs target', 'Bull', 'Bear'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, `**${n0(mv('pe').value)}**`, '–', n0(mval('bull', 'pe')), n0(mval('bear', 'pe'))],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep.base)} cr less net debt`, `${EVM.base}x (bull ${EVM.bull}x, bear ${EVM.bear}x)`, n0(mv('ev').value), pc(mv('ev').vsTarget), n0(mval('bull', 'ev')), n0(mval('bear', 'ev'))],
      ['DCF', 'Cross-check', `FCFF FY28-42E at ${n1(V.ke)}%, g 6%`, '–', n0(mv('dcf').value), pc(mv('dcf').vsTarget), n0(mval('bull', 'dcf')), n0(mval('bear', 'dcf'))],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research (engine valuation blend; EV/EBITDA uses net debt at the target date)' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (UBL's own ${n1(M.HEV.med)}x forward median × the FMCG EV factor ${SET_FACTOR_EV}% = ${EVM.base}x) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: it agrees because it is built the same way on the same history. The DCF (₹${n0(mv('dcf').value)}) does not, by a wide margin: at an ${n1(V.ke)}% cost of equity, with margins fading to 14% and 29% of incremental sales tied up in working capital, UBL's cash flows (FCF yield ~${n1(X.fcfYield)}% on FY28E) are worth a fraction of the price. Today the stock trades at ${n1(peFY28)}x FY28E and ${n1(evNow)}x FY28E EV/EBITDA, already ${Math.abs(Math.round(fwdNowVsMed))}% below its forward P/E median. The two history-based methods say the de-rating has gone too far; the cash-flow method says the history was never justified.` },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HB.med)}x; ${n1(peFY28)}x on FY28E now`, unit: 'Price ÷ next full-year EPS before exceptional items (x), every other weekly close', x: M.chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: M.chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; GAM FY27-28E' },
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(M.HEV.med)}x`, unit: 'EV ÷ next full-year EBITDA excl. other income (x), every 5th week', x: M.evS.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: M.evS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: M.HEV.med, text: `Median ${n1(M.HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; net debt at March; GAM' },
    ] },
    { exhibit: { type: 'table', title: `The sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...SET].sort((a, c) => derate[c] - derate[a]).map(drRow), ...ALCO.map(drRow), drRow('UBL'),
      { hl: true, cells: ['**Median of the 11 FMCG names**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Settled factors ${SET_FACTOR}% / ${SET_FACTOR_EV}%${FACTOR_DIFF ? '; reproduction differs' : '; reproduction matches'}`] },
      ['Alcobev excl. UBL (United Spirits, Radico)', '', '', pc2(alcoCalc), '', '', pc2(alcoEv), 'Two names: sensitivity only'],
    ], source: 'Screener.in P/E and EV/EBITDA charts scaled to the NSE close (asof-peers.js); medians Sep-2021 to Sep-2026 (sector-factor.js); PLAYBOOK §7c FMCG set' } },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why it is not the base'], wide: [4], rows: [
      ...SR.map(([v, m, why]) => [v, `${m}x`, n0(val(m)), vsCmp(val(m)), why]),
      ...[X.mosl, X.eqr].map(s => [`${s.broker}: ${s.multiple} ${s.on} on our EPS`, s.multiple, n0(atOurs(s)), vsCmp(atOurs(s)), 'Street multiples are judgement calls, not derived']),
      ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), vsCmp(peSep28 * epsSep.base), 'By construction: the price already assumes it'],
      { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median × FMCG factor (rule as written)'] },
    ], source: 'GAM Research (UBL.mult.js)' } },
  ],
};

module.exports = { valuation, vsCmp, r10 };
