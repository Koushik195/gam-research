// Pfizer Ltd report, part 5: street view, valuation (P/E primary on the street's method; multiple = own forward median since
// Apr-2021 on EPS before exceptional items x the pharma sector factor for names outside the set; EV/EBITDA and DCF cross-checks;
// sensitivities incl. the flagged post-Apr-2023 window; scenarios; peers), risks & honest summary.
const X = require('./PFIZER.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, AS, SC, n0, n1, pc, pc1, pc2, rup, ASOF_TXT, price, mv, FM, HB, HBW, FWDFY, sBaseWk, troughRows, post23, peFY27, peFY28, peSep28, peTtm, fwdNowVsMed, medOf,
  PEERS, P, MED5, MED5EV, derate, derateEv, SET, EXCL, MNC, sectorCalc, sectorEv, sectorAll, sectorMnc, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, FACTOR_DIFF_EV, k, kev, ownDr, shortName,
  MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, keV, roeSus, gSus, justPe, SENS, evHist, HEV, HEVS, EVM, evTtmNow,
  rating, ruleText, buyBelow, sellAbove, ST, isec, idir, nb, withTp, medTp, minTp, maxTp, divYield, fcfYield, cashShare, streetSep, shortDate, Q1, lumpPs, mpShare, fromPeak } = X;
const r10 = v => Math.round(v / 10) * 10;
const vsCmp = v => pc((v / price - 1) * 100);
const minRatio = Math.min(...troughRows.map(t => t.ratio));
const post23Val = val(SENS.post23);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three notes, targets ₹${n0(minTp)}-${n0(maxTp)}, all on ~28x P/E, all written before Minipress XL went`,
  blocks: [
    { p: `Three notes were standing on ${ASOF_TXT}, all from late July after Q1FY27. **ICICI Securities** (institutional, 28-Jul-2026) rates Pfizer Buy with a ₹${n0(isec.tp)} target; we could read only the listing and a summary of its 10-Jul annual-report note (FY28E EPS ₹217.6, so ~27.6x is implied; method not disclosed). **ICICI Direct** (29-Jul-2026) rates it Buy with ₹${n0(idir.tp)} on 28x FY28E EPS of ₹${n1(idir.epsUsed)}, expecting ~10% revenue growth from launches and the Cipla deal. **Nirmal Bang** (28-Jul-2026) rates it Hold with ₹${n0(nb.tp)} on 28x Jun-28E EPS of ₹${n0(nb.epsUsed)}, arguing a mature portfolio and few launches keep growth mid-single-digit. The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} from ₹${n0(price)}. None was revised for the Minipress XL exit by 30-Sep that we could find; the price fell ~20% after they were written.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(([a, w]) => [rup(a), rup(w)]), source: 'Broker notes, annual reports and filings to 30-Sep-2026' } },
  ],
};

const drRow = s => [shortName(s) + (EXCL.includes(s) ? ' (excluded)' : s === 'PFIZER' ? ' (the company itself)' : (s === 'GLAXO' || s === 'ASTRAZEN') ? ' (outside the set)' : ''), n1(P[s].pe), n1(MED5[s]), pc1(derate[s]), n1(P[s].evEbitda), n1(MED5EV[s]), pc1(derateEv[s]), EXCL.includes(s) ? rup(D.peers.excluded[s]) : s === 'PFIZER' ? 'Outside the set; own de-rating only a sensitivity' : (s === 'GLAXO' || s === 'ASTRAZEN') ? 'MNC sensitivity only' : 'Used'];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the post-2023 history gives ₹${n0(post23Val)}, the street multiple ₹${n0(r10(streetSep))}, the DCF ₹${n0(mv('dcf').value)}`,
  blocks: [
    ...streetBlocks('PFIZER', {
      rating,
      streetIntro: `All three houses value Pfizer on **P/E**: ICICI Direct 28x FY28E, Nirmal Bang 28x Jun-28E, ICICI Securities ~27.6x FY28E implied. We use the same method on the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}). Because Pfizer's history carries large one-offs, the multiple is derived on EPS before exceptional items (our forecasts carry none); the reported-EPS median is a sensitivity row.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ourThesis: 'Launches carry growth of ~9% a year outside Minipress; margins hold ~36.5%; cash-rich; the parent\'s portfolio moves are the risk',
      streetSource: 'ICICI Direct Q1FY27 note (29-Jul-2026, PDF); Nirmal Bang 1QFY27 update (28-Jul-2026, PDF); ICICI Securities (28-Jul-2026: Trendlyne listing; 10-Jul-2026 note via DSIJ). Superseded: ICICI Direct ₹5,750 (May-2026), Nirmal Bang ₹5,182 (May-2026). n.d. = not disclosed',
      derivationIntro: `We start from Pfizer's own one-year-forward P/E since Apr-2021 on EPS before exceptional items (house sampling and median), apply the pharma sector factor set in PLAYBOOK §7c for names outside the nine-company set (+${SET_FACTOR}%, the median of all nine) and round to the nearest half-turn. Pfizer's own de-rating, the post-2023 window and the street's 28x are sensitivities, not part of the base (§7c).`,
      derivation: [
        ['1. Its own history', `Every 5th weekly close since Apr-2021 (${HB.n} points), price ÷ next year's EPS before exceptional items: median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). No trough years (forward EPS was never below ${Math.round(minRatio * 100)}% of its prior three-year peak). House forwardMedian on reported EPS: ${n1(FM.median)}x. By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}: the multiple stepped down after FY24 (flagged below)`, `Starting point: ${n1(HB.med)}x`],
        ['2. Sector factor', `Median of the nine pharma-set names' trailing P/E at the ${ASOF_TXT} close vs their five-year medians (table below): **+${SET_FACTOR}%** (PLAYBOOK §7c, A21, for names outside the set; our reproduction ${pc2(sectorCalc)}; all 15 other names ${pc2(sectorAll)}). Pharma trades above its history, so this is a re-rating; the MNC subsidiaries (Abbott India, GSK India, AstraZeneca Pharma) trade ${pc1(sectorMnc)} vs theirs`, `${n1(HB.med)}x × ${k} = ${n1(derived)}x → **${MULT.base}x**`],
        ['3. Growth', `EPS before one-offs grew ${n1(epsCagrHist)}% a year FY21-26 on flat revenue (margins, cost cuts, interest); we forecast ${n1(epsCagrFwd)}% a year FY26-29E, net of the Minipress XL exit`, 'Slower than the window; no adjustment in the base (§7c), sensitivity below'],
        ['4. Peers', `Trailing P/E on ${ASOF_TXT}: Abbott India ${n1(P.ABBOTINDIA.pe)}x, GSK India ${n1(P.GLAXO.pe)}x, Sun ${n1(P.SUNPHARMA.pe)}x, Cipla ${n1(P.CIPLA.pe)}x, Alkem ${n1(P.ALKEM.pe)}x; Pfizer ${n1(P.PFIZER.pe)}x (${pc1(ownDr)} vs its own five-year median of ${n1(MED5.PFIZER)}x)`, `${MULT.base}x Sep-28E = ${n1(V.tp / F.eps[1])}x our FY28E: below Abbott India and GSK India today`],
        ['5. Returns', `ROE ~${Math.round(F.roe[1])}% (FY28E; diluted by cash that is ~${Math.round(cashShare)}% of market value); cost of equity ${n1(keV)}%. A Gordon-growth P/E at ${n1(roeSus)}% ROE and ${gSus}% growth is ~${n1(justPe)}x`, 'Below history and the street: sensitivity only'],
        ['6. Street', `28x FY28E (ICICI Direct) and 28x Jun-28E (Nirmal Bang). Our target is ${n1(V.tp / F.eps[1])}x our FY28E EPS (₹${n1(F.eps[1])}) and ${n1(V.tp / idir.eps.FY28E)}x ICICI Direct's (₹${n1(idir.eps.FY28E)})`, `Same method; higher multiple; FY28E EPS below ICICI, close to Nirmal Bang`],
      ],
      derivationSource: 'Screener.in prices; annual reports (EPS before exceptional items); peersAsOf at the NSE close; broker notes; GAM Research (computed in PFIZER.ctx.js)',
      history: { field: 'eps', from: '2021-04-01', median: FM.median, label: `House median (reported EPS): ${n1(FM.median)}x`, title: 'Forward P/E on reported EPS since Apr-2021 (house series)', yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA: Pfizer's own trailing EV/EBITDA since Apr-2021 (market value less net cash after each dividend, over operating EBITDA) has a median of ${n1(HEV.med)}x (Screener's series ${n1(HEVS.med)}x, which appears to include other income in EBITDA); times the EV/EBITDA factor (+${SET_FACTOR_EV}%) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} (${pc(mv('ev').vsTarget)} vs the target). Pfizer trades at ${n1(evTtmNow)}x trailing EBITDA today. The DCF (₹${n0(mv('dcf').value)}, ${vsCmp(mv('dcf').value)} vs the price) at an ${n1(keV)}% cost of equity and 6% terminal growth says the stock is cheap on cash flows but far less so than the history implies. The gap between the history (34x) and the street (28x) and the price (20x Sep-28E) is the market pricing the parent's ability to take products away.`,
    }),
    { callout: `**Flag: the multiple stepped down after 2023.** Forward P/E ran at 36-39x while forward EPS was FY23-24 and at 28-29x since (forward FY25 onward), after the Upjohn brands left. The house rule takes the whole window (${n1(HB.med)}x); the post-Apr-2023 window gives ${n1(post23.med)}x, × ${k} = **${SENS.post23}x and ₹${n0(post23Val)}** (${vsCmp(post23Val)}). We publish on the rule (${MULT.base}x, {{dcf.tp|inr}}) but **the value we would underwrite is the post-2023 ₹${n0(post23Val)}**, close to the street's top target (₹${n0(maxTp)}); both are a BUY under the rule. Our target is above every broker target.` },
    { exhibit: { type: 'table', title: `The sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...SET].sort((a, c) => derate[c] - derate[a]).map(drRow), drRow('GLAXO'), drRow('ASTRAZEN'), drRow('PFIZER'), ...EXCL.map(drRow),
      { hl: true, cells: ['**Median of the nine set names**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `Set factors +${SET_FACTOR}% (P/E) and +${SET_FACTOR_EV}% (EV/EBITDA)${FACTOR_DIFF || FACTOR_DIFF_EV ? '; reproduction differs' : '; reproduction matches'}`] },
    ], source: `Screener.in P/E and EV/EBITDA charts scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); five-year window Sep-2021 to Sep-2026; PLAYBOOK §7c pharma set` } },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
      [`Post-Apr-2023 window (after the Upjohn exit) × factor (flagged)`, `${SENS.post23}x (${n1(post23.med)}x)`, n0(post23Val), vsCmp(post23Val), 'House rule uses the full window since Apr-2021; the value we would underwrite'],
      ['House forwardMedian on reported EPS × factor', `${SENS.house}x (${n1(FM.median)}x)`, n0(val(SENS.house)), vsCmp(val(SENS.house)), 'Reported EPS mixes in one-offs (A18 practice)'],
      ['All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HBW.med)}x)`, n0(val(SENS.allWeeks)), vsCmp(val(SENS.allWeeks)), 'House function samples every 5th week'],
      ['No sector factor (own median only)', `${SENS.noFactor}x`, n0(val(SENS.noFactor)), vsCmp(val(SENS.noFactor)), 'House rule applies the sector factor'],
      [`MNC sub-set factor (Abbott India, GSK India, AstraZeneca: ${pc1(sectorMnc)})`, `${SENS.mnc}x`, n0(val(SENS.mnc)), vsCmp(val(SENS.mnc)), 'Hand-picked sub-set (§7c); Sanofi India not on file'],
      [`Pfizer's own de-rating (${pc1(ownDr)}) instead of the sector's`, `${SENS.own}x`, n0(val(SENS.own)), vsCmp(val(SENS.own)), 'House rule: sector factor only (§7c)'],
      [`Midpoint of sector and own`, `${SENS.mid}x`, n0(val(SENS.mid)), vsCmp(val(SENS.mid)), 'No blending (§7c)'],
      [`Returns-based (Gordon: ROE ${n1(roeSus)}%, g ${gSus}%, Ke ${n1(keV)}%)`, `${SENS.gordon}x`, n0(val(SENS.gordon)), vsCmp(val(SENS.gordon)), 'No returns adjustment in the base (§7c)'],
      ['Street multiple on our Sep-28E EPS', '28x', n0(r10(streetSep)), vsCmp(streetSep), 'Street multiples are judgement calls, not derived'],
      ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), '0%', 'By construction'],
      { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median (EPS before one-offs) × sector factor'] },
    ], source: 'GAM Research (PFIZER.ctx.js)' } },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HB.med)}x, ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ next full-year EPS before one-offs (x), every weekly close', x: sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }, { v: post23.med, text: `Since Apr-23 ${n1(post23.med)}x`, color: '#7a7a7a' }], source: 'Screener.in prices; EPS before exceptional items (annual reports), GAM estimates FY27-28E' },
      { type: 'line', title: `Own EV/EBITDA: median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Market value less net cash ÷ trailing operating EBITDA (x)', x: evHist.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: evHist.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and quarterly margins; AR cash and bank balances at March less borrowings and each dividend; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +3pp a year, margin +1.5pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3pp a year, margin −2pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor). If the market instead holds today's ${n1(peSep28)}x Sep-28E, the bear value is ~₹${n0(r10(peSep28 * epsSep.bear))}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.8 × 6%)', '{{dcf.ke|pct}}'],
      ['Memo: Minipress lump sum (before tax), not included', `~₹${n0(lumpPs)} a share`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Listed pharma peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median P/E', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'PFIZER' ? '**Pfizer**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), derate[p.symbol] == null ? '–' : pc(derate[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); Mankind has no five-year median (listed May-2023). Sanofi India not on file (see gaps)` } },
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: cheap on every measure except trust in the parent; that discount is why the upside is large',
  blocks: [
    { callout: `**What you are buying:** Pfizer Inc's licensed distributor and brand manager in India: Prevenar (60% value share), Eliquis (#1 NOAC), the leading hospital antibiotics, decades-old brands such as Becosules, a 36-38% EBITDA margin, no royalty, ₹${n0(X.netCashCo)} cr of net cash (~${Math.round(cashShare)}% of market value) and a ~${n1(divYield)}% dividend yield. **What you are not buying:** control of the portfolio. Pfizer Inc moved the Upjohn brands out in FY23 and Minipress XL (~${n1(mpShare)}% of sales) in Sep-2026; revenue has grown 2.4% a year since FY21.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS, ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E: FY28E is ${Math.abs(Math.round(fwdNowVsMed))}% below the ${n1(HB.med)}x forward median since 2021, ${Math.abs(Math.round(fromPeak))}% below the 2025 peak, while pharma peers trade ${SET_FACTOR}% above their medians. The house multiple of ${MULT.base}x gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The value we would underwrite is lower, ₹${n0(post23Val)} on the post-2023 multiple, still a BUY; even the street's 28x on our EPS gives ₹${n0(r10(streetSep))}. Only Pfizer's own de-rating (${SENS.own}x, ₹${n0(val(SENS.own))}) gets near the price: the market is pricing more portfolio exits.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A new Pfizer Inc launch routed into the listed company', 'Medium', 'Stock-exchange filings; AR product list'],
      ['Prevenar 20 and Eliquis keep growing 20%+', 'Medium-high', 'IQVIA monthly data'],
      ['Q2FY27 revenue growth of ~8% excluding Minipress XL', 'Medium', 'Q2FY27 results (due by mid-November 2026)'],
      ['Higher payout or a special from ₹3,000 cr+ of cash', 'Low-medium', 'May-2027 dividend'],
      ['Resumption of earnings calls / disclosure of brand revenue', 'Low', 'Company announcements'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another brand withdrawn or rerouted by the parent', 'Medium', 'Each 5% of sales ≈ ₹8-9 of EPS (~5%) and more on the multiple'],
      ['Legacy brands keep shrinking (Becosules, Gelusil, Prevenar 13)', 'Medium-high', 'Bear case: revenue −3pp a year'],
      ['Gross margin pressure on imports (group transfer prices, rupee)', 'Medium', 'Each 1pp of margin ≈ ₹4.5 of FY28E EPS'],
      ['Price-control list revision adds Pfizer molecules', 'Low-medium', 'Price cuts on legacy brands'],
      ['De-rating persists at ~20x', 'Medium', `~₹${n0(r10(peSep28 * epsSep.base))} (flat)`],
      ['Falling deposit rates', 'Medium', 'Each 1pp on ~₹3,000 cr ≈ ₹4.9 of EPS (~2.6%)'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the multiple.** Each 1x on the P/E is ~₹${n0(epsSep.base)} a share. We would underwrite the post-2023 value (₹${n0(post23Val)}) rather than the full-window ${MULT.base}x.`,
      '**Position size:** the discount is about governance (portfolio moves), not about earnings, so it may persist; build in steps around Q2FY27 results and any filing on the product portfolio.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth, Q1FY27', v: `+${Q1.revenueGrowthPct}%`, d: 'IQVIA +12.9% (MAT Jun-26)' },
      { k: 'EBITDA margin, Q1FY27', v: `${Q1.ebitdaMarginPct}%`, d: '+308bp YoY on lower staff costs' },
      { k: 'Net cash', v: `₹${n0(X.netCashCo)} cr`, d: `~${Math.round(cashShare)}% of market value` },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { street, valuation, risks };
