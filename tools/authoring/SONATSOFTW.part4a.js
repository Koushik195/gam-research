// SONATSOFTW report, part 4a: valuation blocks after the derivation: how firm the rating is, scenarios, the DCF cross-check
// and the peer table. Spread into the valuation chapter by SONATSOFTW.part4.js.
const X = require('./SONATSOFTW.ctx');
const { V, F, SC, n0, n1, pc1, ASOF_TXT, price, epsSep28, peMult, HB, F5, P, MULT, shortName, usdGrowth, SEG, SB, mcap, AS, buyBelow, sellAbove, rating, SENSV, OWN } = X;
const k = 1 + F5.pe / 100, t = 1 - AS.taxRate[1] / 100;
const { RULE } = require('../../src/ratings');
const tpHold = price * (1 + RULE.buy / 100), multToHold = tpHold / epsSep28; // lowest target that still makes the stock a BUY
const pmkt = price / epsSep28, bearEps = SC.bear.blend.methods.find(m => m.key === 'pe').metric, bullEps = SC.bull.blend.methods.find(m => m.key === 'pe').metric;
const bearAtMkt = Math.round(pmkt * bearEps / 10) * 10;
const holdRows = SENSV.slice(1).filter(s => X.ratingFor(s.up) !== rating).map(s => `${s.k.split(' (')[0].split(',')[0]} (${s.m}x, ${X.ratingFor(s.up)})`);
const ptIntl = SEG[1].intl * 0.01 * t, ptEps = ptIntl / F.shares; // one point of international margin, FY28E
const SO = P.SONATSOFTW || {};

const blocks = [
  { h: `How firm the ${rating} is` },
  { p: `Not firm. The target is ${pc1(V.upside)} from the ${ASOF_TXT} close and the rule's BUY line is +${RULE.buy}%, so on our numbers the stock is a BUY below ~₹${n0(buyBelow)} and a SELL only above ~₹${n0(sellAbove)}; it closed at ₹${price}. For the BUY to hold, the target must stay above ~₹${n0(tpHold)}: a multiple of at least ~${n1(multToHold)}x our Sep-28E EPS (we use ${peMult}x, and half a turn less gives a HOLD), or Sep-28E EPS no more than ~${n1(Math.abs((tpHold / peMult / epsSep28 - 1) * 100))}% below ours. One point of international EBITDA margin is ~₹${n0(ptIntl)} cr of FY28E profit, ~₹${n1(ptEps)} of EPS and ~₹${n0(ptEps * peMult)} a share at ${peMult}x: enough on its own to make the call a HOLD. Of the sensitivity rows, ${holdRows.length ? holdRows.join('; ') + ' fall below the BUY line' : 'none falls below the line'}. **The honest caveat:** the rule's own-history median (${n1(HB.med)}x) includes the FY24-25 period, when the market paid 30x and more for growth that did not arrive. Take those years out and the answer is a HOLD or a SELL. We publish the BUY because the rule as written gives it, and we flag that it is the weakest kind of BUY: a valuation call on a stock down ${Math.abs(OWN.move).toFixed(0)}% against its own five-year median, with no earnings upgrade behind it.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${AS.scenarios.bull.marginDelta} pt a year vs base (Sep-28E EPS ₹${n1(bullEps)}); multiple ${MULT.pe.bull}x (75th-percentile forward P/E since Apr-2021, ${n1(HB.p75)}x, × ${k.toFixed(3)}). The 75th percentile comes from the FY24-25 re-rating, so read this as what the stock was worth when the market believed in the growth, not as a forecast.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `International US$ revenue ${usdGrowth.map(g => pc1(g)).join(' / ')} (FY27-29E) at ₹${SB.inrPerUsd[0]} → ₹${SB.inrPerUsd[2]} per dollar and a ${SEG.map(s => s.intlM).join('% / ')}% margin; domestic gross contribution +${SB.domGcGrowthPct.join('% / +')}%; ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${AS.scenarios.bear.marginDelta} pts a year vs base (Sep-28E EPS ₹${n1(bearEps)}); multiple ${MULT.pe.bear}x (25th percentile, ${n1(HB.p25)}x, × ${k.toFixed(3)}).`],
    ['Bear at today\'s multiple (not the rule)', `₹${n0(bearAtMkt)}`, pc1((bearAtMkt / price - 1) * 100), `Bear-case EPS at the ${n1(pmkt)}x the market pays today: the downside if earnings fall short and the market does not re-rate the stock.`],
  ], source: 'GAM Research. The engine applies the scenario deltas from FY27E to consolidated revenue and margin; a 0.6-0.7 point move in the consolidated margin is about 2.3-2.6 points on the international margin.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net treasury at Mar-27 (cash and investments less borrowings and lease liabilities)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${V.ke}% (rf ${AS.dcf.rf}%, beta ${AS.dcf.beta}, ERP ${AS.dcf.erp}%), terminal growth ${AS.dcf.terminalGrowth}%; revenue growth fades to ${AS.dcf.fadeGrowthTo}% and the consolidated EBITDA margin to ${AS.dcf.fadeMarginTo}% by FY42E; capex ${AS.dcf.fadeCapexPctTo}% of revenue. No acquisition is modelled. The engine rounds the DCF value to the nearest ₹10; unrounded it is ₹${n0(X.mv('dcf').value)}, the figure in the cross-check table above.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed IT-services peers, the sector-factor set (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs five-year median', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...F5.rows.map(r => { const p = P[r.s]; return [shortName(r.s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(r.move), n1(p.evEbitda), p.roe + '%']; }),
    ...['BSOFT', 'ZENSARTECH', 'CYIENT'].filter(s => P[s]).map(s => { const p = P[s]; return [`${shortName(s)} (mid-cap, not in the set)`, n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), '–', n1(p.evEbitda), p.roe + '%']; }),
    { hl: true, cells: ['**Sonata Software**', `**${n0(mcap)}**`, `**${n0(X.A.sales[X.b])}**`, `**${SO.ebitdaMargin}%**`, `**${n1(OWN.cur)}**`, `**${pc1(OWN.move)}**`, `**${n1(OWN.curEv)}**`, `**${SO.roe}%**`] },
  ], source: 'Screener.in at the NSE close on 30-Sep-2026 (asof-peers); Tech Mahindra excluded from the set (FY24 trough, PLAYBOOK 7c). Sonata\'s EBITDA margin is on revenue that includes pass-through licence billing; market value on 28.0425 cr shares.' } },
];
module.exports = { blocks };
