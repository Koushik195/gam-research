// Alok Industries report, part 5: the street (none) and the valuation. GAM Research decision (22-Dec-2026): the
// textile peers' EV/EBITDA on Sep-28E EBITDA less all claims is primary; it is below zero, so the target is a token
// floor of ₹1 a share (ALOKINDS.val.js). The house rule (own EV/Sales × sector move, BUY ₹30) is a flagged sensitivity.
const X = require('./ALOKINDS.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, rs, r1, price, mcap, mv, OWN, OWN_POST, evByFy, sectorMv, k, EVS, evMove, SET, SENSMV, shortName, MULT, POSTMULT, PEERMULT, SP, salesSep, ebSep,
  rating, ASOF_TXT, shares, evNow, claims, perShareAt, THIRD, PROMO, need, P, mcapMed, peerEvS, PRE, FLOOR, RULE, D0 } = X;
const nd = SP.find(p => p.name.startsWith('Less: net debt'));
const eqRaw = SP.reduce((s, p) => s + p.value, 0);
const atS = m => rs(perShareAt(m));
const atE = (m, eb = ebSep, waive = 0) => (eb * m - claims + waive) / shares; // peers' EV/EBITDA, all claims, optional waiver
const fl = v => Math.max(FLOOR, v);
const med5 = s => P[s].evEbitda / (1 + evMove[s] / 100);
const exW = X.medI(SET.filter(s => s !== 'WELSPUNLIV').map(s => P[s].evEbitda)), med5All = X.medI(SET.map(med5));
const hiP = Math.max(...SET.map(s => P[s].evEbitda));
// DCF grid without the engine's ₹10 rounding (meaningless for a ₹7 stock): same formula as src/forecast.js
const R = V.rows, last = R[R.length - 1], yrs = R.length, roll = Math.pow(1 + V.ke / 100, 0.5);
const dcfAt = (w, g) => { const pv = R.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + g / 100) / ((w - g) / 100) / Math.pow(1 + w / 100, yrs); return (pv + tv + V.netCash) / shares * roll; };
const WS = [-1, -0.5, 0, 0.5, 1].map(x => V.wacc + x), GS = [-1, -0.5, 0, 0.5, 1].map(x => V.terminalGrowth + x);
const basis = p => p.mult ? `Sep-28E EBITDA ₹${n0(p.metric)} cr` : p === nd ? `₹${n0(-p.metric)} cr net debt` : p.name.startsWith('Less: preference') ? 'AR FY26 note 43' : p.name.startsWith('Bull') ? 'Bull case only (₹0 in the base)' : `Top-up to ₹${FLOOR} × ${n1(shares)} cr shares`;
const B = PRE.bullF, BR = PRE.bearF;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker covers Alok Industries',
  blocks: [
    { p: `We found no broker research, target price or earnings estimate for Alok standing on ${ASOF_TXT}. ${D.street.note.replace('Searched (16-Dec-2026, for items dated to 30-Sep-2026)', 'We searched')} So there is no street method to follow and no consensus to compare with; the targets quoted on retail websites are not attributed to any broker and we do not use them.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'AR FY26; CARE Ratings (9-Jan-2026); press reports of 28-Aug and 4-Sep-2026; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: below zero on the textile peers' ${PEERMULT}x EBITDA; our {{dcf.tp|inr1}} target is a token floor, not a fundamental value`,
  blocks: [
    { h: 'Which method, and why' },
    { p: `Our rule is to value a stock the way the street does. Here there is no street. **P/E** cannot be used (a loss every year). **P/B** cannot be used (net worth −₹21,528 cr). **EV/EBITDA on the stock's own history** is meaningless: forward EBITDA has been between −₹89 cr and ₹564 cr against an enterprise value of ₹30,000-38,000 cr, so the multiple has run from 60x to over 1,000x. Our house rule would fall back on the stock's own forward **EV/Sales** history. But ${Math.round(evNow.debtShare * 100)}% of that enterprise value is debt and preference shares held at book by the two controlling shareholders, so the multiple only records that the shares used to be priced higher; it says nothing about the mills. **GAM Research has therefore decided to value Alok on what the market pays for the business itself:** the median trailing EV/EBITDA of the profitable textile companies on our Sep-28E EBITDA, less every claim that ranks ahead of the shares. The rule's EV/Sales result is shown below as a flagged sensitivity.` },
    { exhibit: { type: 'table', title: `The multiple: textile peers' trailing EV/EBITDA at the ${ASOF_TXT} close`, head: ['Company', 'EV/EBITDA now', 'Five-year median', 'Move'], rows: [
      ...SET.map(s => [shortName(s), `${n1(P[s].evEbitda)}x`, `${n1(med5(s))}x`, pc1(evMove[s])]),
      { hl: true, cells: ['**Median (to the nearest half-turn)**', `**${n2(X.peerEvEb)}x → ${PEERMULT}x**`, `${n1(med5All)}x`, pc1(SENSMV.evEbitda)] },
    ], source: `Peers' Screener files at the NSE close of ${ASOF_TXT}. Set at the top of ALOKINDS.ctx.js (RSWM and Indo Rama out for loss years; Page Industries in the retail set). Without Welspun Living (trough-distorted on P/E, as in the KPR Mill report) the median is ${n1(exW)}x, the same ${PEERMULT}x. Peers earn EBITDA margins of 8-19%; Alok earned 0.8% in FY26, so a peer multiple is generous to Alok.` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, basis(p), p.mult ? `${p.mult}x` : '–', n0(p.value), n2(p.perShare)]),
      { hl: true, cells: ['**Equity value before the floor**', `${rs(PRE.base)} a share`, '', n0(PRE.base * shares), n2(PRE.base)] },
      { hl: true, cells: ['**Target (floor; rounded to ₹0.5)**', '{{dcf.upside|chg}} vs CMP', '', `**${n0(eqRaw)}**`, '**{{dcf.tp|n2}}**'] },
    ], source: 'GAM Research. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E (model): all borrowings at book less cash; the preference dividend accruing after March 2026 reaches net debt through finance cost. The engine cannot floor a value, so the floor is an explicit top-up line.' } },
    { callout: `**What the ₹${FLOOR} floor is, and is not.** On fundamentals the shares are worth less than zero: ${rs(PRE.base)} a share on the peers' multiple and ${rs(mv('dcf').value)} on our DCF. A holder cannot lose more than the price, and a share in a company the controlling shareholders keep alive has some option value: on a waiver, conversion or merger that leaves something for minorities. We put a token ₹${FLOOR} a share (the face value) on that option. **It is not a valuation of the business and not a forecast**; we have no basis for a larger number, since nothing in the filings says Reliance intends to repair the equity. A floor of zero would give the same rating (SELL).` },
    { h: 'The claims ladder' },
    { exhibit: { type: 'table', title: `The claims ladder at the peers' ${PEERMULT}x EBITDA (₹ crore)`, head: ['Step', 'Amount', 'What is left'], wide: [0], rows: [
      [`Sep-28E EBITDA ₹${n0(ebSep)} cr × ${PEERMULT}x`, n0(need.fundEv), n0(need.fundEv)],
      ['Less: banks and outside lenders (Mar-2026: bank loans, working capital, Triumphant Victory loans and debentures)', n0(-THIRD), n0(need.fundEv - THIRD)],
      ['Less: owed to Reliance and JM Financial ARC (Mar-2026: assigned debt, preference shares, unpaid dividend and interest, demand loan)', n0(-PROMO), n0(need.fundEv - THIRD - PROMO)],
      ['Less: new borrowing to Sep-27E on our forecasts (losses and capex)', n0(-(claims - THIRD - PROMO)), n0(need.fundEv - claims)],
      { hl: true, cells: ['**Per share (before the floor)**', '', `**${rs((need.fundEv - claims) / shares)}**`] },
    ], source: 'GAM Research; AR FY26. The same claims as the target.' } },
    { exhibit: { type: 'table', title: `What would have to be true for ₹${n2(price)} to be justified by the business`, head: ['Test', 'Needed', 'Against'], wide: [0], rows: [
      ['Enterprise value implied by the price (market value + claims at Sep-27E)', `₹${n0(need.evAtPrice)} cr`, `${n2(need.evSales)}x Sep-28E revenue; ${n0(need.evEbitda)}x Sep-28E EBITDA`],
      [`EBITDA needed at the peers' ${PEERMULT}x if every claim is honoured`, `₹${n0(need.ebitdaAllClaims)} cr`, `${n0(need.ebitdaAllClaims / salesSep * 100)}% of our Sep-28E revenue; our estimate ₹${n0(ebSep)} cr`],
      [`EBITDA needed at ${PEERMULT}x if Reliance and JM Financial ARC waived everything owed to them at March 2026 (₹${n0(PROMO)} cr)`, `₹${n0(need.ebitdaNoPromo)} cr`, `A ${n1(need.ebitdaNoPromo / salesSep * 100)}% margin on Sep-28E revenue; Alok's best year since the rescue was 7.7% (FY22)`],
      ['Value per share if the assigned debt alone (₹17,384 cr) were waived, at the peers\' multiple', rs(atE(PEERMULT, ebSep, D0.assignedTotal)), 'Still below zero: preference shares, banks and other loans exceed the value of the business'],
    ], source: 'GAM Research. No waiver, conversion or redemption has been announced; these are tests, not forecasts.' } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks (₹ per share)', head: ['Method', 'Role', 'Basis', 'Base', 'Bull', 'Bear'], wide: [2], rows: [
      [`EV/EBITDA at the peers' ${PEERMULT}x, before the floor`, 'Primary', 'Sep-28E EBITDA − all claims (bull: promoter claims waived)', n2(PRE.base), n2(PRE.bull), n2(PRE.bear)],
      [`**Floored at ₹${FLOOR}**`, '**Target**', 'Token option value; not a fundamental value', '**{{dcf.blend.methods.0.value|n2}}**', '{{scen.bull.blend.methods.0.value|n2}}', '{{scen.bear.blend.methods.0.value|n2}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, discount rate {{dcf.ke|n1}}%, g 5%', '{{dcf.blend.methods.1.value|n2}}', '{{scen.bull.blend.methods.1.value|n2}}', '{{scen.bear.blend.methods.1.value|n2}}'],
      [`House rule: own EV/Sales ${RULE.mult}x (flagged; not used)`, 'Sensitivity', `Sep-28E revenue ₹${n0(salesSep)} cr − all claims`, `${n2(RULE.value)} (${RULE.rating})`, '–', '–'],
      { hl: true, cells: ['**12-month target**', '', '', '**{{dcf.tp|inr1}}** ({{dcf.upside|chg}})', '{{scen.bull.tp|inr1}}', '{{scen.bear.tp|inr1}}'] },
    ], source: 'GAM Research. A value below zero means the method leaves nothing for shareholders.' } },
    ...require('./ALOKINDS.part5b')({ X, atS, atE, fl, exW, med5All, hiP, B, BR }),
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow (FY28-37E)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|n2}}'],
      { hl: true, cells: ['**12-month DCF value**', `**${rs(mv('dcf').value)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate 11% (beta set to 0.75 so the engine\'s rate equals our blended cost of capital). The engine rounds DCF values to ₹10, which is meaningless for a ₹7 stock, so the grid below is computed with the same formula without rounding.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹ per share): discount rate down the side, terminal growth across', head: ['Rate \\ g', ...GS.map(g => n1(g) + '%')], rows: WS.map(w => [n1(w) + '%', ...GS.map(g => n2(dcfAt(w, g)))]), source: 'GAM Research (unrounded; same cash flows as the DCF above)' } },
    { callout: `**How to read the numbers together.** The DCF values the operations at ~₹${n0(V.ev)} cr and the peers' multiple at ~₹${n0(need.fundEv)} cr; the claims are ₹${n0(claims)} cr. On both, the shares have no value from the business, and even our bull case (every promoter claim waived, best margin since the rescue) only reaches ${rs(PRE.bull)}. The {{dcf.tp|inr1}} target is a token for the option value of the shares. The house rule's ₹${n1(RULE.tp)} is what the shares would fetch if the market again priced them as it did on average since 2021; the distance between the two is the price of one hope, that Reliance will restructure the claims in favour of ordinary shareholders. Rating: **${rating}**.` },
  ],
};

module.exports = { street, valuation };
