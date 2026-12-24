// HDFC Life report, part B-6: valuation (method, multiple derivation, history, sensitivities, cross-checks, scenarios).
const X = require('./HDFCLIFE.ctx');
const { C, V, SC, AS, n0, n1, n2, price, sh, series, own, lifeSet, sectorMove, multRaw, mult, wTax, wDec24, liciMove, MFSL_MOVE, wideFactor, wideMult,
  tpAt, up, chg, sens, rating, qlab, ASOF_TXT, evJun26, evJun27, evSep27, evMar28, G, ST, streetVal, bull, bear, beMult, beHold, PEERS, LIFE, r05 } = X;
const NM = { HDFCLIFE: 'HDFC Life', SBILIFE: 'SBI Life', ICICIPRULI: 'ICICI Pru Life' };
const peerM = (k, from) => X.stats(k, from).move;
const S = [
  sens('**Base case**', {}, `${n2(own.med)}x × (1 ${chg(sectorMove * 100)}) = ${n2(multRaw)}x → ${n2(mult)}x on Jun-27E EV`),
  sens(`Own window from Jun-2023 (after the tax change): ${n2(wTax.own.med)}x × peers ${chg(wTax.factor * 100)} = ${n2(wTax.mult)}x`, { m: wTax.mult }, '**Regime-break flag.** Leaves out the 2021-22 points at 3.3-5.3x; peers\' move over the same window'),
  sens(`Own window from Dec-2024: ${n2(wDec24.own.med)}x × peers ${chg(wDec24.factor * 100)} = ${n2(wDec24.mult)}x`, { m: wDec24.mult }, 'Last two years only, same-window peer move'),
  sens(`Widened set (SBI Life, ICICI Pru, LIC, MFSL): ${chg(wideFactor * 100)} → ${n2(wideMult)}x`, { m: wideMult }, `Thin-peer widening; LIC ${chg(liciMove * 100)} since listing, MFSL ${chg(MFSL_MOVE * 100)} (holdco)`),
  ...PEERS.map(k => sens(`Only ${NM[k]}'s move (${chg(lifeSet[k].move * 100)}): ${n2(r05(own.med * (1 + lifeSet[k].move)))}x`, { m: r05(own.med * (1 + lifeSet[k].move)) }, 'One peer instead of the median')),
  sens(`Today's P/EV held (${n2(lifeSet.HDFCLIFE.now)}x → ${n2(r05(lifeSet.HDFCLIFE.now))}x)`, { m: r05(lifeSet.HDFCLIFE.now) }, 'No re-rating at all'),
  sens('Street multiple, 1.9x', { m: 1.9 }, 'Median broker multiple, on our Jun-27E EV'),
  sens(`Sep-27E EV (₹${n0(evSep27)} cr)`, { ev: evSep27 }, 'The guide\'s Sep-27E basis, not lagged a quarter'),
  sens(`Mar-28E EV (₹${n0(evMar28)} cr)`, { ev: evMar28 }, 'The year the brokers use'),
  sens('EV growth 11% instead of 14%', { ev: evJun26 * (1 + G - 0.03) }, 'Regulatory hit to VNB'),
  sens('EV growth 17% instead of 14%', { ev: evJun26 * (1 + G + 0.03) }, 'Op RoEV back to FY24 levels'),
  sens('EV −4.7% (tax rate to 25%)', { ev: evJun27 * (1 - 0.047) }, 'Company sensitivity'),
];
const rowH = i => [qlab(series.HDFCLIFE[i].d), n1(series.HDFCLIFE[i].px), ...LIFE.map(k => `${n2(series[k][i].v)}x`)];
const nPts = series.HDFCLIFE.length;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${n2(mult)}x June-2027 EV gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'Method' },
    { p: `Every broker that discloses a method values HDFC Life on embedded value: 1.8-2.0x March-2028 EV, directly or through an appraisal value. We use P/EV too, with our house rule for the multiple (PLAYBOOK §4, as agreed for the life insurers): **the stock\'s own median P/EV since April 2021, times how far the listed peers trade below their own medians today.** P/EV at each quarter-end is the price over the last EV published before that date. Because that EV is a quarter old, we apply the multiple to the EV the market will know at our 12-month target date: June 2027, ₹${n0(evJun27)} cr at ${n0(G * 100)}% growth. We show no P/E or DCF valuation: accounting profit is a poor measure of a life insurer\'s value.` },
    { h: 'Step 1: the multiple' },
    { exhibit: { type: 'table', title: 'Multiple derivation', head: ['Step', 'Value', 'How'], wide: [2], rows: [
      ['HDFC Life\'s median P/EV, 22 quarter-ends Jun-2021 to Sep-2026', `${n2(own.med)}x`, 'Price ÷ latest published EV per share; Exide Life and the June 2026 issue adjusted'],
      ...PEERS.map(k => [`${NM[k]}: now vs own median`, chg(lifeSet[k].move * 100), `${n2(lifeSet[k].now)}x vs ${n2(lifeSet[k].med)}x`]),
      ['Sector factor (median of the two peers)', chg(sectorMove * 100), 'HDFC Life excluded (it is the company valued); LIC and MFSL as sensitivities'],
      ['Multiple', `${n2(multRaw)}x`, `${n2(own.med)}x × (1 ${chg(sectorMove * 100)})`], { hl: true, cells: ['**House multiple (rounded to 0.05x)**', `**${n2(mult)}x**`, `Today HDFC Life trades at ${n2(lifeSet.HDFCLIFE.now)}x`] },
    ], source: 'BSE/NSE closes; company EV disclosures; GAM Research (method shared with our SBI Life and ICICI Pru Life reports)' } },
    { h: 'Step 2: the target' },
    { exhibit: { type: 'table', title: 'From EV to target', head: ['Item', 'Value', 'Note'], wide: [2], rows: [
      ['EV, 30-Jun-2026', `₹${n0(evJun26)} cr`, 'Includes ₹1,000 cr of new capital'], ['Growth to June 2027', `${n0(G * 100)}%`, 'Operating RoEV 14.7% less ~0.7% dividends'], ['EV, Jun-2027E', `₹${n0(evJun27)} cr`, ''],
      ['× house multiple', `${n2(mult)}x`, ''], ['Equity value', '₹{{dcf.equity|num}} cr', ''], ['÷ shares', `${n1(sh)} crore`, 'After the June 2026 issue'],
      { hl: true, cells: ['**Target (rounded to ₹10)**', '**{{dcf.tp|inr}}**', 'Price ₹{{P.last|num}}: {{dcf.upside|chg}}'] },
    ], source: 'GAM Research' } },
    { h: 'Step 3: the history behind the multiple' },
    { exhibit: { type: 'table', title: 'P/EV at each quarter-end (price ÷ last published EV)', head: ['Quarter-end', 'HDFC Life (₹)', ...LIFE.map(k => NM[k])], rows: [...Array.from({ length: nPts }, (_, i) => rowH(i)), { hl: true, cells: ['**Median**', '', ...LIFE.map(k => `**${n2(lifeSet[k].med)}x**`)] }],
      source: 'BSE bhavcopies (quarter-ends), NSE close (30-Sep-2026); EV and shares as in the method note; GAM Research' } },
    { callout: `**Regime-break flag (1-Dec rule).** HDFC Life traded at 4.6-5.3x EV in 2021, 2.5-3.6x from 2022 to 2025 and 1.7-2.1x in 2026. The 2021 points lift the median; the April-2023 tax change is the clearest break in the business. From June 2023 the own median is ${n2(wTax.own.med)}x and the peers fell ${n1(-wTax.factor * 100)}% over the same window: ${n2(wTax.mult)}x, ₹${n0(tpAt({ m: wTax.mult }))}, still a BUY. We publish the rule as written.` },
    { h: 'Step 4: what changes the rating' },
    { exhibit: { type: 'table', title: `Sensitivity: BUY needs a value above ₹${n0(price * 1.15)}; HOLD above ₹${n0(price * 0.95)}`, head: ['If instead…', 'Value (₹)', 'vs price', 'Rating', 'Changes it?', 'Note'], wide: [5], rows: S.map(s => [s.name, n0(s.t), chg(s.up), s.rating, s.rating === rating ? 'No' : '**Yes**', s.why]), source: 'GAM Research. One input changed at a time, the rest at base' } },
    { callout: `**How firm is the BUY? Firm on the multiple, not on the de-rating ending.** The BUY holds down to ${n2(beMult)}x Jun-27E EV; HOLD from ${n2(beHold)}x. Only "today\'s P/EV held" removes it. The risk is that the sector\'s de-rating is a new normal rather than a cycle.` },
    { h: 'Step 5: cross-checks' },
    { exhibit: { type: 'table', title: 'Cross-checks (₹ per share)', head: ['Method', 'Basis', 'Value (₹)', 'vs target'], wide: [1], rows: [
      ['**House P/EV (target)**', `${n2(mult)}x Jun-27E EV`, '**{{dcf.tp|num}}**', '—'],
      ['Street form', `1.9x Mar-28E EV (₹${n0(evMar28)} cr, our growth)`, n0(streetVal), chg((streetVal / V.tp - 1) * 100)],
      ['Post-2023 window', `${n2(wTax.mult)}x Jun-27E EV`, n0(tpAt({ m: wTax.mult })), chg((tpAt({ m: wTax.mult }) / V.tp - 1) * 100)],
      ['Street median target', `${ST.brokers.length} brokers, standing on 30-Sep-2026`, n0(ST.median), chg((ST.median / V.tp - 1) * 100)],
    ], source: 'GAM Research; broker notes as dated' } },
    { h: 'Scenarios' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['Case', 'Target', 'vs price', 'What has to be true'], wide: [3], rows: [['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', AS.scenarios.bull.narrative], { hl: true, cells: ['**Base**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EV +${n0(G * 100)}% to June 2027 at ${n2(mult)}x.`] }, ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', AS.scenarios.bear.narrative]], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Value by P/EV and EV growth (₹ a share, Jun-27E EV)', head: ['EV growth', '1.50x', `${n2(bear.m)}x`, `${n2(mult)}x`, '2.30x', `${n2(bull.m)}x`], rows: [0.11, G, 0.16].map(g => [`${n0(g * 100)}%`, ...[1.5, bear.m, mult, 2.3, bull.m].map(m => n0(tpAt({ m, ev: evJun26 * (1 + g) }))) ]), source: 'GAM Research' } },
  ],
};
module.exports = { valuation, S };
if (require.main === module) S.forEach(s => console.log(s.name, s.t, chg(s.up), s.rating));
