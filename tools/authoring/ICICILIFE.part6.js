// ICICI Prudential Life report, part B-6: valuation (method, parts, multiple derivation, sensitivities, cross-checks, scenarios).
const X = require('./ICICILIFE.ctx');
const { V, AS, n0, n1, n2, price, sh, P, VP, H, PS, ALL, NM, SELF, ownMed, ownNow, peerMed, peerMove, factor, rawMult, mult, POST, ownPost, factorPost, multPost, factorWide, multWide, multNoF, multNow,
  evMar26, evMar27, evJun27, evSep27, evMar28, evAt, tpAt, up, chg, sens, beMult, beBuyMult, rating, qlab, ASOF_TXT, ST, streetVal, impliedVnbX, vnb28, peNow, peSep28, F } = X;
const partRows = P.map((p, i) => [`**${p.name.replace(/Rs(?=[0-9])/g, '₹')}**`, `{{dcf.parts.${i}.value|num}}`, `{{dcf.parts.${i}.perShare|num}}`, VP[i].metricLabel.replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ')]);
const bx = ST.brokers.filter(b => /PDF/.test(b.sourceType) && b.forecasts.VNB_FY28E).map(b => ({ n: b.broker.split(' ')[0], x: (b.target * sh - b.forecasts.EV_FY27E) / b.forecasts.VNB_FY28E }));
const row = r => [qlab(r.date), n1(r[SELF].px), n1(r[SELF].shares), qlab(r[SELF].evDate), n0(r[SELF].ev), `${n2(r[SELF].pev)}x`, ...PS.map(k => `${n2(r[k].pev)}x`)];
const S = [
  sens('**Base case**', {}, `${n2(mult)}x on Mar-27E EV (₹${n0(evMar27)} cr)`),
  sens(`Jun-27E EV (₹${n0(evJun27)} cr), as in our HDFC Life and SBI Life reports`, { ev: evJun27 }, 'Interpolated; ICICI Pru publishes no June EV'),
  sens(`Sep-27E EV (₹${n0(evSep27)} cr)`, { ev: evSep27 }, 'Would be published after the target date'),
  sens(`Mar-28E EV (₹${n0(evMar28)} cr), the street\'s year`, { ev: evMar28 }, '18 months ahead, as brokers do'),
  sens(`Since Dec-2024 (${POST.length} points): own ${n2(ownPost)}x, peers ${chg(factorPost * 100)} → ${n2(multPost)}x`, { m: multPost }, '**Regime-break flag (1-Dec rule):** the peers\' fall is smaller on this window, the own median lower'),
  sens(`Wider set, adding LIC and MFSL: ${chg(factorWide * 100)} → ${n2(multWide)}x`, { m: multWide }, 'Neither is in the life set (LIC state-owned and listed 2022; MFSL a holding company)'),
  sens(`No sector factor: own median ${n2(multNoF)}x`, { m: multNoF }, 'Assumes the 2021-26 history is a fair guide'),
  sens(`Today\'s multiple, ${n2(multNow)}x`, { m: multNow }, 'No re-rating, EV growth only'),
  sens(`Bear multiple ${n2(AS.multBear)}x (HDFC Life\'s ${chg(peerMove.HDFCLIFE * 100)})`, { m: AS.multBear }, 'Multiple only; EV at base'),
  sens(`Bull multiple ${n2(AS.multBull)}x (SBI Life\'s ${chg(peerMove.SBILIFE * 100)})`, { m: AS.multBull }, 'Multiple only; EV at base'),
  sens('EV growth 10% instead of 12.5%', { ev: evAt(1, 0.10) }, 'An FY26-like year'),
  sens('EV not rolled forward (Mar-26 EV)', { ev: evMar26 }, 'Value on today\'s EV'),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${n2(mult)}x March-2027 embedded value gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'Method' },
    { p: `Every broker that discloses a method values ICICI Pru Life on embedded value (P/EV, or an appraisal value that comes to the same). We use P/EV with our house rule for multiples (PLAYBOOK §4, applied to EV as in our HDFC Life, SBI Life and Max Financial reports): **the company\'s own median P/EV since June 2021, adjusted by how far its listed peers have moved against their own medians.** The life set is HDFC Life, SBI Life and ICICI Pru; each report leaves itself out, so the adjustment here is the median move of HDFC Life and SBI Life. We apply the multiple to the EV the market will know at our 12-month target date: **March 2027** (₹${n0(evMar27)} cr at 12.5% growth). Our HDFC Life and SBI Life reports use June-2027 EV because those companies publish EV every quarter; ICICI Pru publishes it only for March and September, and its September-2027 EV will not be out by 30-Sep-2027. We show P/E only as a cross-check: accounting profit is a poor measure of a life insurer.` },
    { h: 'Step 1: the parts' },
    { exhibit: { type: 'table', title: 'Target build (base case)', head: ['Part', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [3], rows: [...partRows, { hl: true, cells: ['**Equity value / target (rounded)**', '**{{dcf.equity|num}}**', '**{{dcf.tp|num}}**', 'Price ₹{{P.last|num}}: {{dcf.upside|chg}}'] }], source: `ICICI Pru Life FY26 deck p. 17 (EV ₹${n0(evMar26)} cr); ${n2(sh)} crore shares; GAM Research` } },
    { h: 'Step 2: the multiple, from the company\'s own history and the peers\' move' },
    { exhibit: { type: 'table', title: 'P/EV at each point: ICICI Pru (with its inputs) and the two peers', head: ['Date', 'ICICI Pru (₹)', 'Shares (cr)', 'EV of', 'EV (₹ cr)', 'ICICI Pru P/EV', ...PS.map(k => `${NM[k]} P/EV`)], rows: [
      ...H.map(row), { hl: true, cells: ['**Median, 22 points**', '', '', '', '', `**${n2(ownMed)}x**`, ...PS.map(k => `**${n2(peerMed[k])}x**`)] },
      { hl: true, cells: ['**Move: 30-Sep-2026 vs median**', '', '', '', '', `**${chg(peerMove[SELF] * 100)}**`, ...PS.map(k => `**${chg(peerMove[k] * 100)}**`)] },
    ], source: 'BSE/NSE closes; EV = latest published for a period ending before each date (no interpolation); shares at each March; history shared with our MFSL, HDFC Life and SBI Life reports, plus ICICI Pru\'s Sep-2021 EV (₹30,203 cr), which changes Dec-21 and Mar-22 but no median; GAM Research' } },
    { p: `ICICI Pru\'s own median is **${n2(ownMed)}x**. The peers have moved ${PS.map(k => `${NM[k]} ${chg(peerMove[k] * 100)}`).join(' and ')}; their median is **${chg(factor * 100)}**. ${n2(ownMed)}x × (1 − ${n1(-factor * 100)}%) = ${rawMult.toFixed(3)}x, rounded to the nearest 0.05x: **${n2(mult)}x**. ICICI Pru\'s own move (${chg(peerMove[SELF] * 100)}) is close to the peers\', so the rule gives a multiple only a little above today\'s ${n2(ownNow)}x.` },
    { callout: `**Regime-break flag (1-Dec rule).** Since December 2024 (${POST.length} points) ICICI Pru\'s median is ${n2(ownPost)}x and the peers\' same-window move ${chg(factorPost * 100)}, giving ${n2(multPost)}x and ₹${n0(tpAt({ m: multPost }))}. That is still a BUY; the break does not change the rating. We publish the rule\'s full-window answer.` },
    { h: 'Step 3: what changes the rating' },
    { exhibit: { type: 'table', title: `Sensitivity: HOLD needs a value above ₹${n0(price * 0.95)}; BUY above ₹${n0(price * 1.15)}`, head: ['If instead…', 'Value (₹)', 'vs price', 'Rating', 'Changes it?', 'Note'], wide: [5], rows: S.map(s => [s.name, n0(s.t), chg(s.up), s.rating, s.rating === rating ? 'No' : '**Yes**', s.why]), source: 'GAM Research. One input changed at a time, the rest at base' } },
    { callout: `**How firm is the BUY? Thin.** On March-2027 EV it needs a multiple of ${n2(beBuyMult)}x or more (base ${n2(mult)}x); below ${n2(beMult)}x it would be SELL, in between HOLD. At today\'s ${n2(multNow)}x it is HOLD. The BUY rests on the stock holding its multiple while EV grows, plus a small re-rating to the rule\'s ${n2(mult)}x.` },
    { h: 'Step 4: cross-checks' },
    { exhibit: { type: 'table', title: 'Cross-checks (₹ per share)', head: ['Method', 'Basis', 'Value (₹)', 'vs target'], wide: [1], rows: [
      ['**P/EV (target)**', `${n2(mult)}x Mar-27E EV`, '**{{dcf.tp|num}}**', '—'],
      ['Street method', `${ST.streetMultiple}x Mar-28E EV (₹${n0(evMar28)} cr)`, n0(streetVal), chg((streetVal / V.tp - 1) * 100)],
      ['Street median target', `${ST.brokers.length} brokers, standing on ${ASOF_TXT}`, n1(ST.median), chg((ST.median / V.tp - 1) * 100)],
      ['Implied VNB multiple', `(Target × shares − Mar-27E EV) ÷ FY28E VNB ₹${n0(vnb28)} cr (APE +10% a year, 26% margin)`, `${n1(impliedVnbX)}x`, 'Appraisal form'],
      ['P/E', `Price ÷ FY27E EPS ₹${n2(F.eps[0])}; ÷ Sep-28E EPS`, `${n1(peNow)}x / ${n1(peSep28)}x`, 'Scale only'],
    ], source: 'GAM Research; broker notes as dated' } },
    { p: `The appraisal form checks the multiple: the target pays ${n1(impliedVnbX)}x one year of new-business value on top of EV, against ${bx.map(b => `${n1(b.x)}x (${b.n})`).join(' and ')} that the targets of the two notes we read imply on the same arithmetic (their own FY27E EV and FY28E VNB). The street\'s method gives more only because it applies a higher multiple to EV 18 months out.` },
    { h: 'Scenarios' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['Case', 'Target', 'vs price', 'What has to be true'], wide: [3], rows: [['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', AS.scenarios.bull.narrative], { hl: true, cells: ['**Base**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EV +12.5% to March 2027 at ${n2(mult)}x, the rule\'s multiple.`] }, ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', AS.scenarios.bear.narrative]], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Value by P/EV and EV growth (₹ a share, Mar-27E EV)', head: ['EV growth', '1.0x', `${n2(multNow)}x (today)`, `${n2(mult)}x (base)`, '1.5x', `${n2(multNoF)}x`], rows: [0.10, 0.125, 0.14].map(g => [`${n1(g * 100)}%`, ...[1.0, multNow, mult, 1.5, multNoF].map(m => n0(tpAt({ m, ev: evAt(1, g) })))]), source: 'GAM Research' } },
  ],
};
module.exports = { valuation, S };
if (require.main === module) S.forEach(s => console.log(s.name, s.t, chg(s.up), s.rating));
