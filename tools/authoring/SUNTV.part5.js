// Sun TV report, part 5: the street and the valuation (sum of the parts: broadcasting + movies on the stock's own forward
// EV/EBITDA x the media peers' move; IPL team at a 2026 transaction value less 20%; UK team at cost; net cash. P/E and DCF cross-checks).
const X = require('./SUNTV.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, half, price, shares, mv, EVS, EVP, EV12, PES, FM, byFY, fwdEv, evNow, peNow, sectorEv, sectorPe, sectorEvPost, altEv, kEv, kPe, ev5, dr5, med5, P,
  MEDIA_SET, EV_SET, TVB, MULT, peMULT, SRH, LEEDS, PARTS, altTp, altMult, sotpAt, srhBreakeven, tpRaw, epsSep, rating, ratingFor, buyBelow, sellAbove, ST, medTp, shortName, ASOF_TXT, DEALS, sep, seg } = X;
const { ruleText } = require('../../src/ratings');
const dt = s => (s ? s.split('-').reverse().join('-') : 'not found');
const rt = t => ratingFor((t / price - 1) * 100), up = t => pc((t / price - 1) * 100);
const r5 = v => Math.round(v / 5) * 5, k3 = f => (1 + f / 100).toFixed(3);
const tvbMult = half(EVS.med * (1 + altEv.tvb / 100)), tvbTp = r5(sotpAt({ m: tvbMult }));
const fy = [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(fwdEv, y).med)}x`).join(', ');
const sens = (label, change, tp) => [label, change, n0(tp), up(tp), rt(tp)];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: seven targets from ₹542 to ₹780, median ₹${n0(medTp)}, all set before the price jumped`,
  blocks: [
    { p: `${D.street.summary.replace(/Rs/g, '₹')} At ₹${n0(price)} the median target of ₹${n0(medTp)} is ${up(medTp)} away; a fortnight earlier, at ₹452, it was 39% above the price. ${D.street.pressSrhValue.replace(/Rs/g, '₹')}` },
    { exhibit: { type: 'table', title: 'Arguments we take seriously', head: ['Argument', 'Who makes it', 'Our response'], wide: [0, 2], rows: [
      ['Advertising must recover before the stock re-rates; core revenue is growing 1%', 'Motilal Oswal (12-Aug-2026)', 'We agree on the business and forecast advertising to keep falling. We differ only on what the IPL team is worth'],
      ['An IPL team should be valued on its own revenue or earnings (7x sales; 28x earnings)', 'Motilal Oswal; Elara (7-Feb-2026)', `Elara's note predates the two 2026 team sales; Motilal Oswal's does not use them. Buyers paid ₹${n0(DEALS.rr.value)}-${n0(DEALS.rcb.value)} cr; we use the lower, less 20%`],
      ['The RCB sale "sets a strong valuation benchmark for IPL franchises"', 'Nuvama (March 2026)', 'We agree, and it is why the sum of the parts is our method'],
      ['Value inside a 75% promoter-held company may never reach minority shareholders', 'Our own concern', 'The 20% discount and the RED governance flag reflect it; the bear case assumes the market never pays for the team'],
    ], source: 'Broker notes and press coverage as cited in the research file; GAM Research' } },
    { callout: `**Where we part company:** on the business, nowhere much: our FY28E EPS is 6% below Motilal Oswal's. On the value of Sunrisers Hyderabad, a great deal: ₹${n0(SRH.base)} cr against Motilal Oswal's ₹${n0(SRH.mofsl)} cr and Elara's ₹${n0(SRH.elara)} cr in February. That one number is worth ₹${n0((SRH.base - SRH.mofsl) / shares)} a share against Motilal Oswal.` },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: television at ${MULT.base}x EBITDA, the IPL team at a 2026 sale price less 20%, plus cash gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'How the street values Sun TV' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'Thesis'], wide: [5, 6], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'not disclosed', s.multiple || '–', s.thesis.replace(/Rs/g, '₹')]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP**', `**TV and movies ${MULT.base}x Sep-28E EV/EBITDA; IPL team at the Rajasthan Royals sale value less 20%; UK team at cost; cash 1x**`, 'The street\'s method, with the team at what buyers paid in 2026 instead of a multiple of its revenue'] },
    ], source: 'Motilal Oswal (12-Aug-2026) and Elara (7-Feb-2026) notes; other targets from public consensus pages as cited in the research file' } },
    { h: `Our method and the ${MULT.base}x multiple` },
    { p: `**Method:** sum of the parts, because both brokers that disclose a method use it. **Parts:** broadcasting and movies on Sep-28E EBITDA; Sunrisers Hyderabad at a transaction value; Sunrisers Leeds at cost; net cash and investments at Sep-27E. **Multiple:** the stock's own one-year-forward EV/EBITDA since 1-Apr-2021 × the move in media peers' EV/EBITDA against their five-year medians, to the nearest half-turn. **Checks:** no forward year is a trough (EBITDA never fell below half its previous three-year high) and there was no turnaround, so the full window is used. **Two caveats.** The history is for the whole company, cricket included, because no split exists before FY25; and EBITDA is before film and programme amortisation, which is why the multiple looks low.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${EVS.n} weekly closes: median ${n1(EVS.med)}x (25th-75th ${n1(EVS.p25)}-${n1(EVS.p75)}x). By year: ${fy}. Now ${n1(evNow)}x`, `${n1(EVS.med)}x`],
      ['2. Media peers\' move (five years)', `Trailing EV/EBITDA at the ${ASOF_TXT} close vs own median since 30-Sep-2021: ${EV_SET.map(s => `${shortName(s)} ${pc1(ev5[s])}`).join(', ')}`, `Median ${pc1(sectorEv)}`],
      ['3. Result (nearest half-turn)', `${n1(EVS.med)}x × ${k3(sectorEv)} = ${n1(EVS.med * kEv)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `75th percentile ${n1(EVS.p75)}x and 25th ${n1(EVS.p25)}x × ${k3(sectorEv)}`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Regime break? (sensitivity)', `The stock traded at 8-10x in FY24-25 and is back near 6x. Since Apr-2024: median ${n1(EVP.med)}x × peers' same-window move ${pc1(sectorEvPost)}`, `${altMult.post24}x → ₹${n0(altTp.post24)} (not used)`],
      ['6. Street', 'Motilal Oswal: about 4x EV/EBITDA for the core TV business', `4x → ₹${n0(altTp.mofslCore)} (shown, not applied)`],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM FY27-28E` } },
    { exhibit: { type: 'table', title: 'The media peer set', head: ['Peer', 'EV/EBITDA now', 'Five-year median', 'Move', 'P/E now', 'Five-year median', 'Move', 'In the set?'], wide: [7], rows: [
      ...[...MEDIA_SET, ...TVB].map(s => [shortName(s), P[s].evEbitda > 0 ? n1(P[s].evEbitda) : 'n.m.', med5[s].ev ? n1(med5[s].ev) : '–', ev5[s] == null || P[s].evEbitda <= 0 ? '–' : pc1(ev5[s]), P[s].pe > 0 ? n1(P[s].pe) : 'n.m.', med5[s].pe ? n1(med5[s].pe) : '–', dr5[s] == null ? '–' : pc1(dr5[s]), TVB.includes(s) ? 'No: a broadcaster, but its trailing profit is under half its recent high' : s === 'DEN' ? 'P/E only: cash exceeds market value' : 'Yes']),
      { hl: true, cells: ['**Median of the set**', '', '', `**${pc1(sectorEv)}**`, '', '', `**${pc1(sectorPe)}**`, 'Five names on EV/EBITDA, six on P/E'] },
    ], source: `Screener.in EV/EBITDA and P/E charts (positive values), NSE close ${ASOF_TXT}. ${D.peers.why} Also excluded: Network18 and PVR INOX (losses), Nazara (listed 2021).` } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ['Broadcasting', `EBITDA ₹${n0(sep(seg('tv').adjEbitda))} cr, Sep-28E`, `${MULT.base}x`, n0(sep(seg('tv').adjEbitda) * MULT.base), n0(sep(seg('tv').adjEbitda) * MULT.base / shares)],
      ['Movies (Sun Pictures)', `EBITDA ₹${n0(sep(seg('movies').adjEbitda))} cr, Sep-28E (before film amortisation)`, `${MULT.base}x`, n0(sep(seg('movies').adjEbitda) * MULT.base), n0(sep(seg('movies').adjEbitda) * MULT.base / shares)],
      ['Sunrisers Hyderabad (IPL)', `Rajasthan Royals sale value ₹${n0(SRH.rr)} cr (3-May-2026), less 20%`, '–', n0(SRH.base), n0(PARTS.perShare.srh)],
      ['Sunrisers Leeds (The Hundred)', 'Cost, July 2025 (GBP 100.5 million)', '–', n0(LEEDS.base), n0(PARTS.perShare.leeds)],
      ['Net cash and investments', 'Model forecast at Sep-27E, at face value', '1x', n0(PARTS.cash), n0(PARTS.perShare.cash)],
      { hl: true, cells: ['**Equity value / target**', `Unrounded ₹${n1(tpRaw)} a share (${pc1((tpRaw / price - 1) * 100)})`, '', `**${n0(tpRaw * shares)}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. ${n2(shares)} cr shares. Cricket earnings (₹${n0(PARTS.cricketEb)} cr EBITDA, Sep-28E) are not capitalised separately: the team values stand in for them. Sunrisers Eastern Cape is not valued.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**Sum of the parts**', '**Target**', 'As above', `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E, whole company', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${peMULT.base}x (bull ${peMULT.bull}x, bear ${peMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', `Free cash flow FY28-37E, cost of equity ${n1(V.ke)}%, g ${n1(V.terminalGrowth)}%`, '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** Both sit far below the target, and that is the point of the report. P/E: the stock's own forward P/E median since Apr-2021 is ${n1(FM.median)}x; × the peers' P/E move (${pc1(sectorPe)}) gives ${peMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}. The DCF gives ₹${n0(mv('dcf').value)}. Both value the cricket teams on what they earn (about ₹${n0(PARTS.cricketEb)} cr of EBITDA). The target values the IPL team on what two buyers paid for similar teams in 2026. The gap, about ₹${n0(V.tp - mv('dcf').value)} a share, is the price of that one judgement. ${ruleText} The target gives {{dcf.upside|chg}}: **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). The rating does not depend on rounding: unrounded, the target is ₹${n1(tpRaw)}.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'Change', 'Value / share (₹)', 'vs price', 'Rating it would give'], wide: [0, 1], rows: [
      sens('IPL team at the full Rajasthan Royals value (no discount)', `₹${n0(SRH.rr)} cr`, altTp.srhFull),
      sens('IPL team at the RCB value less 20%', `₹${n0(SRH.rcbLess20)} cr`, altTp.srhRcb),
      sens('IPL team at Elara\'s February value (28x earnings)', `₹${n0(SRH.elara)} cr`, altTp.srhElara),
      sens('IPL team and UK team as Motilal Oswal values them', `₹${n0(SRH.mofsl)} cr and ₹${n0(LEEDS.bear)} cr`, altTp.srhMofsl),
      sens('Cricket on its earnings at the core multiple; no team values', `₹${n0(PARTS.cricketEb)} cr × ${MULT.base}x`, altTp.srhEarnings),
      sens('No peer adjustment to the core multiple', `${altMult.noMove}x`, altTp.noMove),
      sens('Peers\' P/E move instead of their EV/EBITDA move', `${pc1(sectorPe)} → ${altMult.peFactor}x`, altTp.peFactor),
      sens('Old-media peers only (DB Corp, Jagran, Hathway)', `${pc1(altEv.old)} → ${altMult.oldMedia}x`, altTp.oldMedia),
      sens('Music peers only (Saregama, Tips Music)', `${pc1(altEv.music)} → ${altMult.music}x`, altTp.music),
      sens('The two excluded broadcasters (Zee, TV Today)', `${pc1(altEv.tvb)} → ${tvbMult}x`, tvbTp),
      sens('Cash at 80% of face value', '−20% on net cash', altTp.cash80),
    ], source: `GAM Research. Rating rule applied to each row at ₹${n0(price)}. The rating falls to HOLD if the IPL team is worth less than about ₹${n0(Math.round((srhBreakeven.hold) / 100) * 100)} cr and to SELL below about ₹${n0(Math.round((srhBreakeven.sell) / 100) * 100)} cr. No growth uplift is applied.` } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Core at ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; core at ${MULT.base}x; IPL team ₹${n0(SRH.base)} cr.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Core at ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash and investments (Mar-27E)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. No debt, so the discount rate is the cost of equity (${n1(V.ke)}%). Terminal growth ${n1(V.terminalGrowth)}%.` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Listed media companies at the ${ASOF_TXT} close`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: ['SUNTV', ...MEDIA_SET, ...TVB, 'NETWORK18', 'PVRINOX'].filter(s => P[s]).map(s => { const p = P[s], c = [shortName(s), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', p.pe > 0 ? n1(p.pe) : 'n.m.', p.evEbitda > 0 ? n1(p.evEbitda) : 'n.m.', p.roe == null ? '–' : n1(p.roe) + '%']; return s === 'SUNTV' ? { hl: true, cells: c } : c; }), source: 'Screener.in (trailing, as reported), NSE close 30-Sep-2026' } },
  ],
};
module.exports = { street, valuation };
