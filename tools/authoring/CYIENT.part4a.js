// CYIENT report, part 4a: valuation blocks after the derivation: how firm the BUY is, scenarios, the DCF cross-check and the
// peer table. Spread into the valuation chapter by CYIENT.part4.js.
const X = require('./CYIENT.ctx');
const { V, F, SC, n0, n1, pc1, ASOF_TXT, price, epsSep28, F5, P, MULT, shortName, ebitM, mcap, AS, ASJ, buyBelow, sellAbove, rating, SENSV, R, SH } = X;
const { RULE } = require('../../src/ratings');
const b = R.base, tpHold = price * (1 + RULE.buy / 100), svcToHold = (tpHold - b.dlm - b.semis) / b.svcEps;
const dlmFall = (V.tp - tpHold) / (b.dlm / 0.8 * 0.8) * 100; // % fall in DLM's price that alone would cut the target to the HOLD line

const blocks = [
  { h: `How firm the ${rating} is` },
  { p: `The target is ${pc1(V.upside)} from the ${ASOF_TXT} close; on the rule (BUY ≥ +15%) the stock is a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}. To fall to HOLD at ₹${n0(price)} the target would need to drop below ~₹${n0(tpHold)}: a services multiple of ${n1(svcToHold)}x instead of ${b.mult}x, or Cyient DLM's share price falling ~${Math.round(Math.min(dlmFall, 100))}% with everything else unchanged. The two sensitivities that matter most go opposite ways: the last six months of history alone give a HOLD (₹${n0(SENSV[4].v)}); both regime-break windows give more (₹${n0(SENSV[2].v)}). The call is therefore a moderate BUY that depends on Cyient delivering FY28E, not a deep-value one.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${AS.scenarios.bull.marginDelta} pt a year vs base (Sep-28E EPS ₹${n1(R.bull.cons)}); services at ${R.bull.mult}x (75th percentile × factor); DLM and chips as in the base.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Organic DET −0.9% / +5% / +6% in dollars plus TAO; EBITDA margin ${AS.ebitdaMargin.map(v => (+v).toFixed(1)).join('% / ')}% (EBIT ${ebitM.map(n1).join('% / ')}%); services ${b.mult}x on ₹${n1(b.svcEps)}; DLM ₹${n0(b.dlm)}; chips ${b.semis < 0 ? "−" : ""}₹${n1(Math.abs(b.semis))}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${AS.scenarios.bear.marginDelta} pts a year vs base (Sep-28E EPS ₹${n1(R.bear.cons)}); services at ${R.bear.mult}x (25th percentile × factor).`],
  ], source: 'GAM Research. Bull and bear move both earnings and the services multiple; the DLM stake is held at the 30-Sep-2026 price less 20% in all three.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net treasury at Mar-27E (cash and investments less all debt incl. leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${V.ke}% (rf ${AS.dcf.rf}%, beta ${AS.dcf.beta}, ERP ${AS.dcf.erp}%), terminal growth ${AS.dcf.terminalGrowth}%; revenue growth fades to ${AS.dcf.fadeGrowthTo}% and EBITDA margin to ${AS.dcf.fadeMarginTo}% by FY42E; capex ${AS.dcf.fadeCapexPctTo}% of revenue. Cash flows are after minorities (via the tax-plus-minorities rate), so Cyient DLM is valued at its share of cash flow, not at market; FY28-29E cash flows carry the TAO earn-outs.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed IT-services peers, the sector-factor set (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs five-year median', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...F5.rows.map(r => { const p = P[r.s]; return [shortName(r.s), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', n1(p.pe), pc1(r.move), n1(p.evEbitda), n1(p.roe) + '%']; }),
    { hl: true, cells: ['**Cyient**', `**${n0(mcap)}**`, `**${n0(X.A.sales[X.b])}**`, `**${n1(P.CYIENT.ebitdaMargin)}%**`, `**${n1(P.CYIENT.pe)}**`, `**${pc1(X.OWN.move)}**`, `**${n1(P.CYIENT.evEbitda)}**`, `**${n1(P.CYIENT.roe)}%**`] },
  ], source: `asof-peers (Screener.in, NSE close 30-Sep-2026); Tech Mahindra excluded from the set (FY24 trough, PLAYBOOK 7c). Cyient market value on ${SH} cr post-buyback shares; its trailing multiples are on profit after one-offs.` } },
];
module.exports = { blocks };
