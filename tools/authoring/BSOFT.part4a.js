// BSOFT report, part 4a: valuation blocks after the derivation: how firm the rating is, scenarios, the DCF cross-check and
// the peer table. Spread into the valuation chapter by BSOFT.part4.js.
const X = require('./BSOFT.ctx');
const { V, F, SC, n0, n1, pc1, ASOF_TXT, price, epsSep28, peMult, HB, F5, P, MULT, shortName, usdGrowth, ebitM, UB, mcap, AS, buyBelow, sellAbove, rating, SENSV, ratingFor } = X;
const k = 1 + F5.pe / 100;
const { RULE } = require('../../src/ratings');
const tpHold = price * (1 + RULE.buy / 100), multToHold = tpHold / epsSep28; // lowest target that still makes the stock a BUY
const pmkt = price / epsSep28, bearEps = SC.bear.blend.methods.find(m => m.key === 'pe').metric, bullEps = SC.bull.blend.methods.find(m => m.key === 'pe').metric;
const bearAtMkt = Math.round(pmkt * bearEps / 10) * 10;
const sg = v => `${v >= 0 ? '+' : '−'}${n1(Math.abs(v))}%`;
const holdRows = SENSV.slice(1).filter(s => ratingFor(s.up) !== rating);

const blocks = [
  { h: `How firm the ${rating} is` },
  { p: `The target is ${pc1(V.upside)} from the ${ASOF_TXT} close; the rule's BUY line is +${RULE.buy}%, so on our numbers the stock is a BUY below ~₹${n0(buyBelow)} and a SELL only above ~₹${n0(sellAbove)}. To fall to HOLD at ₹${n0(price)} the target would need to be below ~₹${n0(tpHold)}: a multiple under ~${n1(multToHold)}x our Sep-28E EPS (vs ${peMult}x), or Sep-28E EPS ~${n1(Math.abs((tpHold / peMult / epsSep28 - 1) * 100))}% below ours at ${peMult}x. That is a thin margin. ${holdRows.length} of the ${SENSV.length - 1} sensitivity rows cross it: ${holdRows.map(s => `${s.k.split(' (')[0].split(',')[0]} (${s.m}x, ${ratingFor(s.up)})`).join('; ')}. The flagged post-break row is the one that matters: if the market's view since Apr-2025 is the new normal, the answer is HOLD.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${AS.scenarios.bull.marginDelta} pt a year vs base (Sep-28E EPS ₹${n1(bullEps)}); multiple ${MULT.pe.bull}x (75th-percentile forward P/E since Apr-2021, ${n1(HB.p75)}x, × ${k.toFixed(3)}).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `US$ revenue ${usdGrowth.map(sg).join(' / ')} (FY27-29E), rupee ₹${UB.inrPerUsd[0]} → ₹${UB.inrPerUsd[2]}; EBITDA margin ${AS.ebitdaMargin.join('% / ')}% (EBIT ${ebitM.map(m => n1(m)).join('% / ')}%); ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${AS.scenarios.bear.marginDelta} pts a year vs base (Sep-28E EPS ₹${n1(bearEps)}); multiple ${MULT.pe.bear}x (25th percentile, ${n1(HB.p25)}x, × ${k.toFixed(3)}).`],
    ['Bear at today\'s multiple (not the rule)', `₹${n0(bearAtMkt)}`, pc1((bearAtMkt / price - 1) * 100), `Bear-case EPS at the ${n1(pmkt)}x the market pays today: the downside if the market never re-rates the stock.`],
  ], source: 'GAM Research. Bull and bear multiples come from the same five-year history and the same sector factor.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of free cash flow (explicit years)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash (cash and investments less borrowings and leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${n1(V.ke)}% (rf ${AS.dcf.rf}%, beta ${AS.dcf.beta}, ERP ${AS.dcf.erp}%), terminal growth ${V.terminalGrowth ?? AS.dcf.tg}%; revenue growth fades to ${AS.dcf.fadeGrowthTo}% and EBITDA margin to ${AS.dcf.fadeMarginTo}% over ${AS.dcf.years} years; capex ${AS.dcf.fadeCapexPctTo}% of revenue.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed IT-services peers, the sector-factor set (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs five-year median', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...F5.rows.map(r => { const p = P[r.s]; return [shortName(r.s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(r.move), n1(p.evEbitda), p.roe + '%']; }),
    { hl: true, cells: ['**Birlasoft**', `**${n0(mcap)}**`, `**${n0(X.A.sales[X.b])}**`, `**${P.BSOFT.ebitdaMargin}%**`, `**${n1(P.BSOFT.pe)}**`, `**${pc1(X.OWN.move)}**`, `**${n1(P.BSOFT.evEbitda)}**`, `**${P.BSOFT.roe}%**`] },
  ], source: 'asof-peers (Screener.in, NSE close 30-Sep-2026). Birlasoft trailing multiples are on FY26-Q1FY27 earnings after the one-offs; its market value on 27.95 cr shares.' } },
];
module.exports = { blocks };
