// ZENSARTECH report, part 4a: valuation blocks after the derivation: how firm the rating is, scenarios, the DCF cross-check and
// the peer table. Spread into the valuation chapter by ZENSARTECH.part4.js.
const X = require('./ZENSARTECH.ctx');
const { V, F, SC, n0, n1, pc1, ASOF_TXT, price, epsSep28, peMult, HB, F5, P, MULT, shortName, usdGrowth, ebitM, UB, mcap, AS, buyBelow, sellAbove, rating, SENSV, streetMult, FY26 } = X;
const k = 1 + F5.pe / 100, t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t;
const { RULE } = require('../../src/ratings');
const tpHold = price * (1 + RULE.buy / 100), multToHold = tpHold / epsSep28; // lowest target that still makes the stock a BUY
const pmkt = price / epsSep28, bearEps = SC.bear.blend.methods.find(m => m.key === 'pe').metric, bullEps = SC.bull.blend.methods.find(m => m.key === 'pe').metric;
const bearAtMkt = Math.round(pmkt * bearEps / 10) * 10;
const holdRows = SENSV.slice(1).filter(s => X.ratingFor(s.up) !== rating).map(s => `${s.k.split(' (')[0]} (${s.m}x)`);

const blocks = [
  { h: `How firm the ${rating} is` },
  { p: `Not very. The target is ${pc1(V.upside)} from the ${ASOF_TXT} close and the rule's BUY line is +${RULE.buy}%, so on our numbers the stock is a BUY below ~₹${n0(buyBelow)} and a SELL only above ~₹${n0(sellAbove)}. At ₹${price} the target needs to stay above ~₹${n0(tpHold)}: a multiple of at least ~${n1(multToHold)}x our Sep-28E EPS (we use ${peMult}x), or Sep-28E EPS no more than ~${n1(Math.abs((tpHold / peMult / epsSep28 - 1) * 100))}% below ours at ${peMult}x. A one-point lower EBITDA margin is ~₹${n0(ptPat)} cr of FY28E profit, ~₹${n1(ptPat / F.shares)} of EPS and ~₹${n0(ptPat / F.shares * peMult)} a share at ${peMult}x: enough on its own to turn the call into a HOLD. Of the sensitivity rows, ${holdRows.length ? holdRows.join(' and ') + ' fall below the line' : 'none falls below the line'}; the post-reset window (${SENSV[2].m}x) and the mid-cap factor (${SENSV[4].m}x) give more. **The honest caveat:** this is a valuation BUY on a stock with a weak growth record. The support is the cash (₹${n0(FY26.treasuryCr)} cr, ~${Math.round(FY26.treasuryCr / mcap * 100)}% of the market value) and a multiple that has fallen ${Math.abs(X.OWN.move).toFixed(0)}% from its own median, not an earnings upgrade: our EPS is below the street's.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${AS.scenarios.bull.marginDelta} pt a year vs base (Sep-28E EPS ₹${n1(bullEps)}); multiple ${MULT.pe.bull}x (75th-percentile forward P/E since Apr-2021, ${n1(HB.p75)}x, × ${k.toFixed(3)}).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `USD revenue +${usdGrowth.map(g => n1(g)).join('% / +')}% (FY27-29E), rupee ₹${UB.inrPerUsd[0]} → ₹${UB.inrPerUsd[2]}; EBITDA margin ${AS.ebitdaMargin.join('% / ')}% (EBIT ${ebitM.map(m => n1(m)).join('% / ')}%); ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${AS.scenarios.bear.marginDelta} pts a year vs base (Sep-28E EPS ₹${n1(bearEps)}); multiple ${MULT.pe.bear}x (25th percentile, ${n1(HB.p25)}x, × ${k.toFixed(3)}).`],
    ['Bear at today\'s multiple (not the rule)', `₹${n0(bearAtMkt)}`, pc1((bearAtMkt / price - 1) * 100), `Bear-case EPS at the ${n1(pmkt)}x the market pays today: the downside if the market never re-rates the stock. Treasury of ~₹${Math.round(FY26.treasuryCr / C_SH())} a share sits under both.`],
  ], source: 'GAM Research. The engine applies the scenario deltas from FY27E, so the bull FY27E margin is above what Q1FY27 makes likely; read the bull as a FY28-29E picture.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net treasury at Mar-27 (cash, investments and deposits less lease liabilities)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${V.ke}% (rf ${AS.dcf.rf}%, beta ${AS.dcf.beta}, ERP ${AS.dcf.erp}%), terminal growth ${AS.dcf.terminalGrowth}%; revenue growth fades to ${AS.dcf.fadeGrowthTo}% and EBITDA margin to ${AS.dcf.fadeMarginTo}% by FY42E; capex ${AS.dcf.fadeCapexPctTo}% of revenue; working capital ~${Math.round(F.owcPct)}% of revenue. No acquisition is modelled.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed IT-services peers, the sector-factor set (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs five-year median', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...F5.rows.map(r => { const p = P[r.s]; return [shortName(r.s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(r.move), n1(p.evEbitda), p.roe + '%']; }),
    ...['BSOFT', 'CYIENT'].map(s => { const p = P[s]; return [`${shortName(s)} (mid-cap, not in the set)`, n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), '–', n1(p.evEbitda), p.roe + '%']; }),
    { hl: true, cells: ['**Zensar**', `**${n0(mcap)}**`, `**${n0(X.A.sales[X.b])}**`, `**${P.ZENSARTECH.ebitdaMargin}%**`, `**${n1(P.ZENSARTECH.pe)}**`, `**${pc1(X.OWN.move)}**`, `**${n1(P.ZENSARTECH.evEbitda)}**`, `**${P.ZENSARTECH.roe}%**`] },
  ], source: 'asof-peers (Screener.in, NSE close 30-Sep-2026); Tech Mahindra excluded from the set (FY24 trough, PLAYBOOK 7c). Zensar market value on 22.7494 cr shares (asof-peers uses Screener\'s later share count).' } },
];
function C_SH() { return X.C.profile.sharesIssuedCr; }
module.exports = { blocks };
