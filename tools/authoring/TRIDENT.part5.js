// Trident report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E; P/E and DCF
// cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × the textile set's move vs five-year
// medians (PLAYBOOK §4, §7c; set fixed in ALOKINDS.ctx.js). The engine rounds DCF values to ₹10, which is too coarse
// for a ₹22 stock, so the DCF figures and grid here are computed unrounded with the same formula (as IDEA does).
const X = require('./TRIDENT.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, shares, mv, OWN, OWN_12M, OWN_30M, evByFy, sectorMv, k, evMove, peMove, PEERS, USED, EXCL, HT, SENSMV, SENS, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, FM, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, nd27, atMult, rawAt, TP, need, RAWMULT, ratingFor, up, SC } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (s === 'TRIDENT' ? '' : EXCL.includes(s) ? ' (excluded: trough earnings)' : USED.includes(s) ? '' : s === 'PAGEIND' ? ' (sensitivity only)' : HT.includes(s) ? ' (home-textile sub-set, sensitivity only)' : ' (outside the set: recent losses)');
const row = (name, what, m) => [name, what, n0(atMult(m)), pc(up(atMult(m))), ratingFor(up(atMult(m)))];
const byFy = Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x`).join(', ');
const R = V.rows, last = R[R.length - 1], roll = Math.pow(1 + V.ke / 100, 0.5);
const dcfAt = (w, g) => { const pv = R.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + g / 100) / ((w - g) / 100) / Math.pow(1 + w / 100, R.length); return (pv + tv + V.netCash) / shares * roll; };
const WS = V.sens.waccs, GS = V.sens.gs, dcfV = mv('dcf').value, scv = (s, key) => SC[s].blend.methods.find(m => m.key === key).value;
const low = [SENS.m30, SENS.m12, SENS.mofsl].map(m => atMult(m));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two brokers, targets of ₹28 and ₹29; our rule-based ₹${n0(V.tp)} is far above both and we explain why that gap should worry a reader`,
  blocks: [
    { p: `Two brokers had dated targets standing on ${ASOF_TXT}: MOFSL (Neutral, ₹28, 21-Jul-2026) and JM Financial (Buy, ₹29, 25-May-2026). Median ₹${n1(medTp)}, ${pc((medTp / price - 1) * 100)} above the close of ₹${n2(price)}. ${D.street._note.split('. ').slice(1).join('. ').replace(/Searches run 17-Dec-2026: .*?July 2026\. /, '')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Broker notes and company filings as cited; GAM Research' } },
    { p: `**Where figures differ between sources.** ${D.conflicts.join(' ')}` },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the house rule gives ${MULT.base}x Sep-28E EBITDA and {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x, and the rule rests on multiples from 2021-2024 that the market has not paid since`,
  blocks: [
    { h: 'How the street values Trident' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt**', `**${MULT.base}x**`, '**Sep-28E**', 'Earnings close to the street\'s; the multiple comes from the stock\'s own history since Apr-2021 and the sector\'s move, as the house rule requires, and is about twice the street\'s'] },
    ], source: 'Broker notes listed in deep.json' } },
    { p: `${D.street.method} We apply it through a sum of parts with one operating line, so that net debt is explicit.` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. We measure EV (market value on ${n1(shares)} cr shares plus net debt including leases from the latest published balance sheet, Screener's basis) ÷ the next full year's operating profit before other income (actuals for past years, our estimates for FY27-28E), on every weekly close. A year is a trough when its EBITDA is below half the best of the prior three years. **No year qualifies:** FY23, FY24 and FY25 EBITDA were 62%, 62% and 59% of the FY22 peak. All years stay in.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n2(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). Median by forward year: ${byFy}`, `Starting point ${n2(OWN.med)}x`],
      ['2. Sector move', `Textile peers' trailing EV/EBITDA on ${ASOF_TXT} vs their five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${pc1(evMove[s])}, on trough earnings, as in the KPR Mill report)`).join(', ')}; Trident itself (${pc1(evMove.TRIDENT)})`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n2(OWN.med)}x × ${k.toFixed(3)} = ${n2(RAWMULT)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the same multiple on higher earnings. Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', 'MOFSL 12x FY28E EV/EBITDA; JM Financial 28x FY28E P/E', 'Ours is about twice MOFSL\'s'],
      ['6. Where it trades', `${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers at ₹${n2(price)}; the price needs ${n1(need.mult)}x Sep-28E EBITDA`, 'Less than half our multiple'],
      ['7. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E against a discount rate of {{dcf.ke|n1}}%`, 'Returns do not support a high multiple: shown, not applied'],
    ], source: 'Screener.in prices and balance sheets (FY20-FY26); GAM estimates of FY27-28E EBITDA; peers from their Screener files at the NSE close' } },
    { callout: `**The break in the stock's own history, stated plainly.** The median by forward year was 16-23x for FY23 to FY26 and is ${n1(evByFy.FY27.med)}x for FY27 and ${n1(evByFy.FY28.med)}x for FY28. Between Mar-2021 and Mar-2024 the shareholder count went from 5.46 lakh to 21.18 lakh and the price reached ₹64.80; EBITDA then stayed near ₹900 cr for four years and the price fell to ₹${n2(price)}. The market paid about 20x forward EBITDA for an expected recovery that did not come, and has paid ${n1(OWN_12M)}x over the last 12 months. The house decision on such breaks is to publish on the rule as written, show the later windows as sensitivity rows and flag it. We do that. **Our own view is that ${MULT.base}x is not a multiple this business has earned,** and that the later-window values of ₹${n0(Math.min(...low))}-${n0(Math.max(...low))} are the better guide to what the stock is worth. They also give BUY.` },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ['EBITDA, textiles and paper', `₹${n0(SP[0].metric)} cr Sep-28E EBITDA (½ FY28E + ½ FY29E)`, `${SP[0].mult}x`, n0(SP[0].value), n2(SP[0].perShare)],
      ['Less: net debt at Sep-27E', `₹${n0(nd27)} cr (½ Mar-27E + ½ Mar-28E)`, '–', n0(SP[1].value), n2(SP[1].perShare)],
      { hl: true, cells: ['**Equity value / target (rounded to ₹1)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net debt on the model's basis: Screener borrowings including leases, less cash and investments at book (the ₹258 cr TGCL stake is inside investments at book). Shares ${shares.toFixed(2)} cr; no option dilution. No minorities.` } },
    { callout: `**Rounding, stated plainly.** Unrounded, ${MULT.base}x gives ₹${n2(TP.unroundedAtRoundedMult)} a share (${pc1(TP.upUnrounded)} vs the price); rounded to the rupee, ₹${n0(TP.rounded)} (${pc1(TP.upRounded)}). The unrounded multiple of ${n2(RAWMULT)}x gives ₹${n2(TP.atRawMult)} (${pc1(TP.upRawMult)}). All are ${TP.ratingRawMult}: **the rating does not turn on rounding.** The multiple would have to fall below ${n1(need.buyMult)}x for HOLD and below ${n1(need.holdMult)}x for SELL; the price needs ${n1(need.mult)}x.` },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, `**${n1(mv('sotp').value)}**`, '–', n1(scv('bull', 'sotp')), n1(scv('bear', 'sotp'))],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, n1(mv('pe').value), pc(mv('pe').vsTarget), n1(scv('bull', 'pe')), n1(scv('bear', 'pe'))],
      ['DCF', 'Cross-check', `FCFF FY28-37E, discount rate {{dcf.ke|n1}}%, g ${X.AS.dcf.terminalGrowth}%`, '–', n1(dcfV), pc(mv('dcf').vsTarget), n1(scv('bull', 'dcf')), n1(scv('bear', 'dcf'))],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research. Cross-check values are shown to one decimal because the stock is priced at ₹22.' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x; ${n1(fwdEvNow)}x now`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple ${MULT.base}x` }], source: 'Screener.in prices and balance sheets; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [mv('sotp').value, mv('pe').value, dcfV, medTp, price].map(v => Math.round(v * 10) / 10), fmt: 'inr1' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: the own forward P/E since Apr-2021 (${peTroughFy.join(' and ')} left out as trough years, because EPS was below half the FY22 peak) has a median of ${n1(PEOWN.med)}x (the house function gives ${n1(FM.median)}x); × the textile P/E move (${pc1(SENSMV.pe)}) = ${PEMULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}: ₹${n1(mv('pe').value)}. It has the same weakness as the primary method. **The DCF gives ₹${n1(dcfV)}, ${n0(-up(dcfV))}% below the price.** A business earning an 11-12% ROE against a {{dcf.ke|n1}}% discount rate does not earn a large premium to book value on cash flows; book is ₹${n1(X.A.netWorth.slice(-1)[0] / shares)} a share including ₹${n1(X.C.fy26.fairValueReserve / shares)} of revaluation reserve. Neither cross-check is weighted. The spread between ₹${n0(dcfV)} and ₹${n0(V.tp)} is the measure of how uncertain this target is.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value (₹)', 'vs CMP', 'Rating it implies'], wide: [0, 1], rows: [
      row('Unrounded multiple', `${n2(RAWMULT)}x`, RAWMULT),
      row('Own window from Apr-2024, with the peers\' move over the same window (after the break; flagged)', `${n2(OWN_30M)}x × ${(1 + SENSMV.m30 / 100).toFixed(3)} → ${SENS.m30}x`, SENS.m30),
      row('Own window, last 12 months, with the peers\' move over the same window (flagged)', `${n2(OWN_12M)}x × ${(1 + SENSMV.m12 / 100).toFixed(3)} → ${SENS.m12}x`, SENS.m12),
      row('Own median only, no sector move', `${n2(OWN.med)}x → ${SENS.ownOnly}x`, SENS.ownOnly),
      row('Set with Welspun Living (trough-distorted)', `${pc1(SENSMV.withWel)} → ${SENS.withWel}x`, SENS.withWel),
      row(`Home-textile sub-set as the sector (${HT.map(shortName).join(', ')}; two of three on trough earnings)`, `${pc1(SENSMV.ht)} → ${SENS.ht}x`, SENS.ht),
      row('Set with Page Industries', `${pc1(SENSMV.withPage)} → ${SENS.withPage}x`, SENS.withPage),
      row('All seven names incl. RSWM and Indo Rama', `${pc1(SENSMV.all7)} → ${SENS.all7}x`, SENS.all7),
      row('MOFSL\'s multiple', '12x', SENS.mofsl),
      ['Margin one point lower in FY28-29E, our multiple', `Sep-28E EBITDA −₹${n0((F.sales[1] + F.sales[2]) / 200)} cr`, n0(atMult(MULT.base, ebSep - (F.sales[1] + F.sales[2]) / 200)), pc(up(atMult(MULT.base, ebSep - (F.sales[1] + F.sales[2]) / 200))), ratingFor(up(atMult(MULT.base, ebSep - (F.sales[1] + F.sales[2]) / 200)))],
      ['FY26 margin (13.0%) held through FY29E, at MOFSL\'s 12x', `Sep-28E EBITDA ₹${n0((F.sales[1] + F.sales[2]) / 2 * 0.13)} cr`, n0(atMult(12, (F.sales[1] + F.sales[2]) / 2 * 0.13)), pc(up(atMult(12, (F.sales[1] + F.sales[2]) / 2 * 0.13))), ratingFor(up(atMult(12, (F.sales[1] + F.sales[2]) / 2 * 0.13)))],
      ['DCF', `Discount rate {{dcf.ke|n1}}%, terminal growth ${X.AS.dcf.terminalGrowth}%`, n0(dcfV), pc(up(dcfV)), ratingFor(up(dcfV))],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { callout: `**Flag for the method review.** The target of ₹${n0(V.tp)} is the rule as written; it is ${n1(V.tp / medTp)} times the street's median and more than three times our DCF. The BUY itself is sturdier than the target: every multiple-based row on our earnings gives BUY, including MOFSL's 12x on our earnings (₹${n0(atMult(12))}, ${pc(up(atMult(12)))}), because the stock at ${n1(need.mult)}x Sep-28E EBITDA is priced below all of them. The rating fails only if earnings do: at the FY26 margin and 12x the value is about the price, and the DCF is below it. A reader who discounts the 2021-2024 history should read this report as BUY with a value of ₹${n0(Math.min(...low))}-${n0(Math.max(...low))}, not ₹${n0(V.tp)}.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; margin ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')}; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x. Even the bear case is above the price, which is a product of the multiple, not of the earnings.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow (FY28-37E)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|n2}}'],
      { hl: true, cells: ['**12-month DCF value**', `**₹${n2(dcfV)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate ${n1(V.ke)}%: the engine uses risk-free 6.5% + beta × 6%; beta is set to 0.97 so that the rate equals our estimate of WACC (cost of equity about 12.8%, a little debt). The engine rounds DCF values to ₹10, too coarse for a ₹22 stock, so the 12-month value and the grid below are computed with the same formula without rounding.` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹ per share): discount rate down the side, terminal growth across', head: ['Rate \\ g', ...GS.map(g => n1(g) + '%')], rows: WS.map(w => [n1(w) + '%', ...GS.map(g => n1(dcfAt(w, g)))]), source: 'GAM Research (unrounded; same cash flows as the DCF above)' } },
    { exhibit: { type: 'table', title: 'Textile peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'TRIDENT' ? '**Trident**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. Trident's trailing P/E (${n1(PEERS[0].pe)}x) and EV/EBITDA (${n1(PEERS[0].evEbitda)}x) are on the 12 months to Jun-2026; on our numbers it is at ${n1(X.fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA. The set is the one fixed in the Alok Industries report.` } },
  ],
};

module.exports = { street, valuation };
