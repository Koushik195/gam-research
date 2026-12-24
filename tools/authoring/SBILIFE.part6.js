// SBI Life report, part B-6: valuation (method, multiple derivation, P/EV history, sensitivities, cross-checks, scenarios).
const X = require('./SBILIFE.ctx');
const { V, SC, AS, n0, n1, n2, price, sh, P, VP, H, ALL, PS, NM, ser, ownMed, ownNow, peerMed, peerMove, factor, rawMult, mult, POST, ownPost, factorPost, multPost, factorWide, multWide, multNoF, WD,
  evJun26, evJun27, evSep27, evMar28, evMar27, tpAt, up, chg, sens, beMult, beBuyMult, rating, qlab, ASOF_TXT, ST, streetVal, impliedVnbX, plVnbX, vnb28, peNow, peSep28 } = X;
const partRows = P.map((p, i) => [`**${p.name}**`, `{{dcf.parts.${i}.value|num}}`, `{{dcf.parts.${i}.perShare|num}}`, VP[i].metricLabel.replace(/Rs(?=[0-9])/g, '₹').replace(/ x /g, ' × ')]);
const S = [
  sens('**Base case**', {}, `Own median ${n2(ownMed)}x × peers\' move ${chg(factor * 100)} = ${n2(rawMult)}x, rounded to ${mult}x; Jun-27E EV`),
  sens(`Since Dec-2024 (${POST.length} points): own ${n2(ownPost)}x × same-window move ${chg(factorPost * 100)} = ${multPost}x`, { m: multPost }, '**Regime-break flag (1-Dec rule):** the post-break window. Does not change the rating'),
  sens(`Set widened to LIC and Max Financial: move ${chg(factorWide * 100)}, ${multWide}x`, { m: multWide }, 'Thin-peer widening (two peers only); the batch guide keeps LIC and MFSL as sensitivity rows. **Changes the rating**'),
  sens(`Only HDFC Life\'s move (${chg(peerMove.HDFCLIFE * 100)})`, { m: X.r05(ownMed * (1 + peerMove.HDFCLIFE)) }, 'One peer'),
  sens(`Only ICICI Pru Life\'s move (${chg(peerMove.ICICIPRULI * 100)})`, { m: X.r05(ownMed * (1 + peerMove.ICICIPRULI)) }, 'One peer'),
  sens(`No sector move: own median ${multNoF}x`, { m: multNoF }, 'Assumes the whole 2025-26 de-rating reverses'),
  sens('Today\'s own P/EV held (2.0x)', { m: 2.0 }, 'Bull multiple'),
  sens(`On Sep-27E EV (₹${n0(evSep27)} cr)`, { ev: evSep27 }, 'EV at the target date itself'),
  sens(`On Mar-28E EV (₹${n0(evMar28)} cr), the street\'s year`, { ev: evMar28 }, 'Mixes a multiple on published EV with EV 18 months out. **Changes the rating**'),
  sens('EV growth 14% instead of 17%', { ev: evJun26 * 1.14 }, 'An FY26-like year'),
  sens('EV not rolled forward (Jun-26 EV)', { ev: evJun26 }, 'Value today'),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${mult}x June-2027 embedded value gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'Method' },
    { p: `Every broker that discloses a method values SBI Life on embedded value: 2.0x FY28E P/EV (Motilal Oswal), 1.9x (ICICI Direct), or an appraisal value that works out to 2.0x (PL). We use P/EV too, and derive the multiple by our house rule (PLAYBOOK §4, as for the other two listed life insurers, HDFCLIFE.ctx.js): **SBI Life\'s own median P/EV since June 2021, times the move of the other listed private life insurers against their own medians.** P/EV at each of 22 dates is the price over the EV published before that date (the EV the market knew). So the multiple is applied to the EV the market will know at our 12-month target date: June 2027, ₹${n0(evJun27)} cr at 17% growth. We show no DCF (we do not model the insurer\'s cash flows) and P/E only for scale.` },
    { h: 'Step 1: the multiple' },
    { exhibit: { type: 'table', title: `Deriving ${mult}x`, head: ['Yardstick', 'Evidence', 'Implies'], wide: [1], rows: [
      ['Own history', `Median of 22 points (Jun-2021 to 30-Sep-2026) ${n2(ownMed)}x; range ${n2(Math.min(...ser('SBILIFE')))}-${n2(Math.max(...ser('SBILIFE')))}x; now ${n2(ownNow)}x. No trough rule: EV does not collapse like EPS`, `${n2(ownMed)}x`],
      ['Sector move', `${PS.map(k => `${NM[k]} ${n2(H.at(-1)[k].pev)}x vs ${n2(peerMed[k])}x (${chg(peerMove[k] * 100)})`).join('; ')}; median ${chg(factor * 100)}. SBI Life itself (${chg(peerMove.SBILIFE * 100)}) excluded`, `× ${n2(1 + factor)}`],
      { hl: true, cells: ['**Base multiple**', `${n2(ownMed)}x × ${n2(1 + factor)} = ${n2(rawMult)}x, rounded to the nearest 0.05x`, `**${mult}x**`] },
      ['Growth', 'EV +15% a year FY26 and Q1FY27; brokers ~18% operating RoEV for FY27-28E. No growth adjustment to the base (PLAYBOOK §7c)', 'Cross-check'],
      ['Returns vs cost of capital', 'Operating RoEV 19.7% (FY26) against a cost of equity of about 12-13%: value creation, so P/EV above 1x is right', 'Supports > 1x'],
      ['Peers today', `HDFC Life ${n2(H.at(-1).HDFCLIFE.pev)}x, ICICI Pru Life ${n2(H.at(-1).ICICIPRULI.pev)}x; SBI Life ${n2(ownNow)}x, the highest of the three`, `${mult}x is between them`],
    ], source: 'GAM Research; BSE/NSE closes; company EV disclosures; life set per HDFCLIFE.ctx.js' } },
    { exhibit: { type: 'table', title: 'P/EV at each date (price ÷ EV published before the date)', head: ['Date', 'SBI Life', 'EV used', 'HDFC Life', 'ICICI Pru Life'], rows: [...H.map(r => [qlab(r.date), `${n2(r.SBILIFE.pev)}x`, qlab(r.SBILIFE.evDate), `${n2(r.HDFCLIFE.pev)}x`, `${n2(r.ICICIPRULI.pev)}x`]), { hl: true, cells: ['**Median**', `**${n2(ownMed)}x**`, '', `**${n2(peerMed.HDFCLIFE)}x**`, `**${n2(peerMed.ICICIPRULI)}x**`] }], source: 'BSE bhavcopies at quarter-ends, NSE close 30-Sep-2026; SBI Life EV half-yearly to FY24 (no Jun/Dec-23), quarterly from Jun-24; shares from equity capital each March' } },
    { callout: `**Regime-break flag (1-Dec rule).** The whole life set de-rated from late 2024: SBI Life\'s P/EV has not been above 2.7x since September 2024. On the post-break window alone (since Dec-2024: own median ${n2(ownPost)}x, peers\' same-window move ${chg(factorPost * 100)}) the multiple is ${multPost}x and the value ₹${n0(tpAt({ m: multPost }))}: also a SELL. The rule is robust to the window; it is not robust to the peer set (widened to LIC and Max Financial, ${multWide}x gives ₹${n0(tpAt({ m: multWide }))}, a BUY) or to the EV year (Mar-28E EV gives ₹${n0(tpAt({ ev: evMar28 }))}, a HOLD).` },
    { h: 'Step 2: the target' },
    { exhibit: { type: 'table', title: 'From embedded value to target (base case)', head: ['Part', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [3], rows: [...partRows, { hl: true, cells: ['**Equity value / target (rounded)**', '**{{dcf.equity|num}}**', '**{{dcf.tp|num}}**', 'Price ₹{{P.last|num}}: {{dcf.upside|chg}}'] }], source: 'SBI Life Q1FY27 release (EV ₹85,290 cr at 30-Jun-2026); GAM Research' } },
    { h: 'Step 3: what changes the rating' },
    { exhibit: { type: 'table', title: `Sensitivity: HOLD needs ${n2(beMult)}x or more on Jun-27E EV; BUY ${n2(beBuyMult)}x`, head: ['If instead…', 'Value (₹)', 'vs price', 'Rating', 'Changes it?', 'Note'], wide: [5], rows: S.map(s => [s.name, n0(s.t), chg(s.up), s.rating, s.rating === rating ? 'No' : '**Yes**', s.why]), source: 'GAM Research. One input changed at a time, the rest at base' } },
    { callout: `**How firm is the SELL? Not very.** It needs ${n2(beMult)}x for HOLD against our ${mult}x: a sector move of ${chg((beMult / ownMed - 1) * 100)} instead of ${chg(factor * 100)}. SBI Life\'s own move is ${chg(peerMove.SBILIFE * 100)}. The rating rests on the rule applying the peers\' deeper de-rating to the stock that de-rated least.` },
    { h: 'Step 4: cross-checks' },
    { exhibit: { type: 'table', title: 'Cross-checks (₹ per share)', head: ['Method', 'Basis', 'Value (₹)', 'vs target'], wide: [1], rows: [
      ['**P/EV, house rule (target)**', `${mult}x on Jun-27E EV`, '**{{dcf.tp|num}}**', '—'],
      ['Street method', `2.0x Mar-28E EV (₹${n0(evMar28)} cr)`, n0(streetVal), chg((streetVal / V.tp - 1) * 100)],
      ['Street median target', `${ST.brokers.length} brokers standing on 30-Sep-2026`, n0(ST.median), chg((ST.median / V.tp - 1) * 100)],
      ['Appraisal form (what our target implies)', `Target value less Mar-27E EV (₹${n0(evMar27)} cr) = ${n1(impliedVnbX)}x our FY28E VNB (₹${n0(vnb28)} cr); PL uses ${plVnbX}x`, n0(V.tp), '—'],
      ['P/E (for scale only)', `Price ÷ FY27E EPS ${n1(peNow)}x; ÷ Sep-28E EPS ${n1(peSep28)}x. Not a valuation method for a life insurer`, '—', '—'],
    ], source: 'GAM Research; broker notes as dated' } },
    { p: `Our target implies the market pays only ${n1(impliedVnbX)} years of new-business value on top of EV, against ${plVnbX} in PL\'s appraisal. That is the plain-English version of the sector de-rating: the market now doubts how much value future new business will add once commissions, costs and bank selling are re-regulated.` },
    { h: 'Scenarios' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['Case', 'Target', 'vs price', 'What has to be true'], wide: [3], rows: [['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', AS.scenarios.bull.narrative], { hl: true, cells: ['**Base**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EV +17% to June 2027 at ${mult}x (own median × peers\' move).`] }, ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', AS.scenarios.bear.narrative]], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Value by P/EV and EV growth to June 2027 (₹ a share)', head: ['EV growth', '1.25x', '1.50x', `${mult}x (base)`, '1.75x', '2.00x', '2.25x'], rows: [10, 12, 14, 17, 19, 21].map(g => [`${g}%`, ...[1.25, 1.5, mult, 1.75, 2.0, 2.25].map(m => n0(tpAt({ m, ev: evJun26 * (1 + g / 100) })))]), source: 'GAM Research' } },
  ],
};
module.exports = { valuation, S };
if (require.main === module) S.forEach(s => console.log(s.name, s.t, chg(s.up), s.rating));
