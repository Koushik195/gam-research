// EID Parry report, part B-6: valuation (street method, SOTP, holdco discount from EID's own history, sugar multiple from
// the sugar peer set, cross-checks, scenarios, sensitivities, peers).
const X = require('./EIDPARRY.ctx');
const { V, H, DISC, MULT, P, VP, AS, SC, SENS, DCF, n0, n1, pc, price, sh, ps, e28, ltvBase, pStake, pSugar, pDisc, peM, eps28, rating, ruleText, tp } = X;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
const partRows = P.map((p, i) => [`**${p.name}**`, VP[i].seg ? `{{dcf.parts.${i}.metric|num}}` : '–', VP[i].multiple ? `${p.mult}x` : '–', `{{dcf.parts.${i}.value|num}}`, `{{dcf.parts.${i}.perShare|num}}`, VP[i].metricLabel]);
const dRow = r => [qlab(r.d), n0(r.eid), n0(r.mcap), n0(r.cil), n0(r.stake), `${r.fy}: ${n0(r.eb)}`, n0(r.opV), n0(r.inv), n0(r.nd), n0(r.ltv), `${n1(r.disc)}%`, `${n1(r.discStake)}%`];
const hl = (label, v) => ({ hl: true, cells: [`**${label}**`, '', '', '', '', '', '', '', '', '', `**${n1(v)}%**`, ''] });
const evRows = V.EV.map(r => [r.name, `${r.cur}x`, `${r.med}x`, pc(r.move), `${n1(r.p25)}x`, `${n1(r.p75)}x`]);
const peRows = V.PE.map(r => [r.name, `${r.cur}x`, `${r.med}x`, pc(r.move)]);
const DS = AS._derived, sB = AS.scenarios.bull.segments, sR = AS.scenarios.bear.segments;
const PE = AS._peHist;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the Coromandel stake and the sugar business, less a ${DISC.base}% holding-company discount, give {{dcf.tp|inr}}`,
  blocks: [
    { h: 'How the street values EID' },
    { p: `No broker that discloses a valuation method was found in the two years to ${X.ASOF_TXT} (Street view). The last fundamental notes we could read (Axis Direct, 2017) valued EID as a **sum of the parts (SOTP)**: Coromandel at market less a holding-company discount, plus the sugar business on a multiple. Over 90% of EID's look-through value is one listed stake, so we use the same frame, with the discount derived from EID's own history rather than assumed.` },
    { h: 'Our sum of the parts' },
    { p: `Coromandel is at its NSE close on ${X.ASOF_TXT} (₹1,758.20). Sugar, distillery and cogeneration are on Sep-28E EBITDA (half FY28E, half FY29E). Consumer products are at book less the losses still to come, nutraceuticals and investments at book, the refinery at nil. Net debt is outside Coromandel at March 2026. The discount is applied to the whole look-through value, as we measure it in history below.` },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Sep-28E EBITDA (₹ cr)', 'Multiple', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [5], rows: [
      ...partRows, { hl: true, cells: ['**Equity value / target (rounded)**', '', '', '**{{dcf.equity|num}}**', '**{{dcf.tp|num}}**', 'vs price ₹{{P.last|num}}: {{dcf.upside|chg}}'] },
    ], source: 'GAM Research; NSE close 30-Sep-2026; AR FY26; Q1FY27 call' } },
    { h: 'The holding-company discount: derived from EID\'s own history' },
    { p: `At every quarter-end since June 2021 we compare EID's market value with its **look-through value** on one convention: the Coromandel shares EID held at that day's close; the business outside Coromandel at the ${MULT.base}x sugar multiple on its last reported full-year EBITDA (EID consolidated less Coromandel, floor zero); investments outside Coromandel at book; less net debt outside Coromandel (March balance sheets, straight-line in between). On ${X.ASOF_TXT} the same convention gives ₹${n0(H.now.ltv)} cr, within ${n1(Math.abs(H.now.ltv / ltvBase - 1) * 100)}% of the look-through value in our SOTP (₹${n0(ltvBase)} cr), so the history and the target are measured alike.` },
    { exhibit: { type: 'table', title: 'EID\'s discount to look-through value at each quarter-end (₹ crore)', head: ['Quarter-end', 'EID close (₹)', 'EID market value', 'Coromandel close (₹)', 'Coromandel stake', 'EBITDA outside Coromandel (last FY)', `At ${MULT.base}x`, 'Investments', 'Net debt outside Coromandel', 'Look-through value', 'Discount', 'Discount to stake alone'], rows: [
      ...H.rows.map(dRow), { hl: true, cells: dRow(H.now).map(c => `**${c}**`) },
      hl(`Median, Jun-21 to Jun-26 (${H.n} quarter-ends): base`, H.med), hl('25th percentile: bull', H.p25), hl('75th percentile: bear', H.p75), hl(`Median since Mar-2025 (${H.postN}): post-break sensitivity`, H.postMed),
    ], source: 'NSE bhavcopies (closes), AR FY26 (shares held), Screener.in (EID and Coromandel consolidated), GAM Research (tools/authoring/EIDPARRY.hold.js)' } },
    { p: `**Judging the median against today.** On ${X.ASOF_TXT} the discount was ${n1(H.now.disc)}%, wider than at ${H.rank} of the ${H.n} quarter-ends (range ${n1(H.min)}-${n1(H.max)}%). It widened as Coromandel re-rated faster than EID and as the refinery losses and write-downs arrived: the median before March 2025 was ${n1(H.preMed)}%, since then ${n1(H.postMed)}%. Under our rule we publish the five-year median (${DISC.base}%) and show the post-break window as a sensitivity. The base case therefore assumes the discount narrows by ~${Math.round(H.now.disc - DISC.base)} points, which is the main source of upside. What could justify it: the refinery is closed and settled, so the cash drain that widened the discount has stopped; what argues against: no dividend, and the family has no reason to simplify the structure (management said it has no plans to rework the Coromandel holding).` },
    { pair: [
      { type: 'line', title: 'Discount to look-through value since Jun-2021', unit: 'Discount (%)', x: [...H.rows.map(r => qlab(r.d)), 'Sep-26'], series: [{ name: 'Discount', values: [...H.rows.map(r => Math.round(r.disc * 10) / 10), Math.round(H.now.disc * 10) / 10], fmt: 'pct' }], labels: 'last', min: 30, max: 70, lines: [{ v: DISC.bear, text: `Bear ${DISC.bear}%` }, { v: DISC.base, text: `Base ${DISC.base}%` }, { v: DISC.bull, text: `Bull ${DISC.bull}%` }], source: 'GAM Research' },
      { type: 'hbar', title: 'What each discount implies for the target', unit: '₹ per share (base-case parts)', x: [`${DISC.bull}% (25th pct)`, `${DISC.base}% (median, base)`, `${n1(H.postMed)}% (since Mar-25)`, `${DISC.bear}% (75th pct)`, `${n1(H.now.disc)}% (30-Sep-2026)`], series: [{ name: 'Target', values: [DISC.bull, DISC.base, +H.postMed.toFixed(1), DISC.bear, +H.now.disc.toFixed(1)].map(d => X.tpOf(ltvBase, d)), fmt: 'inr' }], labels: 'all', highlight: `${DISC.base}% (median, base)`, source: 'GAM Research' },
    ] },
    { h: 'The sugar multiple: from the sugar peers\' own history' },
    { p: `EID's sugar business has no trading history of its own, so we anchor on the house sugar peer set: the peers' five-year EV/EBITDA medians (30-Sep-2021 to 30-Sep-2026, weekly, Screener) times the set's five-year move. Base = peer-median of the medians (${n1(V.anchor.med)}x) x (1 + ${n1(V.fEv * 100)}%) = ${n1(V.raw.base)}x → **${MULT.base}x**; bull = peer-median 75th percentile (${n1(V.anchor.p75)}x) x factor = ${n1(V.raw.bull)}x → ${MULT.bull}x; bear = 25th percentile (${n1(V.anchor.p25)}x) x factor = ${n1(V.raw.bear)}x → ${MULT.bear}x (nearest half-turn). No blend with EID's own move and no growth uplift. Trough check on the metric: Sep-28E EBITDA (₹${n0(e28)} cr) is ${Math.round(e28 / 289 * 100)}% of the FY23 peak (₹289 cr) and above half of the prior three-year high, so it is not a trough year; FY25-26 were (₹54 cr and ₹95 cr vs ₹289 cr) and are not used.` },
    { exhibit: { type: 'table', title: 'Sugar EV/EBITDA set (EID outside the set): factor +47.1%', head: ['Peer', 'EV/EBITDA, 30-Sep-2026', 'Five-year median', 'Move', '25th pct', '75th pct'], rows: [...evRows,
      { hl: true, cells: ['**Median (factor / anchors)**', `${n1(V.peerNowMed)}x`, `**${n1(V.anchor.med)}x**`, `**${pc(V.fEv * 100)}**`, `**${n1(V.anchor.p25)}x**`, `**${n1(V.anchor.p75)}x**`] },
      ['Three-name set without Balrampur (sensitivity)', '–', `${n1(V.anchor3.med)}x`, pc(V.fEv3 * 100), `→ ${n1(V.MULT3.raw)}x`, `→ ${V.MULT3.base}x`]], source: 'Screener.in charts, tools/authoring/sector-factor.js (reproduced exactly), GAM Research' } },
    { exhibit: { type: 'table', title: 'Sugar P/E set: factor +42.5% (reproduced; not used in EID\'s SOTP)', head: ['Peer', 'P/E, 30-Sep-2026', 'Five-year median', 'Move'], rows: [...peRows, { hl: true, cells: ['**Median**', '', '', `**${pc(V.fPe * 100)}**`] }], source: 'Screener.in charts, tools/authoring/sector-factor.js' } },
    { h: 'Cross-checks (not weighted)' },
    { exhibit: { type: 'table', title: 'Cross-checks', head: ['Method', 'How', 'Value (₹/share)', 'vs target'], wide: [1], rows: [
      ['DCF of the business outside Coromandel + the stake', `FCFF (EBITDA - capex; no tax until losses are used) ₹${DCF.fcf.map(n0).join(' / ')} cr FY27-29E (half of FY27E), terminal ₹${n0(DCF.fcf30)} cr at ${DCF.wacc}% WACC and ${DCF.g}% growth: EV ₹${n0(DCF.ev)} cr vs ₹${n0(pSugar.value + X.pCpd.value + X.pNutra.value)} cr in the SOTP; + stake + investments - net debt = ₹${n0(DCF.ltv)} cr, less the ${DISC.base}% discount`, n0(DCF.tp), pc((DCF.tp / tp - 1) * 100)],
      ['P/E on consolidated EPS', `${PE.preExc}x (EID's own one-year-forward median since Apr-2021, EPS before exceptional items; reported EPS ${PE.reported}x) x Sep-28E EPS ₹${n1(eps28)}`, n0(peM.value), pc((peM.value / tp - 1) * 100)],
      ['P/E on reported EPS (sensitivity)', `${PE.reported}x x ₹${n1(eps28)}`, n0(PE.reported * eps28), pc((PE.reported * eps28 / tp - 1) * 100)],
    ], source: 'GAM Research' } },
    { p: `The DCF says the businesses outside Coromandel are worth less than the peer multiple implies (₹${n0(DCF.ev)} cr vs ₹${n0(pSugar.value + X.pCpd.value + X.pNutra.value)} cr): at ${MULT.base}x the market is paying for a sugar upcycle that a cash-flow view of EID's Tamil Nadu-heavy business does not support. The P/E cross-check is high because it capitalises our Coromandel model's EPS growth (+42% in FY28E) at EID's historical multiple; we rate Coromandel SELL, so we put no weight on it.` },
    { h: 'Scenarios and sensitivities' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['', 'Bear', 'Base', 'Bull'], rows: [
      ['Sugar EV/EBITDA (peer quartiles x factor)', `${MULT.bear}x`, `${MULT.base}x`, `${MULT.bull}x`], ['Sugar EBITDA margin vs base', `${sR.sugar.marginDelta} pts`, '–', `+${sB.sugar.marginDelta} pts`],
      ['Consumer products value (₹ cr)', n0(DS.cpd.bear), n0(DS.cpd.base), n0(DS.cpd.bull)], ['Holding-company discount (75th / median / 25th pct)', `${DISC.bear}%`, `${DISC.base}%`, `${DISC.bull}%`],
      ['Coromandel stake', 'at market', 'at market', 'at market'], ['Look-through value (₹ cr)', n0(DS.ltv.bear), n0(DS.ltv.base), n0(DS.ltv.bull)],
      { hl: true, cells: ['**Target**', '**{{scen.bear.tp|inr}}**', '**{{dcf.tp|inr}}**', '**{{scen.bull.tp|inr}}**'] }, ['Upside', '{{scen.bear.upside|chg}}', '{{dcf.upside|chg}}', '{{scen.bull.upside|chg}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Sensitivities (base parts, one change at a time)', head: ['Case', 'Look-through value (₹ cr)', 'Discount', 'Target (₹)', 'Upside', 'Rating', 'Note'], wide: [6], rows: SENS.map(s => [s.label, n0(s.ltv), `${n1(s.d)}%`, n0(s.tp), pc(s.up), s.rating, s.note]), source: 'GAM Research' } },
    { callout: `**Reading the sensitivities:** the bear case is above the price because the discount on ${X.ASOF_TXT} (${n1(H.now.disc)}%) was already wider than its 75th percentile; it keeps Coromandel at market. The real downside is Coromandel: at our own ₹1,310 target EID is worth ₹${n0(SENS[1].tp)} (${SENS[1].rating}), and with the discount also staying where it is, ₹${n0(SENS[6].tp)}. ${ruleText}` },
  ],
};
module.exports = { valuation };
