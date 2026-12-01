// Adani Enterprises report, part 5: our forecasts vs the street, the street view, and the valuation (SOTP, cross-checks,
// scenarios).
const X = require('./ADANIENT.ctx');
const { D, F, A, V, n0, n1, pc, price, shares, SP, E, MULT, ST, medTp, streetMult, rating, shortDate, mv, dcfTp, B, FM, FMex, peM, impliedPe, impliedEv, ASOF_TXT, sep, seg, coEbitda, aptTxnMult, sotpAt, K } = X;
const nb = v => (v < 0 ? `(${n0(-v)})` : n0(v));
const MO = ST.find(s => /Motilal/.test(s.broker)).est;

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Our forecasts', title: `Our EBITDA is close to the street; our EPS is far lower because we assume no gains and more interest`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Company EBITDA (incl. other income)', '16,464', ...coEbitda.map(n0)],
      ['of which airports / ANIL', '5,394 / 4,532', ...[0, 1, 2].map(i => `${n0(seg('apt').adjEbitda[i])} / ${n0(seg('anil').adjEbitda[i])}`)],
      ['of which mining services / IRM', '1,986 / 2,767', ...[0, 1, 2].map(i => `${n0(seg('ms').adjEbitda[i])} / ${n0(seg('irm').adjEbitda[i])}`)],
      ['of which copper / roads', 'n.d.', ...[0, 1, 2].map(i => `${n0(seg('cu').adjEbitda[i])} / ${n0(seg('road').adjEbitda[i])}`)],
      ['EBITDA (Screener basis)', n0(A.ebitda.at(-1)), ...F.ebitda.map(n0)],
      ['Depreciation / finance cost', `${n0(A.dep.at(-1))} / ${n0(A.interest.at(-1))}`, ...[0, 1, 2].map(i => `${n0(F.dep[i])} / ${n0(F.interest[i])}`)],
      ['Net profit to owners', n0(A.pat.at(-1)), ...F.pat.map(n0)],
      { hl: true, cells: ['**EPS (₹, 135.37 cr shares)**', `**${n1(A.eps.at(-1))}**`, ...F.eps.map(e => `**${n1(e)}**`)] },
    ], source: 'GAM estimates; FY26 actual (attributable; includes ₹9,215 cr of exceptional gains; EPS pro forma on post-QIP shares)' } },
    { exhibit: { type: 'table', title: 'GAM vs Motilal Oswal (the only broker whose full forecasts we found)', head: ['', 'MOSL FY27E', 'GAM FY27E', 'MOSL FY28E', 'GAM FY28E', 'MOSL FY29E', 'GAM FY29E'], rows: [
      ['EBITDA, Screener basis (₹ cr)', n0(MO.fy27Ebitda), n0(F.ebitda[0]), n0(MO.fy28Ebitda), n0(F.ebitda[1]), n0(MO.fy29Ebitda), n0(F.ebitda[2])],
      ['EPS (₹)', n1(MO.fy27Eps), n1(F.eps[0]), n1(MO.fy28Eps), n1(F.eps[1]), n1(MO.fy29Eps), n1(F.eps[2])],
    ], source: 'Motilal Oswal initiation (27-Aug-2026); GAM. Morgan Stanley: EBITDA ~₹42,300 cr by FY30E (no EPS found).' } },
    { callout: `**Where we differ:** our FY27E EBITDA is within ~3% of Motilal Oswal's; by FY29E we are ~${Math.abs(Math.round((F.ebitda[2] / MO.fy29Ebitda - 1) * 100))}% lower, mostly on ANIL (we expect module prices to keep falling) and copper (we take management's "just over ₹2,000 cr" peak rather than the Q1FY27 run-rate). The bigger gap is below EBITDA: we model interest at the Q1FY27 run-rate less the QIP saving (₹${n0(F.interest[0])} cr in FY27E vs MOSL's ~₹6,600 cr) and ~${AS0()}% of PBT for tax and minorities, so our EPS is ${Math.abs(Math.round((F.eps[1] / MO.fy28Eps - 1) * 100))}% below MOSL's in FY28E.` },
  ],
};
function AS0() { return X.AS.taxRate[0]; }

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: four BUY/Overweight notes, median target ₹${n0(medTp)}, all on a sum of the parts`,
  blocks: [
    { p: `We could date four notes standing on ${ASOF_TXT}: Motilal Oswal (₹3,880, initiated 27-Aug-2026 and reiterated after the airport round), Jefferies (₹3,830), Cantor Fitzgerald (₹3,744) and Morgan Stanley (₹3,638): median ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} from the ${ASOF_TXT} close of ₹${n0(price)}. All are positive and all use a sum of the parts on EV/EBITDA; only Motilal Oswal publishes its multiples: **airports 35x, ANIL 20x, data centres 30x, IRM and mining 12x, roads 11x, copper 10x, no holding-company discount.** Older notes (Ventura ₹3,433, DR Choksey ₹3,500 with a 15% conglomerate discount) predate the QIP. The stock rose from ₹1,823 (27-Mar-2026) to ₹3,212 (3-Jul-2026) on the airport and copper ramp-up and the QIP, and closed the quarter at ₹${n0(price)}.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [r]), source: 'Broker notes and press to 30-Sep-2026; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: a sum of the parts gives {{dcf.tp|inr}}; the street's ₹${n0(medTp)} needs multiples no listed peer gets`,
  blocks: [
    { h: 'How the street values AEL' },
    { p: 'We use the street\'s method so our target is comparable: each business on EV/EBITDA on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), the businesses that do not earn yet at the capital in them, less net debt at the target date (Sep-27E, from our cash-flow bridge), leases, deferred payments and what outside shareholders own of the airports. "At our numbers" applies a broker\'s multiples to our Sep-28E EBITDA and net debt.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiples', 'On', 'At our numbers (₹)', 'Thesis'], wide: [4, 7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple, s.on, X.streetAt[s.broker] ? n0(X.streetAt[s.broker]) : '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP**', `**Airports and roads ${MULT.apt.base}x, ANIL ${MULT.anil.base}x, copper ${MULT.cu.base}x, mining services and IRM ${MULT.ms.base}x; the rest at book**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Each business priced like its listed peers trade today'] },
    ], source: 'Motilal Oswal initiation PDF (27-Aug-2026); Business Today (27-Aug, 8-Sep, 10-Sep, 22-Sep-2026); Multibagg/investing.com (Morgan Stanley, 23-Jun-2026). "At our numbers" for MOSL: its multiples, its data-centre value (₹79,931 cr) and nothing for the book-value parts.' } },
    { h: `Our sum of the parts: airports ${MULT.apt.base}x, ANIL ${MULT.anil.base}x, copper ${MULT.cu.base}x` },
    { exhibit: { type: 'table', title: 'Sum of the parts (₹ crore unless stated)', head: ['Part', 'Metric', 'Multiple (bull / bear)', 'Value', '₹ / share', 'Basis'], wide: [5], rows: [
      ...SP.map(p => { const a = X.AS.valuation.parts.find(q => q.name === p.name); const m = a.multiple ? `${n1(Math.abs(a.multiple.base))}x (${n1(Math.abs(a.multiple.bull))}x / ${n1(Math.abs(a.multiple.bear))}x)` : (a.adj && a.adj.bull !== a.adj.bear ? `bull ${n0(a.adj.bull)} / bear ${n0(a.adj.bear)}` : '–');
        return [/^Less|^Add/.test(p.name) ? p.name : `**${p.name}**`, p.metric ? `Sep-28E EBITDA ${n0(p.metric)}` : (a.metricLabel || ''), m, nb(p.value), nb(p.value / shares), a.note || '']; }),
      { hl: true, cells: ['**Equity value / target**', '', '', `**${n0(V.sotp.equity)}**`, '**{{dcf.tp|inr}}**', 'vs CMP ₹{{P.last|n0}}: {{dcf.upside|chg}}'] },
      ['Bull / bear', '', '', '', '{{scen.bull.tp|inr}} / {{scen.bear.tp|inr}}', 'Scenario earnings and multiples'],
    ], source: 'GAM Research (assumptions.json valuation.parts; multiples written by ADANIENT.sync.js from ADANIENT.val.js). Shares 135.37 cr.' } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target'], rows: [
      ['**Sum of the parts**', '**Target**', 'Sep-28E EBITDA by business; net debt Sep-27E', `Airports ${MULT.apt.base}x, ANIL ${MULT.anil.base}x, copper ${MULT.cu.base}x`, '**{{dcf.blend.methods.0.value|num}}**', '–'],
      ['P/E (own history)', 'Cross-check', `Sep-28E EPS ₹${n1(sep(F.eps))}`, `${peM.base}x (own forward median since Apr-2021 on reported EPS: ${n1(FM.median)}x; before exceptional items ${n1(FMex.median)}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget)],
      ['EV/EBITDA (own history)', 'Cross-check', `Sep-28E company EBITDA ₹${n0(sep(coEbitda))} cr`, `${n1(X.VAL.own.med)}x (own forward median since Apr-2021)`, n0(Math.round((X.VAL.own.med * sep(coEbitda) - B.sep27 - K.LEASES) / shares)), pc(((X.VAL.own.med * sep(coEbitda) - B.sep27 - K.LEASES) / shares / V.tp - 1) * 100)],
      ['DCF (ours)', 'Cross-check', `FCFF FY28-37E, WACC ${n1(V.wacc)}%, g ${n1(V.terminalGrowth)}%, our claims at Mar-27E`, '–', n0(dcfTp), pc((dcfTp / V.tp - 1) * 100)],
      ['Airports at the Sep-2026 private round', 'Reference', `~US$18 bn pre-money = ~${n1(aptTxnMult)}x Sep-28E EBITDA`, '–', n0(sotpAt({ apt: aptTxnMult })), pc((sotpAt({ apt: aptTxnMult }) / V.tp - 1) * 100)],
      ['Street median target', 'Reference', `${ST.length} notes standing on 30-Sep-2026`, '–', n0(medTp), pc((medTp / V.tp - 1) * 100)],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** The target implies ${n1(impliedPe)}x Sep-28E EPS and ${n1(impliedEv)}x Sep-28E company EBITDA. AEL's own history is the most generous yardstick: ${n1(FM.median)}x forward P/E (₹${n0(mv('pe').value)}) and ${n1(X.VAL.own.med)}x forward EV/EBITDA since 2021, but those multiples were paid for an incubator story and on profits inflated by asset sales, and we do not add the stock's own history to the base (§7c). Even pricing the airports at the private round, AEL is worth ~₹${n0(sotpAt({ apt: aptTxnMult }))}. Our DCF (₹${n0(dcfTp)}) says the capex plan does not yet earn its cost of capital. Every method except the stock's own past says the price is ahead of the businesses.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiples with no sector move: airports and roads ${MULT.apt.bull}x, ANIL ${MULT.anil.bull}x, copper ${MULT.cu.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Airports EBITDA ₹${n0(E.apt)} cr, ANIL ₹${n0(E.anil)} cr, mining services ₹${n0(E.ms)} cr, IRM ₹${n0(E.irm)} cr, copper ₹${n0(E.cu)} cr, roads ₹${n0(E.road)} cr (Sep-28E).`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Peers' 25th-percentile multiples, de-rated (airports and roads ${MULT.apt.bear}x, ANIL ${MULT.anil.bear}x, copper ${MULT.cu.bear}x), IRM at the coal miners' ${MULT.irm.bear}x and the book-value businesses at half.`],
    ], source: 'GAM Research. Net debt, leases and fixed-value parts as in the base except where stated.' } },
  ],
};

module.exports = { forecasts, street, valuation };
