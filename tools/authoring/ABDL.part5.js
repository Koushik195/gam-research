// Allied Blenders report, part 5: our forecasts vs the street, and the street view. The valuation chapter is in
// ABDL.part5v.js (re-exported here) and its tail (scenarios, DCF, risks) in ABDL.part5b.js.
const X = require('./ABDL.ctx');
const { D, F, A, AS0, n0, n1, pc, ST, withTp, medTp, isec, baj, cho, jef, nom, jm, nuv, price, shortDate, LINES, FY26, marginCo, ND, b } = X;
const V5 = require('./ABDL.part5v');
const is = isec.est, bj = baj.est, dv = (a, c) => pc((a / c - 1) * 100), gr = (a, c) => `+${n1((a / c - 1) * 100)}%`;
const base = FY26.netRevenue, below = i => F.dep[i] + F.interest[i] - F.otherIncome[i], isBelow28 = is.ebitda.FY28E - is.pat.FY28E / 0.75;
const revCagr = X.cagr(A.sales[b], F.sales[2], 3), ebitdaCagr = X.cagr(A.ebitda[b], F.ebitda[2], 3);

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E; ${Math.abs(Math.round((F.eps[0] / isec.eps.FY27E - 1) * 100))}% below ICICI Direct for FY27 and ${Math.abs(Math.round((F.eps[1] / isec.eps.FY28E - 1) * 100))}% below for FY28 on slower revenue, a slower margin ramp and the cost of the capex`,
  blocks: [
    { exhibit: { type: 'table', title: `GAM vs the street (₹ crore; net revenue after excise, EBITDA before other income)`, head: ['', 'GAM FY27E', 'I-Direct FY27E', 'Bajaj FY27E', 'GAM FY28E', 'I-Direct FY28E', 'Bajaj FY28E', 'GAM FY29E'], rows: [
      ['Net revenue', '{{F.sales.0|num}}', n0(is.sales.FY27E), n0(bj.sales.FY27E), '{{F.sales.1|num}}', n0(is.sales.FY28E), n0(bj.sales.FY28E), '{{F.sales.2|num}}'],
      ['  growth', '{{F.salesGrowth.0|chg}}', gr(is.sales.FY27E, base), gr(bj.sales.FY27E, base), '{{F.salesGrowth.1|chg}}', gr(is.sales.FY28E, is.sales.FY27E), gr(bj.sales.FY28E, bj.sales.FY27E), '{{F.salesGrowth.2|chg}}'],
      ['EBITDA', '{{F.ebitda.0|num}}', n0(is.ebitda.FY27E), n0(bj.ebitda.FY27E), '{{F.ebitda.1|num}}', n0(is.ebitda.FY28E), n0(bj.ebitda.FY28E), '{{F.ebitda.2|num}}'],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', `${is.margin.FY27E.toFixed(1)}%`, `${bj.margin.FY27E.toFixed(1)}%`, '{{F.ebitdaMargin.1|pct}}', `${is.margin.FY28E.toFixed(1)}%`, `${bj.margin.FY28E.toFixed(1)}%`, '{{F.ebitdaMargin.2|pct}}'],
      ['Depreciation + interest − other income', n0(below(0)), 'n.d.', 'n.d.', n0(below(1)), `~${n0(isBelow28)} (implied)`, 'n.d.', n0(below(2))],
      ['Net profit', '{{F.pat.0|num}}', n0(is.pat.FY27E), n0(bj.pat.FY27E), '{{F.pat.1|num}}', n0(is.pat.FY28E), n0(bj.pat.FY28E), '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${isec.eps.FY27E.toFixed(1)}**`, `**${baj.eps.FY27E.toFixed(1)}**`, '**{{F.eps.1|n1}}**', `**${isec.eps.FY28E.toFixed(1)}**`, `**${baj.eps.FY28E.toFixed(1)}**`, '**{{F.eps.2|n1}}**'] },
      ['GAM vs broker, EPS', '', dv(F.eps[0], isec.eps.FY27E), dv(F.eps[0], baj.eps.FY27E), '', dv(F.eps[1], isec.eps.FY28E), dv(F.eps[1], baj.eps.FY28E), ''],
    ], source: 'ICICI Direct (25-Jul-2026); Bajaj Broking (8-May-2026, before Q4FY26 results); GAM Research' } },
    { bullets: [
      `**Revenue.** We have +{{F.salesGrowth.0|pct}} for FY27E against +${n1((is.sales.FY27E / base - 1) * 100)}% at ICICI Direct and "mid-teens" guidance. Q1 grew 6%; P&A volume has been flat for three quarters; management itself says Q2 is still hit by the supply shock. We model P&A volume +${AS0.businessLines.pa.volumeGrowth[0]}% and Mass Premium +${AS0.businessLines.mp.volumeGrowth[0]}%. Our FY26-29E revenue growth is ${n1(revCagr)}% a year; Choice has 17%.`,
      `**Margins.** FY27E {{F.ebitdaMargin.0|pct}} is on guidance ("in line with FY26") and close to both brokers (14.0%). FY28E {{F.ebitdaMargin.1|pct}} sits between Bajaj (15.0%) and ICICI Direct (16.5%); Nomura uses the guided 18% (company basis; ours is ${n1(marginCo[1])}%).`,
      `**Below EBITDA is where we differ most.** Depreciation and interest rise with a ₹${n0(F.capex[0] + F.capex[1])} cr two-year capex bill funded by debt: we have finance cost of ₹${F.interest[0]} cr and ₹${F.interest[1]} cr (₹135 cr in FY26, ₹115 cr before the tax-related interest) on net debt of ~₹${n0(ND[1])}-${n0(ND[2])} cr. ICICI Direct's FY28E profit implies ~₹${n0(isBelow28)} cr of depreciation and interest net of other income; ours is ₹${n0(below(1))} cr. Other income is built from recurring items only (₹${F.otherIncome[0]} cr vs ₹26 cr in FY26).`,
      `**Tax and minorities.** The reported tax rate stays near 29-30% while the luxury subsidiary loses money; our ${AS0.taxRate[0]}% is on profit attributable to owners (the partner bears a fifth of those losses).`,
      `**Growth.** EPS ₹{{F.eps.0|n1}} in FY27E is flat on FY26's ₹${n1(FY26.epsBeforeOneOffs)} before one-offs (+{{F.epsGrowth.0|pct}} on the reported ₹${FY26.eps}), then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}: ${n1(X.epsCagrFwd)}% a year FY26-29E on the clean base, ${n1(X.epsCagrRep)}% on the reported one (Nomura: 26%). By FY29E we are close to the street; we get there a year later.`,
      '**What would make us wrong (upside):** Telangana pays and re-prices; ICONiQ holds 30%+ growth while the relaunches work; the full 300bp of integration benefit arrives by FY28; equity is raised and debt cut. **Downside:** ICONiQ stalls or keeps cannibalising; ENA or glass turn; plants slip; luxury losses persist; a state changes its rules.',
    ] },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${withTp.length} targets from ₹${n0(Math.min(...withTp.map(s => s.tp)))} to ₹${n0(Math.max(...withTp.map(s => s.tp)))} (median ₹${n0(medTp)}), every one a Buy; the brokers that disclose a method use P/E at 40-44x forward EPS`,
  blocks: [
    { p: `Every broker in our sources rates ABD a Buy. The freshest view is **Nomura**, which initiated on 29-Sep-2026 at ₹${n0(nom.tp)} (EPS +26% a year FY26-29E; FY28 gross margin ~48% and EBITDA margin 18%, i.e. management's targets). After Q1FY27: **Choice** Buy ₹${n0(cho.tp)} (raised from ₹690; a DCF that implies 44.5x FY28E; revenue +17% and profit +42% a year FY26-29E) and **ICICI Direct** Buy ₹${n0(isec.tp)} (42x FY28E EPS of ₹${isec.eps.FY28E}). Before the results: **Jefferies** Buy ₹${n0(jef.tp)} (29-Jun-2026; it initiated in Sep-2025 on 44x Sep-27E EPS, calling ABD a "dark horse" while flagging "weak trends beyond ICONiQ White and high receivables"), **JM Financial** Buy ₹${n0(jm.tp)} (19-May-2026), **Bajaj Broking** ₹${n0(baj.tp)} (40x FY28E; 8-May-2026) and **Nuvama** Buy ₹${n0(nuv.tp)} (Mar-2026). The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} against the ₹${n0(price)} close: the share price has already passed ${withTp.filter(s => s.tp < price).length} of the ${withTp.length} targets. The street's case is management's case: premium mix to 50%, 18% margins by FY28 and ROCE of 23-25%. Nobody in our sources has a Hold or a Sell, and nobody discounts the plan.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes, call transcripts, AR FY26, India Ratings and press reports to 30-Sep-2026' } },
  ],
};

module.exports = { forecasts, street, valuation: V5.valuation };
