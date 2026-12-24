// GIC Re report, part B-6: valuation (method, multiple derivation, P/B history, sensitivities, cross-checks, scenarios).
const X = require('./GICRE.ctx');
const { V, SC, AS, F, n0, n1, n2, chg, price, rating, HPB, HPB5, PB, PE, HPE, HEX, HPOST, PBPOST, OWN, mult, MULT, bookT, exT, nowPb, byFy, sens, multPost, tpPost, beMult, beBuyMult,
  PBM, RIM, PEM, ST, streetVal, aoVal, bvMar28, tpOf, up, ratingFor, adjJun, pbJun } = X;
const { NM } = require('./GICRE.part2');
const PEROW = PE.rows.map(r => `${NM[r.s]} ${n1(r.cur)}x vs ${n1(r.med)}x (${chg(r.move)})`).join('; ');
const xv = (v, b = bookT) => tpOf(v, b), cc = v => chg((v / V.tp - 1) * 100);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${mult}x September-2028 book including unrealised gains gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'Method' },
    { p: `HSIE, the one broker with a dated note that values GIC Re on book, uses 0.8x March-2028 adjusted book: net worth plus the fair value change account. Angel One uses 7.8x FY28E EPS. We follow the street\'s book method and its definition of book (with unrealised gains), and derive the multiple by our house rule (PLAYBOOK §4): **GIC Re\'s own one-year-forward P/B median since April 2021, times the insurance set\'s P/B move against its own medians**, applied to book at our 12-month target date (Sep-28E: half FY28E, half FY29E). New India Assurance, valued in the same batch, uses book excluding unrealised gains because it found no dated broker method; we show that basis as a sensitivity (₹${n0(sens.find(s => /excluding unrealised/.test(s.t)).tp)}, same rating). Residual income and P/E are cross-checks.` },
    { h: 'Step 1: the multiple' },
    { exhibit: { type: 'table', title: `Deriving ${mult}x`, head: ['Yardstick', 'Evidence', 'Implies'], wide: [1], rows: [
      ['Own history', `Median of ${HPB.n} house points (Apr-2021 to 30-Sep-2026) ${n2(HPB.med)}x; 25th-75th percentile ${n2(HPB.p25)}-${n2(HPB.p75)}x; range ${n2(HPB.min)}-${n2(HPB.max)}x; now ${n2(nowPb)}x on Sep-28E book. No trough test: book does not collapse`, `${n2(HPB.med)}x`],
      ['Sector move', `${PB.rows.map(r => `${NM[r.s]} ${chg(r.move)}`).join('; ')}; median ${chg(PB.f)}. GIC Re itself (${chg(OWN.move)}) excluded`, `× ${n2(1 + PB.f / 100)}`],
      { hl: true, cells: ['**Base multiple**', `${n2(HPB.med)}x × ${n2(1 + PB.f / 100)} = ${n2(MULT.pb.raw)}x, rounded to the nearest 0.05x`, `**${mult}x**`] },
      ['Returns vs cost of equity', `ROE on book including unrealised gains ~9% (FY27-29E) against a cost of equity of ${n1(V.ke)}% (risk-free 6.5%, beta 0.9, premium 6%): below 1x is right`, 'Supports < 1x'],
      ['Justified P/B', `(ROE − g) ÷ (cost of equity − g) with ROE 9-10% and g 5%: ${n2((9 - 5) / (V.ke - 5))}-${n2((10 - 5) / (V.ke - 5))}x`, 'Consistent'],
    ], source: 'GAM Research (GICRE.mult.js); NSE and Screener.in closes; company book; insurance set per the non-life note and NIACL' } },
    { exhibit: { type: 'table', title: 'GIC Re\'s forward P/B by fiscal year (book incl. unrealised gains)', head: ['Year', 'Median', 'Points', 'Low', 'High'], rows: byFy.map(b => [b[0], `${n2(b[1])}x`, b[2], `${n2(b[3])}x`, `${n2(b[4])}x`]), source: 'GAM Research; FY27 to 30-Sep-2026' } },
    { callout: `**Regime-break flag.** GIC Re\'s P/B tripled between FY23 (median 0.27x) and FY25 (0.81x), as the combined ratio fell, the foreign book was repriced and solvency rose (AM Best\'s upgrade to A- followed in Oct-2025). This is not a turnaround from losses (FY21-22 EPS was about ₹11, not near zero), so the rule\'s window stands. But the stock now trades in a different range: on the window since April 2023 (own ${n2(HPOST.med)}x × the same-window move ${chg(PBPOST.f)}) the multiple is ${multPost}x and the value ₹${n0(tpPost)}, a HOLD. **We publish the rule\'s ${rating} and would underwrite ₹${n0(tpPost)}.**` },
    { h: 'Step 2: the target' },
    { exhibit: { type: 'table', title: 'From book to target (base case)', head: ['Step', 'Value', 'Note'], wide: [2], rows: [
      ['Book incl. unrealised gains, Jun-2026 (₹ a share)', n1(adjJun), `Price ÷ book ${n2(pbJun)}x`], ['FY28E and FY29E book (₹ a share)', `${n0(F.bvps[1])} / ${n0(F.bvps[2])}`, 'Retained profit; unrealised gains held at June-2026'],
      ['Sep-28E book (₹ a share)', n1(bookT), 'Half FY28E, half FY29E'], ['× multiple', `${mult}x`, 'Step 1'],
      { hl: true, cells: ['**Target (rounded to ₹5)**', '**{{dcf.tp|inr}}**', 'Price ₹{{P.last|num}}: {{dcf.upside|chg}}'] },
    ], source: 'GAM Research' } },
    { h: 'Step 3: what changes the rating' },
    { exhibit: { type: 'table', title: `Sensitivity: HOLD needs ${n2(beMult)}x or more on Sep-28E book; BUY ${n2(beBuyMult)}x`, head: ['If instead…', 'Own median', 'Move', 'Multiple', 'Value (₹)', 'vs price', 'Rating'], wide: [0], rows: sens.map((s, i) => (i === 0 || i === sens.length - 1 ? r => ({ hl: true, cells: r }) : r => r)([s.t, `${n2(s.med)}x`, chg(s.f), `${s.m}x`, n0(s.tp), chg(s.up), s.rating === rating ? s.rating : `**${s.rating}**`])), source: 'GAM Research (GICRE.mult.js). One input changed at a time' } },
    { callout: `**How firm is the SELL? Not very.** HOLD needs ${n2(beMult)}x against our ${mult}x. Three choices each turn it into a HOLD: non-life peers only (no widening to life insurers), the post-2023 window, or no sector move. The five-year window, the STARHEALTH and LICI variants, GIC Re\'s own move and book without unrealised gains all keep it a SELL.` },
    { h: 'Step 4: cross-checks' },
    { exhibit: { type: 'table', title: 'Cross-checks (₹ per share)', head: ['Method', 'Basis', 'Value (₹)', 'vs target'], wide: [1], rows: [
      ['**P/B, house rule (target)**', `${mult}x Sep-28E book incl. unrealised gains`, '**{{dcf.tp|num}}**', '—'],
      ['Residual income', `Cost of equity ${n1(V.ke)}%, sustainable ROE ${V.sustainableRoe}%, growth ${V.terminalGrowth}%`, n0(RIM.value), cc(RIM.value)],
      ['P/E', `Own forward P/E median ${n2(HPE.med)}x (no trough years) × P/E move ${chg(PE.f)} (${PEROW}) = ${MULT.pe.base}x Sep-28E EPS ₹${n2(PEM.metric)}`, n0(PEM.value), cc(PEM.value)],
      ['Book excluding unrealised gains', `Own median ${n2(HEX.med)}x × ${chg(PB.f)} = 0.8x on ₹${n1(exT)}`, n0(xv(0.8, exT)), cc(xv(0.8, exT))],
      ['Street method (HSIE) on our book', `0.8x Mar-28E book ₹${n0(bvMar28)}`, n0(streetVal), cc(streetVal)], ['Angel One\'s method on our EPS', `7.8x FY28E EPS ₹${n2(F.eps[1])}`, n0(aoVal), cc(aoVal)],
      ['Street median target', `${ST.brokers.length} brokers standing on 30-Sep-2026`, n1(ST.median), cc(ST.median)],
    ], source: 'GAM Research; broker notes as dated' } },
    { p: `Residual income and P/E give ₹${n0(Math.min(RIM.value, PEM.value))}-${n0(Math.max(RIM.value, PEM.value))}, above our target and a little below the price. Residual income values the book on its own returns (about 9%, below the cost of equity) and so gives ${n2(RIM.value / bookT)}x Sep-28E book, close to the post-2023 multiple. Only the brokers\' own methods give a BUY, and they need both a higher multiple and higher profit than ours.` },
    { h: 'Scenarios' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['Case', 'Target', 'vs price', 'What has to be true'], wide: [3], rows: [['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', AS.scenarios.bull.narrative], { hl: true, cells: ['**Base**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Combined ratio 106% → 104%, investment yield 7.4-7.6%, ${mult}x Sep-28E book (own median × the set\'s move).`] }, ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', AS.scenarios.bear.narrative]], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Value by P/B and Sep-28E book (₹ a share)', head: ['Book (₹)', '0.35x', '0.45x (base)', '0.55x', '0.65x', '0.80x'], rows: [-60, -30, 0, 30].map(d => [`${n0(bookT + d)}${d ? '' : ' (base)'}`, ...[0.35, 0.45, 0.55, 0.65, 0.8].map(m => n0(xv(m, bookT + d)))]), source: 'GAM Research. Each 10% fall in equity prices takes about ₹34 off book' } },
  ],
};
module.exports = { valuation };
if (require.main === module) sens.forEach(s => console.log(s.m, s.tp, chg(s.up), s.rating));
