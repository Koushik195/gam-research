// LIC report, part B-6: valuation (method, parts, multiple derivation, sensitivities, cross-checks, scenarios).
const X = require('./LICI.ctx');
const { V, AS, n0, n1, n2, price, sh, P, VP, H, PS, NM, SELF, ownMed, ownNow, peerMed, peerMove, factor, rawMult, mult, POSTW, L12, ownPost, factorPost, multPost, factorWide, multWide, multNoF, multNow,
  evMar26, evMar27, evJun27, evSep27, evMar28, evAt, tpAt, chg, sens, beMult, beBuyMult, rating, qlab, ASOF_TXT, ST, streetVal, impliedVnbX, vnb28, peNow, peSep28, F } = X;
const partRows = P.map((p, i) => [`**${p.name.replace(/Rs(?=[0-9])/g, '₹')}**`, `{{dcf.parts.${i}.value|num}}`, `{{dcf.parts.${i}.perShare|num}}`, VP[i].metricLabel.replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ')]);
const row = r => [qlab(r.date), n1(r[SELF].px), n1(r[SELF].shares), qlab(r[SELF].evDate), n0(r[SELF].ev), `${n2(r[SELF].pev)}x`, ...PS.map(k => `${n2(r[k].pev)}x`)];
const S = [
  sens('**Base case**', {}, `${n2(mult)}x on Mar-27E EV (₹${n0(evMar27)} cr)`),
  sens(`No sector factor: own median ${n2(multNoF)}x`, { m: multNoF }, '**The value we would put next to the rule:** LIC never shared the peers\' 2021-22 premium'),
  sens(`Last 12 months (${L12.n} points): own ${n2(L12.own)}x, peers ${chg(L12.factor * 100)} → ${n2(L12.mult)}x`, { m: L12.mult }, 'The 12-month window the recently-listed rule also allows'),
  sens(`Since Dec-2024 (${POSTW.n} points): own ${n2(ownPost)}x, peers ${chg(factorPost * 100)} → ${n2(multPost)}x`, { m: multPost }, '**Regime-break flag (1-Dec rule)**'),
  sens(`Wider set, adding MFSL: ${chg(factorWide * 100)} → ${n2(multWide)}x`, { m: multWide }, 'MFSL is a holding company (22-point window)'),
  sens(`Today\'s multiple, ${n2(multNow)}x`, { m: multNow }, 'No re-rating, EV growth only'),
  sens(`Jun-27E EV (₹${n0(evJun27)} cr)`, { ev: evJun27 }, 'Interpolated; LIC publishes no June EV'),
  sens(`Mar-28E EV (₹${n0(evMar28)} cr), the street\'s year`, { ev: evMar28 }, '18 months ahead, as brokers do'),
  sens(`Street form: ${ST.streetMultiple}x Mar-28E EV`, { m: ST.streetMultiple, ev: evMar28 }, 'Brokers\' median disclosed multiple and year'),
  sens(`Bear multiple ${n2(AS.multBear)}x (HDFC Life\'s ${chg(peerMove.HDFCLIFE * 100)})`, { m: AS.multBear }, 'Multiple only; EV at base'),
  sens(`SBI Life\'s move instead (${chg(peerMove.SBILIFE * 100)}) → ${n2(X.r05(ownMed * (1 + peerMove.SBILIFE)))}x`, { m: X.r05(ownMed * (1 + peerMove.SBILIFE)) }, 'The mildest peer de-rating'),
  sens('EV growth 8% instead of 10.5%', { ev: evAt(1, 0.08) }, 'Another negative economic variance'),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${n2(mult)}x March-2027 embedded value gives {{dcf.tp|inr}}; without the sector move, ₹${n0(tpAt({ m: multNoF }))}`,
  blocks: [
    { h: 'Method' },
    { p: `Every broker that discloses a method values LIC on embedded value (0.6-0.7x FY28E EV). We use P/EV with our house rule for multiples (PLAYBOOK §4, applied to EV as in our HDFC Life, SBI Life, ICICI Pru Life and Max Financial reports): **the company\'s own median P/EV, adjusted by how far its listed peers have moved against their own medians over the same window.** LIC listed on 17-May-2022, so under the recently-listed rule its window starts at the first quarter-end after listing (June 2022): 18 points to ${ASOF_TXT}. The peers are the three listed private life insurers (HDFC Life, SBI Life, ICICI Pru Life), each measured against its own median over the same 18 points. We apply the multiple to the EV the market will know at our 12-month target date: **March 2027** (₹${n0(evMar27)} cr at 10.5% growth), because LIC, like ICICI Pru, publishes EV only for March and September. P/E is a cross-check only.` },
    { h: 'Step 1: the parts' },
    { exhibit: { type: 'table', title: 'Target build (base case)', head: ['Part', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [3], rows: [...partRows, { hl: true, cells: ['**Equity value / target (rounded)**', '**{{dcf.equity|num}}**', '**{{dcf.tp|num}}**', 'Price ₹{{P.last|num}}: {{dcf.upside|chg}}'] }], source: `LIC FY26 deck p. 17 (EV ₹${n0(evMar26)} cr); ${n1(sh)} crore shares (after the 1:1 bonus); GAM Research` } },
    { h: 'Step 2: the multiple, from LIC\'s own history and the peers\' move' },
    { exhibit: { type: 'table', title: 'P/EV at each point: LIC (with its inputs) and the three peers', head: ['Date', 'LIC (₹)', 'Shares (cr)', 'EV of', 'EV (₹ cr)', 'LIC P/EV', ...PS.map(k => `${NM[k]} P/EV`)], rows: [
      ...H.map(row), { hl: true, cells: ['**Median, 18 points**', '', '', '', '', `**${n2(ownMed)}x**`, ...PS.map(k => `**${n2(peerMed[k])}x**`)] },
      { hl: true, cells: ['**Move: 30-Sep-2026 vs median**', '', '', '', '', `**${chg(peerMove[SELF] * 100)}**`, ...PS.map(k => `**${chg(peerMove[k] * 100)}**`)] },
    ], source: 'BSE/NSE closes as traded (LIC shares 632.5 crore before the 29-May-2026 bonus record date, 1,265 crore after); EV = latest published for a period ending before each date (no interpolation); peers\' series from our life-set history (HDFCLIFE.ctx.js); GAM Research' } },
    { p: `LIC\'s own median is **${n2(ownMed)}x** (${ownMed.toFixed(3)}x). The peers have moved ${PS.map(k => `${NM[k]} ${chg(peerMove[k] * 100)}`).join(', ')}; their median is **${chg(factor * 100)}**. ${ownMed.toFixed(3)}x × (1 − ${n1(-factor * 100)}%) = ${rawMult.toFixed(3)}x, rounded to the nearest 0.05x: **${n2(mult)}x**, against ${n2(ownNow)}x today. LIC\'s own move (${chg(peerMove[SELF] * 100)}) is far smaller than the peers\', so the rule cuts its multiple well below anything it has traded at since listing (low 0.56x, March 2026).` },
    { callout: `**Flag for the reader: the rule against the market.** The sector move assumes LIC should de-rate with the private insurers. Brokers assume the opposite. We publish the rule (${n2(mult)}x, {{dcf.tp|inr}}, ${rating}); the value we would put next to it is LIC\'s own median without the sector move, ${n2(multNoF)}x and ₹${n0(tpAt({ m: multNoF }))} (a BUY). The post-Dec-2024 window gives ${n2(multPost)}x (₹${n0(tpAt({ m: multPost }))}), the last 12 months ${n2(L12.mult)}x (₹${n0(tpAt({ m: L12.mult }))}).` },
    { h: 'Step 3: what changes the rating' },
    { exhibit: { type: 'table', title: `Sensitivity: HOLD needs a value above ₹${n0(price * 0.95)}; BUY above ₹${n0(price * 1.15)}`, head: ['If instead…', 'Value (₹)', 'vs price', 'Rating', 'Changes it?', 'Note'], wide: [5], rows: S.map(s => [s.name, n0(s.t), chg(s.up), s.rating, s.rating === rating ? 'No' : '**Yes**', s.why]), source: 'GAM Research. One input changed at a time, the rest at base' } },
    { callout: `**How firm is the SELL? Not firm.** On March-2027 EV, HOLD needs ${n2(beMult)}x and BUY ${n2(beBuyMult)}x (base ${n2(mult)}x, today ${n2(multNow)}x). Holding today\'s multiple gives a HOLD; LIC\'s own median gives a BUY. The SELL rests entirely on applying the private insurers\' de-rating to LIC.` },
    { h: 'Step 4: cross-checks' },
    { exhibit: { type: 'table', title: 'Cross-checks (₹ per share)', head: ['Method', 'Basis', 'Value (₹)', 'vs target'], wide: [1], rows: [
      ['**P/EV (target)**', `${n2(mult)}x Mar-27E EV`, '**{{dcf.tp|num}}**', '—'],
      ['Street method', `${ST.streetMultiple}x Mar-28E EV (₹${n0(evMar28)} cr)`, n0(streetVal), chg((streetVal / V.tp - 1) * 100)],
      ['Street median target', `${ST.brokers.length} brokers, standing on ${ASOF_TXT}`, n1(ST.median), chg((ST.median / V.tp - 1) * 100)],
      ['Implied VNB multiple', `(Target × shares − Mar-27E EV) ÷ FY28E VNB ₹${n0(vnb28)} cr (APE +10% a year, 23.5% margin)`, `${n1(impliedVnbX)}x`, 'Negative: the target is below EV'],
      ['P/E', `Price ÷ FY27E EPS ₹${n2(F.eps[0])}; ÷ Sep-28E EPS`, `${n1(peNow)}x / ${n1(peSep28)}x`, 'Scale only'],
    ], source: 'GAM Research; broker notes as dated' } },
    { p: `The appraisal form shows how severe the base case is: at {{dcf.tp|inr}} the market would value LIC at less than its embedded value, as if future new business destroyed ${n1(-impliedVnbX)} years of VNB. Every broker, and LIC\'s whole trading history, also prices LIC below EV (the price is ${n2(ownNow)}x), so a discount is normal; the rule\'s ${n2(mult)}x is a deeper one.` },
    { h: 'Scenarios' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['Case', 'Target', 'vs price', 'What has to be true'], wide: [3], rows: [['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', AS.scenarios.bull.narrative], { hl: true, cells: ['**Base**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EV +10.5% to March 2027 at ${n2(mult)}x, the rule\'s multiple.`] }, ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', AS.scenarios.bear.narrative]], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Value by P/EV and EV growth (₹ a share, Mar-27E EV)', head: ['EV growth', `${n2(AS.multBear)}x`, `${n2(mult)}x (base)`, `${n2(multNow)}x (today)`, `${n2(multNoF)}x (own median)`, '0.80x'], rows: [0.08, 0.105, 0.12].map(g => [`${n1(g * 100)}%`, ...[AS.multBear, mult, multNow, multNoF, 0.8].map(m => n0(tpAt({ m, ev: evAt(1, g) })))]), source: 'GAM Research' } },
  ],
};
module.exports = { valuation, S };
if (require.main === module) S.forEach(s => console.log(s.name, s.t, chg(s.up), s.rating));
