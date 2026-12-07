// Bharti Airtel report, part 5: the street and the valuation (SOTP table, target and cross-checks, scenarios).
const X = require('./BHARTIARTL.ctx');
const { CORE, brokerAnchored, D, V, n0, n1, pc, price, shares, SP, EI, MULT, ST, medTp, medNamed, streetAt, streetMult, rating, shortDate, dcfTp, groupEv, GM, OWN, ASOF_TXT, sep, F, AS, VAL, impliedIndia } = X;
const rup = t => String(t).replace(/Rs ?/g, '₹');
const nb = v => (v < 0 ? `(${n0(-v)})` : n0(v));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${ST.filter(s => /buy|overweight/i.test(s.rating)).length} of ${ST.length} post-Q1 notes positive, median target ₹${n0(medTp)}`,
  blocks: [
    { p: `After the Q1FY27 results (4-Aug-2026) the ${ST.length} houses we could trace had targets from ₹2,000 (Emkay, Reduce) to ₹2,530 (Axis): median ₹${n0(medTp)} (₹${n0(medNamed)} without the Morgan Stanley figure we could only see in a search summary), ${pc((medTp / price - 1) * 100)} from the ${ASOF_TXT} close of ₹${n0(price)}. Every house that discloses its method uses a **sum of the parts: the India business at ~10-12x EV/EBITDA on FY28E or Sep-28E, the listed subsidiaries at market value less a 10-25% holding discount (Axis on EV/EBITDA instead), less net debt including leases**. Most assume a 10-15% tariff increase between H2FY27 and early CY27. The stock fell from ~₹1,978 in the week of the results to ₹${n0(price)} at the end of September (−11%) without any target cuts.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and press to 30-Sep-2026; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: on Bharti's own history the parts are worth {{dcf.tp|inr}}; the brokers' 12x for India would give ₹${n0(brokerAnchored)}`,
  blocks: [
    { h: 'How the street values Bharti' },
    { p: 'We use the street\'s method so our target is comparable: the India business (mobile, homes, DTV, Airtel Business) on EV/EBITDA on Sep-28E (half FY28E, half FY29E), Airtel Africa, Indus Towers and Bharti Hexacom at the market value of Airtel\'s stakes less a holding discount, less India net debt (including leases and spectrum/AGR dues) at the target date. "At our numbers" applies each broker\'s India multiple and holding discount to our Sep-28E EBITDA, stakes and net debt.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiples', 'On', 'At our numbers (₹)', 'Thesis'], wide: [4, 7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method, rup(s.multiple), s.on, streetAt[s.broker] ? n0(streetAt[s.broker]) : '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP**', `**India ${MULT.base}x; stakes at market less 20%**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Own forward EV/EBITDA median (Indus stripped) less the sector de-rating; tariff rise in FY28'] },
    ], source: 'Axis, PL Capital, ICICI Securities and Emkay result notes (PDFs); MOSL summary (investmentguruindia.com); HSBC and JM via Communications Today (7-Aug-2026); Morgan Stanley via a Business Standard search summary.' } },
    { h: `Our sum of the parts: India at ${MULT.base}x (own history, house rule)` },
    { exhibit: { type: 'table', title: 'Sum of the parts (₹ crore unless stated)', head: ['Part', 'Metric', 'Multiple (bull / bear)', 'Value', '₹ / share', 'Basis'], wide: [5], rows: [
      ...SP.map(p => { const a = AS.valuation.parts.find(q => q.name === p.name); const m = a.multiple ? `${n1(Math.abs(a.multiple.base))}x (${n1(Math.abs(a.multiple.bull))}x / ${n1(Math.abs(a.multiple.bear))}x)` : '–';
        return [/^Less/.test(p.name) ? p.name : `**${p.name}**`, p.metric ? `Sep-28E EBITDA ${n0(p.metric)}` : rup(a.metricLabel || ''), m, nb(p.value), nb(p.value / shares), rup(a.note || '')]; }),
      { hl: true, cells: ['**Equity value / target**', '', '', `**${n0(V.sotp.equity)}**`, '**{{dcf.tp|inr}}**', 'vs CMP ₹{{P.last|n0}}: {{dcf.upside|chg}}'] },
      ['Bull / bear', '', '', '', '{{scen.bull.tp|inr}} / {{scen.bear.tp|inr}}', 'Scenario earnings and multiples; stakes and net debt as base'],
    ], source: 'GAM Research (assumptions.json valuation.parts; written by BHARTIARTL.sync.js from BHARTIARTL.val.js)' } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target'], rows: [
      ['**Sum of the parts**', '**Target**', 'Sep-28E India EBITDA; stakes at 30-Sep prices; net debt Sep-27E', `India ${MULT.base}x`, '**{{dcf.blend.methods.0.value|num}}**', '–'],
      ['SOTP with the brokers’ India multiple', 'Sensitivity', 'Street median 12x x (1 − 7.8%); everything else as base', `India ${X.VAL.STREET_MULT.base}x`, n0(brokerAnchored), pc((brokerAnchored / V.tp - 1) * 100)],
      ['SOTP at the street’s multiples', 'Sensitivity', 'India 12x; stakes less 25%', '12x', n0(streetMult), pc((streetMult / V.tp - 1) * 100)],
      ['EV/EBITDA, group (own history)', 'Cross-check', `Sep-28E group EBITDA ₹${n0(sep(F.ebitda))} cr; consolidated net debt and minorities at book`, `${GM}x (own forward median ${n1(OWN.med)}x x (1 ${n1(X.MOVE)}%))`, n0(groupEv), pc((groupEv / V.tp - 1) * 100)],
      ['DCF (ours, no working-capital release)', 'Cross-check', 'FCFF FY28-37E, WACC 11.3%, g 5.5%, consolidated net debt Sep-27E', '–', n0(dcfTp), pc((dcfTp / V.tp - 1) * 100)],
      ['Street median target', 'Reference', `${ST.length} post-Q1 notes`, '–', n0(medTp), pc((medTp / V.tp - 1) * 100)],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP'] },
    ], source: 'GAM Research' } },
    { callout: `**Flag: the rule-based multiple sits well below the street's.** Our ${MULT.base}x is Bharti's own one-year-forward EV/EBITDA median since Apr-2021 (${n1(CORE.med)}x with Indus Towers stripped out of EV and EBITDA) less the ${Math.abs(n1(X.MOVE))}% de-rating of listed telecom peers, the same rule that gave Jio 7x in our Reliance report. That history blends India with Airtel Africa, which the market prices at roughly half India's multiple and whose price history we cannot strip out, so it biases the multiple **down**. Brokers value India alone at ~12x (Emkay, MOSL, PL); at 12x less the same de-rating (${X.VAL.STREET_MULT.base}x) the parts are worth ₹${n0(brokerAnchored)} (HOLD), at the street's multiples ₹${n0(streetMult)}. Our DCF gives ₹${n0(dcfTp)} and the group's own EV/EBITDA ₹${n0(groupEv)}. The share price already pays ~${n1(impliedIndia)}x for India. We publish on the rule, as our 1-Dec practice requires, and show the alternatives.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} India at ${MULT.bull}x: the own median with no sector move.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `India EBITDA (ex Indus, ex Hexacom) ₹${n0(EI)} cr Sep-28E at ${MULT.base}x; ~10% tariff rise early in FY28.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} India at ${MULT.bear}x: the own 25th percentile (${n1(CORE.p25)}x) de-rated.`],
    ], source: 'GAM Research. Stakes, Nxtra minority and net debt as in the base.' } },
  ],
};

module.exports = { street, valuation };
