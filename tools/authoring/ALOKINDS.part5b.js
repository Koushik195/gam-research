// Alok Industries report, part 5b (inside the valuation chapter): history charts, sensitivity rows (the house rule's
// EV/Sales BUY ₹30 first, flagged) and the scenarios table. Called from ALOKINDS.part5.js.
const { ratingFor } = require('../../src/ratings');
module.exports = ({ X, atS, atE, fl, exW, med5All, hiP, B, BR }) => {
  const { n0, n1, n2, pc, pc1, rs, r1, price, mcap, OWN, OWN_POST, SENSMV, MULT, POSTMULT, PEERMULT, salesSep, ebSep, shares, evNow, need, mcapMed, peerEvS, PRE, FLOOR, RULE, perShareAt } = X;
  const half = x => Math.round(x * 2) / 2;
  const tgt = v => { const t = half(fl(v)); return `${rs(t)} (${ratingFor((t / price - 1) * 100)})`; };
  const ruleRow = (label, what, m) => { const v = perShareAt(m), t = half(fl(v)); return [label, what, rs(v), `${rs(t)} (${ratingFor((t / price - 1) * 100)})`]; };
  const evRow = (label, what, v) => [label, what, rs(v), tgt(v)];
  return [
    { pair: [
      { type: 'line', title: `Forward EV/Sales since Apr-2021 (house rule, sensitivity only): median ${n2(OWN.med)}x`, unit: 'EV (incl. all claims at book) ÷ next year\'s revenue (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/Sales', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n2(OWN.med)}x` }, { v: MULT.base, text: `Rule: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; AR FY26; GAM. The step up in 2023 is the job-work change.' },
      { type: 'line', title: `Market value of the shares: median ₹${n0(mcapMed)} cr since Apr-2021; ₹${n0(mcap)} cr now`, unit: 'Market value (₹ crore, weekly)', x: X.evRows.map(r => r.d), series: [{ name: 'Market value', values: X.evRows.map(r => Math.round(r.p * X.SH_OUT)), fmt: 'num', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: mcapMed, text: `Median ₹${n0(mcapMed)} cr` }], source: 'Screener.in; NSE close 30-Sep-2026' },
    ] },
    { exhibit: { type: 'table', title: 'Sensitivity: views we did not put in the base', head: ['View', 'What it changes', 'Value / share', 'Target (rating)'], wide: [0, 1], rows: [
      { hl: true, cells: ['**FLAG: house rule as written (PLAYBOOK §4, §7c)**', `Own one-year-forward EV/Sales median since Apr-2021 ${n2(OWN.med)}x × textile set's EV/Sales move ${pc1(X.sectorMv)} = ${MULT.base}x Sep-28E revenue ₹${n0(salesSep)} cr, less all claims`, `**${rs(RULE.value)}**`, `**${rs(RULE.tp)} (${pc(RULE.upside)}, ${RULE.rating})**`] },
      ['Why the rule is not the target', `${Math.round(evNow.debtShare * 100)}% of the enterprise value is debt and preference shares at book, mostly owed to Reliance and JM Financial ARC with no interest or unpaid dividends. A multiple of that EV mostly records that the shares had a median market value of ₹${n0(mcapMed)} cr since 2021 (₹${n0(mcap)} cr now) while the claims stayed at ₹24,000-27,000 cr. Applying the sector's re-rating to the whole EV adds ~₹${n0((MULT.base - r1(OWN.med)) * salesSep)} cr to equity worth ₹${n0(mcap)} cr today. It is a statement about mean reversion in a speculative share price, not about what the mills are worth.`, '', ''],
      ruleRow('Rule variant: no sector move', `${r1(OWN.med)}x`, r1(OWN.med)),
      ruleRow('Rule variant: new revenue basis only (from 1-Apr-2023) × same-window move', `${n2(OWN_POST.med)}x × ${(1 + SENSMV.post / 100).toFixed(3)} → ${POSTMULT}x`, POSTMULT),
      ruleRow('Rule variant: 25th percentile of own history, moved', `${MULT.bear}x`, MULT.bear),
      ruleRow(`Peers' own EV/Sales (median ${n2(peerEvS)}x)`, 'What profitable textile companies trade on', peerEvS),
      evRow(`Peers' five-year median EV/EBITDA (${n1(med5All)}x) instead of today's`, 'Takes out the peers\' re-rating', atE(med5All)),
      evRow(`Highest peer multiple (${n1(hiP)}x)`, 'The most generous peer multiple', atE(hiP)),
      evRow(`Set without Welspun Living (${n1(exW)}x)`, `Rounds to the same ${PEERMULT}x`, atE(half(exW))),
      evRow('Best margin since the rescue (7.7%) on our base revenue, all claims honoured', `EBITDA ₹${n0(0.077 * salesSep)} cr`, atE(PEERMULT, 0.077 * salesSep)),
      evRow(`All promoter claims waived at our base margin`, `+₹${n0(PRE.waived)} cr (Sep-27E)`, atE(PEERMULT, ebSep, PRE.waived)),
      ['Floor of zero instead of ₹1', 'No option value', rs(PRE.base), `₹0 (SELL)`],
      ['The multiple the stock trades on today', `${n2(need.evSales)}x Sep-28E revenue; ${n0(need.evEbitda)}x Sep-28E EBITDA`, rs(price), '–'],
      ['Assigned debt charged 8% interest from 14-Sep-2028', '+₹1,391 cr a year of finance cost from FY30; not in our forecasts', 'Not valued; ~₹2.80 a share each year', '–'],
    ], source: `GAM Research. Targets are floored at ₹${FLOOR} and rounded to ₹0.5; rule rows below zero are floored the same way. Each 1x on the peers' EV/EBITDA is ₹${n2(ebSep / shares)} a share; each ₹100 cr of claims is ₹${n2(100 / shares)}; each 0.1x of EV/Sales is ₹${n2(0.1 * salesSep / shares)}.` } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Value before the floor', 'Target', 'vs CMP', 'What has to happen'], wide: [4], rows: [
      ['**Bull**', rs(PRE.bull), '{{scen.bull.tp|inr1}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Sep-28E revenue ₹${n0(B.salesSep)} cr, EBITDA ₹${n0(B.ebSep)} cr × ${PEERMULT}x = ₹${n0(B.ebSep * PEERMULT)} cr, against ₹${n0(-B.nd27 + 903.86 - PRE.waived)} cr of claims left after the waiver.`],
      { hl: true, cells: ['**Base (GAM)**', rs(PRE.base), '{{dcf.tp|inr1}}', '{{dcf.upside|chg}}', `Revenue +4-6% a year, margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; Sep-28E EBITDA ₹${n0(ebSep)} cr × ${PEERMULT}x, less all claims; floored at ₹${FLOOR}.`] },
      ['**Bear**', rs(PRE.bear), '{{scen.bear.tp|inr1}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Sep-28E EBITDA ₹${n0(BR.ebSep)} cr.`],
    ], source: `GAM Research. All three cases are below zero before the floor, so all three targets are the ₹${FLOOR} token. The bull case is the most a restructuring by the controlling shareholders could plausibly give minorities on today's business; it still does not reach zero.` } },
  ];
};
