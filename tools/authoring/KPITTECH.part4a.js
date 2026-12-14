// KPITTECH report, part 4a: valuation blocks after the derivation: how firm the BUY is, scenarios, the DCF cross-check and
// the peer table. Spread into the valuation chapter by KPITTECH.part4.js.
const X = require('./KPITTECH.ctx');
const { V, F, SC, n0, n1, pc1, ASOF_TXT, price, epsSep28, peMult, HB, F5, P, MULT, shortName, usdGrowth, ebitM, UB, mcap, AS, buyBelow, sellAbove, rating, SENSV, streetMult } = X;
const k = 1 + F5.pe / 100, t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t;
const mAt = m => Math.round(m * epsSep28 / 10) * 10;
const { RULE } = require('../../src/ratings');
const tpHold = price * (1 + RULE.buy / 100), multToHold = tpHold / epsSep28; // highest target that would still make the stock a HOLD
const pmkt = price / epsSep28, bearEps = SC.bear.blend.methods.find(m => m.key === 'pe').metric, bullEps = SC.bull.blend.methods.find(m => m.key === 'pe').metric;
const bearAtMkt = Math.round(pmkt * bearEps / 10) * 10;

const blocks = [
  { h: `How firm the ${rating} is` },
  { p: `The target is ${pc1(V.upside)} from the ${ASOF_TXT} close; the rule's BUY line is +15%, so on our numbers the stock is a BUY below ~₹${n0(buyBelow)} and a SELL only above ~₹${n0(sellAbove)}. To fall to HOLD at ₹${n0(price)} the target would need to be below ~₹${n0(tpHold)}: a multiple under ~${n1(multToHold)}x our Sep-28E EPS (vs ${peMult}x), or Sep-28E EPS ~${n1(Math.abs((tpHold / peMult / epsSep28 - 1) * 100))}% below ours at ${peMult}x. The post-break window (${SENSV[3].m}x), the last six months alone (${SENSV[4].m}x) and the street's ${streetMult}x all stay above that line; only KPIT's own five-year move (${SENSV[6].m}x, HOLD) and the pre-boom FY20-21 history (${SENSV[7].m}x) fall below it. Each 1 pt of EBITDA margin is ~₹${n0(ptPat)} cr of FY28E profit, ~₹${n1(ptPat / F.shares)} of EPS, worth ~₹${n0(ptPat / F.shares * peMult)} a share at ${peMult}x. **The honest caveat:** the BUY needs earnings to recover (FY28E EPS +${n1((F.eps[1] / F.eps[0] - 1) * 100)}% on FY27E) more than it needs a re-rating: at today's ${n1(price / epsSep28)}x Sep-28E the stock already discounts a fair part of the bad news, but if FY28 looks like FY27 the bear case is below the price.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${AS.scenarios.bull.marginDelta} pt a year vs base (Sep-28E EPS ₹${n1(bullEps)}); multiple ${MULT.pe.bull}x (75th-percentile forward P/E since Apr-2021, ${n1(HB.p75)}x, × ${k.toFixed(3)}).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `USD revenue ${usdGrowth.map(g => pc1(g)).join(' / ')} (FY27-29E), rupee ₹${UB.inrPerUsd[0]} → ₹${UB.inrPerUsd[2]}; EBITDA margin ${AS.ebitdaMargin.join('% / ')}% (EBIT ${ebitM.map(m => n1(m)).join('% / ')}%); ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${AS.scenarios.bear.marginDelta} pt a year vs base (Sep-28E EPS ₹${n1(bearEps)}); multiple ${MULT.pe.bear}x (25th percentile, ${n1(HB.p25)}x, × ${k.toFixed(3)}).`],
    ['Bear at today\'s multiple (not the rule)', `₹${n0(bearAtMkt)}`, pc1((bearAtMkt / price - 1) * 100), `Bear-case EPS at the ${n1(pmkt)}x the market pays today: the downside if the market never re-rates the stock.`],
  ], source: 'GAM Research. The rule\'s bull and bear multiples come from the same five-year history; the bear combines the 25th-percentile multiple with bear-case EPS and sits below the price. The last row shows the downside if the current multiple persists on bear-case EPS.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net treasury at Mar-27 (cash and investments less borrowings, leases and acquisition payables; ex the Qorix stake)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${V.ke}% (rf ${AS.dcf.rf}%, beta ${AS.dcf.beta}, ERP ${AS.dcf.erp}%), terminal growth ${AS.dcf.terminalGrowth ?? AS.dcf.tg}%; revenue growth fades to ${AS.dcf.fadeGrowthTo}% and EBITDA margin to ${AS.dcf.fadeMarginTo}% by FY42E; capex ${AS.dcf.fadeCapexPctTo}% of revenue; working capital ~${Math.round(F.owcPct)}% of revenue.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed IT-services peers, the sector-factor set (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs five-year median', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...F5.rows.map(r => { const p = P[r.s]; return [shortName(r.s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(r.move), n1(p.evEbitda), p.roe + '%']; }),
    { hl: true, cells: ['**KPIT**', `**${n0(mcap)}**`, `**${n0(X.A.sales[X.b])}**`, `**${P.KPITTECH.ebitdaMargin}%**`, `**${n1(P.KPITTECH.pe)}**`, `**${pc1(X.OWN.move)}**`, `**${n1(P.KPITTECH.evEbitda)}**`, `**${P.KPITTECH.roe}%**`] },
  ], source: 'asof-peers (Screener.in, NSE close 30-Sep-2026); Tech Mahindra excluded from the set (FY24 trough, PLAYBOOK 7c). KPIT trailing multiples are on reported (trailing four-quarter) earnings at the 30-Sep-2026 close.' } },
];
module.exports = { blocks };
