// United Spirits report, part 5v: the valuation chapter (P/E on core EPS + RCB, as the street does; core multiple = own forward
// median since Apr-2021 on a consistent core basis x the FMCG factor for names outside the set; EV/EBITDA and DCF cross-checks;
// sector factor per peer; sensitivities). Scenarios, DCF detail and risks are in part5b.
const X = require('./UNITDSPR.ctx');
const { F, V, SC, n0, n1, pc, pc1, pc2, price, mv, MULT, EVM, epsSep, ebitdaSep, coreVal, val, RCB_PS, RCB_NET, dcfCore, dcfPlus, evPlus, rating, ST, shortDate, atOurs, jun28,
  P, MED5, MED5EV, derate, derateEv, SET, ALCO, sectorCalc, sectorEv, alcoCalc, alcoEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, shortName, FM, peSep28, peFY28, fwdNowVsMed, ASOF_TXT, epsCagrHist, epsCagrFwd } = X;
const M = X.X, HB = M.HB, k = 1 + SET_FACTOR / 100, kev = 1 + SET_FACTOR_EV / 100, vsCmp = v => pc((v / price - 1) * 100);
const houseMult = M.half(FM.median * k), r10 = v => Math.round(v / 10) * 10;
const scen = kase => (kase === 'base' ? V : SC[kase]).blend.methods, mval = (kase, key) => scen(kase).find(m => m.key === key).value;

const streetRows = ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', s.rcbPs ? `₹${s.rcbPs}` : (/RCB/.test(s.method) ? 'n.d.' : '–'), s.thesis + (s.methodFlag ? ` [${s.methodFlag}]` : '')]);
const drRow = s => [shortName(s) + (s === 'UNITDSPR' ? ' (the company; sensitivity only)' : ALCO.includes(s) ? ' (alcobev; sensitivity)' : ''), n1(P[s].pe), n1(MED5[s]), pc1(derate[s]), n1(P[s].evEbitda), n1(MED5EV[s]), pc1(derateEv[s]), SET.includes(s) ? 'FMCG set: used' : 'Not in the base'];
const SR = [
  [`House forwardMedian (Screener prices, reported EPS incl. RCB and exceptional items: ${n1(FM.median)}x) × factor`, houseMult, 'Reported EPS mixes in RCB (sold) and the FY23 brand-sale gain'],
  [`Reported EPS on the same RCB treatment (${n1(M.HREP.med)}x) × factor`, M.SENS.reported, 'Exceptional items are material (FY23 +₹176 cr); A18 batch practice uses EPS before them'],
  [`FY26 also before company-flagged one-offs (${n1(M.HUND.med)}x) × factor`, M.SENS.underlying, 'The rule excludes exceptional items, not other one-offs'],
  [`RCB at ₹${n0(RCB_PS)} deducted throughout the window (${n1(M.HDED.med)}x) × factor`, M.SENS.deductAlways, 'The market did not know the deal value in 2021-25'],
  [`All weekly closes (${n1(M.HALL.med)}x) × factor`, M.SENS.allWeeks, 'House sampling is every 5th week'],
  [`Since Apr-2024 only (${n1(M.HP24.med)}x) × five-year factor`, M.SENS.post24, 'No structural break in USL\'s history; shown for the recent re-rating'],
  [`Alcobev factor: UBL and Radico (${M.FACTOR.alcoPe}%)`, M.SENS.alco, 'Two names: below the three-name minimum (thin-peer-set rule)'],
  [`Alcobev incl. United Spirits (${M.FACTOR.alco3Pe}%)`, M.SENS.alco3, 'A company is excluded from its own factor (§7c)'],
  [`USL's own move on Screener's trailing P/E (${pc1(derate.UNITDSPR)})`, M.SENS.own, 'No own de-rating in the base (§7c)'],
  [`Midpoint of FMCG (${SET_FACTOR}%) and own (${pc1(derate.UNITDSPR)})`, M.SENS.mid, 'No blending (§7c)'],
  ['No sector factor (own median only)', M.SENS.noFactor, 'The house rule applies the sector factor'],
];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E core EPS + ₹${n0(RCB_PS)} for RCB gives {{dcf.tp|inr}} ({{dcf.upside|chg}}); the sector de-rating takes USL's ${n1(HB.med)}x history down to ${MULT.base}x`,
  blocks: [
    { h: 'How the street values United Spirits' },
    { p: `Every broker that discloses a method values USL on **P/E on core (standalone, alcobev) EPS** and adds **RCB separately** at its tax-adjusted sale value (Nirmal Bang, JM Financial, Motilal Oswal; Kotak values "alcobev" on P/E). We use the same method on the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}), plus RCB at ₹${n0(RCB_PS)} a share.` },
    { exhibit: { type: 'table', title: 'How the street values the stock (notes standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'RCB / sh', 'Thesis'], wide: [7], rows: [...streetRows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E + RCB**', `**${MULT.base}x**`, '**Sep-28E**', `**₹${n0(RCB_PS)}**`, 'Core priced for more growth than it delivers; FMCG de-rating applies'] }],
      source: 'Nirmal Bang, Motilal Oswal (24-Jul-2026 PDFs); JM Financial (Business Standard, 24-Jul-2026); Kotak (PCG summary, 30-Jun-2026); Nomura (Moneycontrol, Jul-2026); Jefferies (Business Today, 29-Jun-2026); Geojit (Trendlyne). n.d. = not disclosed' } },
    { h: `Our core multiple: ${MULT.base}x, and why` },
    { p: `We start from USL's own one-year-forward P/E since Apr-2021 on a **consistent core basis**: EPS before exceptional items; RCB valued inside the group (at the group multiple) until the 24-Mar-2026 sale agreement and as cash after it; then apply the FMCG factor for names outside the set (${SET_FACTOR}%) and round to the nearest half-turn. The natural alcobev set excluding USL (UBL, Radico) has only two names, so under the thin-peer-set rule it is a sensitivity (${M.FACTOR.alcoPe}%), not the base.` },
    { exhibit: { type: 'table', title: 'Deriving the core multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Its own history', `Every 5th weekly close since Apr-2021 (${HB.n} points), price ÷ next full year's EPS before exceptional items (core + RCB before the deal; price less ₹${n0(RCB_PS)} over core EPS after): median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). Trough rule (P/E, the metric used): no forward year below half its prior three-year peak, so no years excluded. By forward year: ${M.FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}`, `Starting point: ${n1(HB.med)}x`],
      ['2. Sector factor', `FMCG set (11 names) median trailing P/E at the ${ASOF_TXT} close vs five-year medians: **${SET_FACTOR}%** (PLAYBOOK §7c; our reproduction ${pc2(sectorCalc)}). Alcobev (UBL ${pc1(derate.UBL)}, Radico ${pc1(derate.RADICO)}): ${pc2(alcoCalc)}, too thin`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${MULT.base}x**`],
      ['3. Growth', `Core EPS grew ${n1(epsCagrHist)}% a year FY23-26 (mix, margins, debt repaid); we forecast ${n1(epsCagrFwd)}% a year FY26-29E from the underlying base. The window's multiples were paid for faster growth than we expect`, 'No growth adjustment in the base (§7c)'],
      ['4. Peers', `Trailing P/E at the close: Radico ${n1(P.RADICO.pe)}x, Allied Blenders ${n1(P.ABDL.pe)}x, Tilaknagar ${n1(P.TI.pe)}x, United Breweries ${n1(P.UBL.pe)}x; HUL ${n1(P.HINDUNILVR.pe)}x, Nestle ${n1(P.NESTLEIND.pe)}x, VBL ${n1(P.VBL.pe)}x`, `${MULT.base}x Sep-28E = ${n1(coreVal('base') / F.eps[1])}x our FY28E core EPS: below the smaller, faster-growing spirits peers`],
      ['5. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E, before RCB cash); cost of equity ${n1(V.ke)}%`, 'Supports a premium to the market, not a growth multiple'],
      ['6. Street', `Nirmal Bang 48x, JM 45x, Kotak 44x Jun-28E; on our Jun-28E EPS (₹${n1(jun28)}) plus RCB those give ₹${n0(atOurs(X.nb))}, ₹${n0(atOurs(X.jm))} and ₹${n0(r10(44 * jun28 + RCB_PS))}`, 'Same method; our multiple applies the sector de-rating'],
    ], source: 'Screener.in prices; AR FY24/FY26 (EPS before exceptional items, RCB profit); peersAsOf at the NSE close; broker notes; GAM Research (UNITDSPR.mult.js, UNITDSPR.ctx.js)' } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks (₹ per share; all include RCB at ₹' + n0(RCB_PS) + ')', head: ['Method', 'Role', 'Basis', 'Core multiple', 'Core value', '+ RCB', 'Value', 'vs target', 'Bull', 'Bear'], rows: [
      ['**P/E (core) + RCB**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, n0(coreVal('base')), n0(RCB_PS), `**${n0(mv('pe').value)}**`, '–', n0(mval('bull', 'pe')), n0(mval('bear', 'pe'))],
      ['EV/EBITDA (core) + RCB', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep.base)} cr + net cash`, `${EVM.base}x (bull ${EVM.bull}x, bear ${EVM.bear}x)`, n0(evPlus - RCB_PS), n0(RCB_PS), n0(evPlus), pc(mv('ev').vsTarget), n0(mval('bull', 'ev')), n0(mval('bear', 'ev'))],
      ['DCF (core) + RCB', 'Cross-check', `FCFF FY28-42E at ${n1(V.ke)}%, g 6%`, '–', n0(dcfCore), n0(RCB_PS), n0(dcfPlus), pc((dcfPlus / mv('pe').value - 1) * 100), n0(mval('bull', 'dcf') + RCB_PS), n0(mval('bear', 'dcf') + RCB_PS)],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research. Engine workaround: the model\'s P/E and EV/EBITDA lines carry composite multiples (core + RCB per share ÷ the metric), so the Excel model reproduces these values; the engine\'s DCF line is the core value only' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (USL's own ${n1(M.HEV.med)}x forward median × the FMCG EV factor ${SET_FACTOR_EV}% = ${EVM.base}x) gives ₹${n0(evPlus)} with RCB, ${pc(mv('ev').vsTarget)} vs the target: it broadly agrees. The DCF (₹${n0(dcfCore)} core + ₹${n0(RCB_PS)} = ₹${n0(dcfPlus)}) does not: at an ${n1(V.ke)}% cost of equity and 6% terminal growth, the core's cash flows (FCF yield ~${n1(X.fcfYield)}% on FY28E) are worth far less than the price, a gap common to premium Indian consumer stocks. The market prices USL at a much lower discount rate; our de-rated multiple already embeds some of the DCF's scepticism.` },
    { pair: [
      { type: 'line', title: `Core forward P/E since Apr-2021: median ${n1(HB.med)}x; ${n1(peFY28)}x on FY28E now`, unit: 'Price (less RCB after 24-Mar-2026) ÷ next full-year core EPS before one-offs (x), every weekly close', x: M.chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: M.chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; AR EPS before exceptional items and RCB; GAM FY27-28E' },
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(M.HEV.med)}x`, unit: 'EV (less RCB after the deal) ÷ next full-year EBITDA (x), every 5th week', x: M.evS.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: M.evS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: M.HEV.med, text: `Median ${n1(M.HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; net cash at March; group EBITDA before the deal, core after; GAM' },
    ] },
    { exhibit: { type: 'table', title: `The sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...SET].sort((a, c) => derate[c] - derate[a]).map(drRow), ...ALCO.map(drRow), drRow('UNITDSPR'),
      { hl: true, cells: ['**Median of the 11 FMCG names**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Settled factors ${SET_FACTOR}% / ${SET_FACTOR_EV}%${FACTOR_DIFF ? '; reproduction differs' : '; reproduction matches'}`] },
      ['Alcobev excl. USL (UBL, Radico)', '', '', pc2(alcoCalc), '', '', pc2(alcoEv), 'Two names: sensitivity only'],
    ], source: `Screener.in P/E and EV/EBITDA charts scaled to the NSE close (asof-peers.js); medians Sep-2021 to Sep-2026 (sector-factor.js); PLAYBOOK §7c FMCG set` } },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case; RCB ₹' + n0(RCB_PS) + ' added in every row)', head: ['View', 'Core multiple', 'Value (₹)', 'vs CMP', 'Why it is not the base'], wide: [4], rows: [
      ...SR.map(([v, m, why]) => [v, `${m}x`, n0(val(m)), vsCmp(val(m)), why]),
      ...[X.nb, X.jm].map(s => [`${s.broker}: ${s.multiple} ${s.on} + ₹${s.rcbPs} on our EPS`, s.multiple, n0(atOurs(s)), vsCmp(atOurs(s)), 'Street multiples are judgement calls, not derived']),
      ['Today\'s core forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base + RCB_PS)), vsCmp(peSep28 * epsSep.base + RCB_PS), 'By construction: the price already assumes it'],
      { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median (core basis) × FMCG factor'] },
    ], source: 'GAM Research (UNITDSPR.mult.js)' } },
  ],
};

module.exports = { valuation, vsCmp, r10 };
