// Radico Khaitan report, part 5v: the valuation chapter (P/E on Sep-28E EPS, as the street does; multiple = own forward median
// since Apr-2021 x the FMCG factor for names outside the set; EV/EBITDA and DCF cross-checks; sector factor per peer;
// sensitivities incl. the post-Apr-2024 window). Scenarios, DCF detail and risks are in part5b.
const X = require('./RADICO.ctx');
const { F, V, SC, n0, n1, pc, pc1, pc2, price, mv, MULT, EVM, epsSep, ebitdaSep, val, r10, dcfV, evV, rating, ST, shortDate, atOurs, jun28,
  P, MED5, MED5EV, derate, derateEv, SET, ALCO, sectorCalc, sectorEv, alcoCalc, alcoEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, shortName, peSep28, peFY28, fwdNowVsMed, ASOF_TXT, epsCagrHist, epsCagrFwd } = X;
const M = X.X, HB = M.HB, FA = M.FACTOR, S = M.SENS, k = 1 + SET_FACTOR / 100, vsCmp = v => pc((v / price - 1) * 100);
const scen = kase => (kase === 'base' ? V : SC[kase]).blend.methods, mval = (kase, key) => scen(kase).find(m => m.key === key).value;
const streetRows = ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', atOurs(s) ? n0(atOurs(s)) : '–', s.thesis + (s.methodFlag ? ` [${s.methodFlag}]` : '')]);
const drRow = s => [shortName(s) + (s === 'RADICO' ? ' (the company; sensitivity only)' : ALCO.includes(s) ? ' (alcobev; sensitivity)' : ''), n1(P[s].pe), n1(MED5[s]), pc1(derate[s]), n1(P[s].evEbitda), n1(MED5EV[s]), pc1(derateEv[s]), SET.includes(s) ? 'FMCG set: used' : 'Not in the base'];
const SR = [
  [`Alcobev factor: United Spirits and UBL (${FA.alcoPe}%)`, S.alco, 'Two names: below the three-name minimum (thin-peer-set rule)'],
  [`Alcobev incl. Radico (${FA.alco3Pe}%)`, S.alco3, 'A company is excluded from its own factor (§7c)'],
  [`Radico's own move on Screener's trailing P/E (${pc1(derate.RADICO)})`, S.own, 'No own de-rating (or re-rating) in the base (§7c)'],
  [`Midpoint of FMCG (${SET_FACTOR}%) and own (${pc1(derate.RADICO)})`, S.mid, 'No blending (§7c)'],
  ['No sector factor (own median only)', S.noFactor, 'The house rule applies the sector factor'],
  [`Post-break window: since Apr-2024 (${n1(M.HPOST.med)}x) × FMCG same-window move (${FA.post24Pe}%)`, S.post24, 'Regime-break sensitivity (house rule: base on the rule as written); the forward multiple did not re-rate'],
  [`Since Apr-2024 × alcobev same-window move (${FA.alcoPost24Pe}%)`, S.post24alco, 'Two-name set and a short window'],
  [`EPS before exceptional items (${n1(M.HEXC.med)}x) × factor`, S.exExc, 'Exceptional items immaterial (FY26 1.7% of profit)'],
  [`All weekly closes (${n1(M.HALL.med)}x) × factor`, S.allWeeks, 'House sampling is every 5th week'],
  [`Last 12 months only (${n1(M.H12.med)}x) × factor`, S.last12m, 'Too short; shown for the latest run'],
];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}} ({{dcf.upside|chg}}); the FMCG de-rating takes Radico's ${n1(HB.med)}x history down to ${MULT.base}x, against 55-60x at the street`,
  blocks: [
    { h: 'How the street values Radico' },
    { p: `Five of the six brokers that disclose a method value Radico on **P/E on one-year-forward EPS**: Motilal Oswal and ICICI Securities 60x FY28E, Jefferies 60x Jun-28E, Antique 55x H1FY29E and Systematix 58x Sep-27E (at initiation); Choice uses a DCF. We use the same method on the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}).` },
    { exhibit: { type: 'table', title: 'How the street values the stock (notes standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [...streetRows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Best growth in the sector, priced for more; FMCG de-rating applies'] }],
      source: 'ICICI Securities (30-Jul-2026 PDF); Motilal Oswal (29-Jul-2026 PDF); Antique, Systematix, Equirus (Business Today, 2-Aug-2026); Choice (30-Jul-2026 summary); Jefferies (Business Today, 29-Jun-2026). n.d. = not disclosed' } },
    { h: `Our multiple: ${MULT.base}x, and why` },
    { p: `We start from Radico's own one-year-forward P/E since Apr-2021 (house forwardMedian: price ÷ the next full April-March year's EPS, every 5th weekly close) and apply the FMCG factor for names outside the set (${SET_FACTOR}%), rounding to the nearest half-turn. The natural alcobev set excluding Radico (United Spirits, UBL) has only two names, so under the thin-peer-set rule it is a sensitivity (${FA.alcoPe}%), not the base, as for United Spirits. **Is there a regime break?** Radico's price rose ~8x in the window, but its forward P/E did not re-rate: the median by forward year runs ${M.FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}. The re-rating was in earnings, not the multiple, so the rule as written stands; the post-Apr-2024 window (after Sitapur and the P&A acceleration) is a sensitivity and gives a lower multiple.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Its own history', `Every 5th weekly close since Apr-2021 (${HB.n} points): median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). Trough rule (P/E, the metric used): no forward year below half its prior three-year peak (FY23's ₹16.5 vs ₹20.8 peak), so none excluded. Exceptional items immaterial (median before them ${n1(M.HEXC.med)}x)`, `Starting point: ${n1(HB.med)}x`],
      ['2. Sector factor', `FMCG set (11 names) median trailing P/E at the ${ASOF_TXT} close vs five-year medians: **${SET_FACTOR}%** (PLAYBOOK §7c; our reproduction ${pc2(sectorCalc)}). Alcobev (United Spirits ${pc1(derate.UNITDSPR)}, UBL ${pc1(derate.UBL)}): ${pc2(alcoCalc)}, too thin`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${MULT.base}x**`],
      ['3. Growth', `EPS grew ${n1(epsCagrHist)}% a year FY23-26 (from a trough; margins doubled); we forecast ${n1(epsCagrFwd)}% a year FY26-29E. The window paid ~48x for earnings that then grew 25-40% a year`, 'Supports a premium multiple; no growth uplift in the base (§7c)'],
      ['4. Peers', `Trailing P/E at the close: Allied Blenders ${n1(P.ABDL.pe)}x, Tilaknagar ${n1(P.TI.pe)}x, United Spirits ${n1(P.UNITDSPR.pe)}x, UBL ${n1(P.UBL.pe)}x; Nestle ${n1(P.NESTLEIND.pe)}x, HUL ${n1(P.HINDUNILVR.pe)}x; Radico ${n1(P.RADICO.pe)}x`, `${MULT.base}x Sep-28E = ${n1(mv('pe').value / F.eps[1])}x FY28E: below every listed spirits peer on trailing earnings`],
      ['5. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E); cost of equity ${n1(V.ke)}%`, 'Supports a premium to the market'],
      ['6. Street', `MOSL/I-Sec 60x FY28E, Jefferies 60x Jun-28E, Antique 55x Sep-28E: on our EPS ₹${n0(atOurs(X.mosl))}, ₹${n0(atOurs(X.jef))} and ₹${n0(atOurs(X.ant))}`, 'Same method; our multiple applies the sector de-rating'],
    ], source: 'Screener.in prices and EPS; peersAsOf at the NSE close; broker notes; GAM Research (RADICO.mult.js, RADICO.ctx.js)' } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks (₹ per share)', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value', 'vs target', 'Bull', 'Bear'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, `**${n0(mv('pe').value)}**`, '–', n0(mval('bull', 'pe')), n0(mval('bear', 'pe'))],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep.base)} cr + net cash`, `${EVM.base}x (bull ${EVM.bull}x, bear ${EVM.bear}x)`, n0(evV), pc(mv('ev').vsTarget), n0(mval('bull', 'ev')), n0(mval('bear', 'ev'))],
      ['DCF', 'Cross-check', `FCFF FY28-42E at ${n1(V.ke)}%, g 6%`, '–', n0(dcfV), pc(mv('dcf').vsTarget), n0(mval('bull', 'dcf')), n0(mval('bear', 'dcf'))],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (Radico's own ${n1(M.HEV.med)}x forward median × the FMCG EV factor ${SET_FACTOR_EV}% = ${EVM.base}x) gives ₹${n0(evV)}, ${pc(mv('ev').vsTarget)} vs the target: the same message. The DCF (₹${n0(dcfV)}) is far lower: at a ${n1(V.ke)}% cost of equity and 6% terminal growth, even 20%+ earnings growth for three years and ~12% fading to 9% for twelve more is worth less than half the price; working capital (~30% of sales) absorbs much of the growth. Every method we use says the price assumes more than our forecasts.` },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HB.med)}x; ${n1(peFY28)}x on FY28E now`, unit: 'Price ÷ next full-year EPS (x), every weekly close; FY27-28E = GAM', x: M.chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: M.chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; GAM FY27-28E' },
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(M.HEV.med)}x`, unit: 'EV ÷ next full-year EBITDA (x), every 5th week', x: M.evS.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: M.evS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: M.HEV.med, text: `Median ${n1(M.HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices, borrowings and cash at March; GAM FY27-28E' },
    ] },
    { exhibit: { type: 'table', title: `The sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...SET].sort((a, c) => derate[c] - derate[a]).map(drRow), ...ALCO.map(drRow), drRow('RADICO'),
      { hl: true, cells: ['**Median of the 11 FMCG names**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Settled factors ${SET_FACTOR}% / ${SET_FACTOR_EV}%${FACTOR_DIFF ? '; reproduction differs' : '; reproduction matches'}`] },
      ['Alcobev excl. Radico (United Spirits, UBL)', '', '', pc2(alcoCalc), '', '', pc2(alcoEv), 'Two names: sensitivity only'],
    ], source: 'Screener.in P/E and EV/EBITDA charts scaled to the NSE close (asof-peers.js); medians Sep-2021 to Sep-2026 (sector-factor.js); PLAYBOOK §7c FMCG set' } },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why it is not the base'], wide: [4], rows: [
      ...SR.map(([v, m, why]) => [v, `${m}x`, n0(val(m)), vsCmp(val(m)), why]),
      ...[X.mosl, X.jef, X.ant].map(s => [`${s.broker}: ${s.multiple} ${s.on} on our EPS`, s.multiple, n0(atOurs(s)), vsCmp(atOurs(s)), 'Street multiples are judgement calls, not derived']),
      ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), vsCmp(peSep28 * epsSep.base), 'By construction: the price already assumes it'],
      { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median × FMCG factor'] },
    ], source: 'GAM Research (RADICO.mult.js)' } },
  ],
};

module.exports = { valuation, vsCmp };
