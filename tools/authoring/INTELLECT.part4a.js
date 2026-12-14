// INTELLECT report, part 4a: valuation blocks after the derivation: how firm the BUY is, scenarios, the DCF cross-check and
// the peer table. Spread into the valuation chapter by INTELLECT.part4.js.
const X = require('./INTELLECT.ctx');
const { V, F, SC, n0, n1, pc1, ASOF_TXT, price, epsSep28, peMult, HB, F5, P, MULT, shortName, ebitM, mcap, AS, buyBelow, sellAbove, rating, SENSV, streetMult, mv } = X;
const k = 1 + F5.pe / 100, t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t;
const { RULE } = require('../../src/ratings');
const tpHold = price * (1 + RULE.buy / 100), multToHold = tpHold / epsSep28; // highest target that would still make the stock a HOLD
const pmkt = price / epsSep28, bearEps = SC.bear.blend.methods.find(m => m.key === 'pe').metric, bullEps = SC.bull.blend.methods.find(m => m.key === 'pe').metric;
const bearAtMkt = Math.round(pmkt * bearEps / 10) * 10;
const BK = ['OFSS', 'NEWGEN', 'INTELLECT'];

const blocks = [
  { h: `How firm the ${rating} is` },
  { p: `The target is ${pc1(V.upside)} from the ${ASOF_TXT} close; the rule's BUY line is +15%, so on our numbers the stock is a BUY below ~₹${n0(buyBelow)} and a SELL only above ~₹${n0(sellAbove)}. To fall to HOLD at ₹${n0(price)} the target would need to be below ~₹${n0(tpHold)}: a multiple under ~${n1(multToHold)}x our Sep-28E EPS (vs ${peMult}x), or Sep-28E EPS ~${n1(Math.abs((tpHold / peMult / epsSep28 - 1) * 100))}% below ours at ${peMult}x. Every multiple row stays above that line (the lowest, the post-break window, gives ${SENSV[3].m}x). Each 1 pt of EBITDA margin is ~₹${n0(ptPat)} cr of FY28E profit, ~₹${n1(ptPat / F.shares)} of EPS, worth ~₹${n0(ptPat / F.shares * peMult)} a share at ${peMult}x. **The honest caveat:** the BUY rests on the multiple method. The DCF (₹${n0(mv('dcf').value)}) says the stock is about fairly priced, and the bear case (a margin stuck near 19%) is below the price. The BUY needs Intellect to do what it has not done since FY22: grow profit per share.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${AS.scenarios.bull.marginDelta} pts a year vs base (Sep-28E EPS ₹${n1(bullEps)}); multiple ${MULT.pe.bull}x (75th-percentile forward P/E since Apr-2021, ${n1(HB.p75)}x, × ${k.toFixed(3)}).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +${F.salesGrowth.map(n1).join('% / +')}% (FY27-29E); EBITDA margin ${AS.ebitdaMargin.join('% / ')}% (EBIT ${ebitM.map(n1).join('% / ')}%); ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${AS.scenarios.bear.marginDelta} pts a year vs base (Sep-28E EPS ₹${n1(bearEps)}); multiple ${MULT.pe.bear}x (25th percentile, ${n1(HB.p25)}x, × ${k.toFixed(3)}).`],
    ['Bear at today\'s multiple (not the rule)', `₹${n0(bearAtMkt)}`, pc1((bearAtMkt / price - 1) * 100), `Bear-case EPS at the ${n1(pmkt)}x the market pays today.`],
  ], source: 'GAM Research. The rule\'s bull and bear multiples come from the same five-year history.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net treasury at Mar-27 (cash, deposits and investments less leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${n1(V.ke)}% (rf ${AS.dcf.rf}%, beta ${AS.dcf.beta}, ERP ${AS.dcf.erp}%), terminal growth ${AS.dcf.terminalGrowth}%; revenue growth fades to ${AS.dcf.fadeGrowthTo}% and EBITDA margin to ${AS.dcf.fadeMarginTo}% by FY42E; capex (mostly capitalised development) ${AS.dcf.fadeCapexPctTo}% of revenue; working capital ~${Math.round(F.owcPct)}% of revenue.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'The sector-factor set and the banking-software names (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs five-year median', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...F5.rows.map(r => { const p = P[r.s]; return [shortName(r.s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(r.move), n1(p.evEbitda), p.roe + '%']; }),
    ...X.FBS.rows.map(r => { const p = P[r.s]; return [`${shortName(r.s)} (banking software)`, n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(r.move), n1(p.evEbitda), p.roe + '%']; }),
    { hl: true, cells: ['**Intellect Design Arena**', `**${n0(mcap)}**`, `**${n0(X.A.sales[X.b])}**`, `**${P.INTELLECT.ebitdaMargin}%**`, `**${n1(P.INTELLECT.pe)}**`, `**${pc1(X.OWN.move)}**`, `**${n1(P.INTELLECT.evEbitda)}**`, `**${P.INTELLECT.roe}%**`] },
  ], source: `asof-peers (Screener.in, NSE close 30-Sep-2026). Intellect market value on 14.0176 cr shares (Jun-2026); trailing multiples on reported earnings. Street multiple for comparison: ${streetMult}x FY28E.` } },
];
module.exports = { blocks, BK };
