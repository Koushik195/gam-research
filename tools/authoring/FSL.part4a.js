// FSL report, part 4a: valuation blocks after the derivation: how firm the rating is, scenarios, the DCF cross-check and
// the peer table. Spread into the valuation chapter by FSL.part4.js.
const X = require('./FSL.ctx');
const { V, F, SC, n0, n1, pc1, ASOF_TXT, price, epsSep28, peMult, HB, F5, FHC, P, MULT, shortName, mcap, AS, buyBelow, sellAbove, rating, SENSV, OWN, BUILD, FX } = X;
const k = 1 + F5.pe / 100, t = 1 - AS.taxRate[1] / 100;
const { RULE } = require('../../src/ratings');
const tpSell = price * (1 + RULE.sell / 100), tpBuy = price * (1 + RULE.buy / 100); // target below tpSell = SELL; at or above tpBuy = BUY
const pmkt = price / epsSep28, bearEps = SC.bear.blend.methods.find(m => m.key === 'pe').metric, bullEps = SC.bull.blend.methods.find(m => m.key === 'pe').metric;
const bearAtMkt = Math.round(pmkt * bearEps / 10) * 10;
const other = SENSV.slice(1).filter(s => X.ratingFor(s.up) !== rating).map(s => `${s.k.split(' (')[0].split(',')[0]} (${s.m}x, ${X.ratingFor(s.up)})`);
const ptM = F.sales[1] * 0.01 * t, ptEps = ptM / F.shares; // one point of EBITDA margin, FY28E
const fx1 = F.sales[1] * 0.01 * (F.ebitdaMargin[1] / 100) * t / F.shares; // EPS effect of a 1% weaker rupee on FY28E at constant margin (approximation)
const FS = P.FSL || {};

const blocks = [
  { h: `How firm the ${rating} is` },
  { p: `Not firm, and closer to a SELL than a BUY. The target is ${pc1(V.upside)} from the ${ASOF_TXT} close; the rule's SELL line is ${RULE.sell}% and its BUY line +${RULE.buy}%, so on our numbers the stock is a SELL above ~₹${n0(sellAbove)} and a BUY below ~₹${n0(buyBelow)}; it closed at ₹${price}. For the HOLD to survive at today's price the target must stay above ~₹${n0(tpSell)}: a multiple of at least ~${n1(tpSell / epsSep28)}x Sep-28E EPS (we use ${peMult}x; half a turn less gives ₹${n0(Math.round((peMult - 0.5) * epsSep28 / 10) * 10)}, a SELL), or Sep-28E EPS no more than ~${n1(Math.abs((tpSell / peMult / epsSep28 - 1) * 100))}% below ours. One point of EBITDA margin is ~₹${n0(ptM)} cr of FY28E profit, ~₹${n1(ptEps)} of EPS and ~₹${n0(ptEps * peMult)} a share at ${peMult}x. The rupee matters as much: we assume ₹${FX.fy28} per US$ in FY28E; each 1% stronger rupee takes roughly ₹${n1(fx1)} off FY28E EPS (our approximation). Of the sensitivity rows, ${other.length ? other.join('; ') : 'none'} give a different answer. **The honest caveat:** the base applies the IT sector's ${pc1(F5.pe)} de-rating to a BPM company whose own healthcare/BPM peers moved ${pc1(FHC.pe)} on short histories, and whose own multiple moved ${pc1(OWN.move)}. If the right discount is the BPM set's, the stock is a BUY at ₹${n0(SENSV.find(s => /Healthcare/.test(s.k)).v)}. We publish the HOLD because the rule, as applied in our Indegene report, says the nine-name IT set is the base for a company outside it.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${AS.scenarios.bull.marginDelta} pt a year vs base (Sep-28E EPS ₹${n1(bullEps)}); multiple ${MULT.pe.bull}x (75th-percentile forward P/E since Apr-2021, ${n1(HB.p75)}x, × ${k.toFixed(3)}).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `US$ revenue ${BUILD.map(r => pc1(r.usdGrowth)).join(' / ')} (FY27-29E) at ₹${FX.q2q4Fy27} → ₹${FX.fy29} per dollar; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${AS.scenarios.bear.marginDelta} pts a year vs base (Sep-28E EPS ₹${n1(bearEps)}); multiple ${MULT.pe.bear}x (25th percentile, ${n1(HB.p25)}x, × ${k.toFixed(3)}).`],
    ['Bear at today\'s multiple (not the rule)', `₹${n0(bearAtMkt)}`, pc1((bearAtMkt / price - 1) * 100), `Bear-case EPS at the ${n1(pmkt)}x the market pays today: the downside if earnings fall short and the market does not de-rate the stock further.`],
  ], source: 'GAM Research. The engine applies the scenario deltas from FY27E to revenue growth and EBITDA margin.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net treasury at Mar-27 (cash and investments less borrowings and lease liabilities; negative)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${V.ke}% (rf ${AS.dcf.rf}%, beta ${AS.dcf.beta}, ERP ${AS.dcf.erp}%), terminal growth ${AS.dcf.terminalGrowth}%; revenue growth fades to ${AS.dcf.fadeGrowthTo}% and the EBITDA margin to ${AS.dcf.fadeMarginTo}% by FY42E; capex incl. lease principal ${AS.dcf.fadeCapexPctTo}% of revenue. No acquisition is modelled. The engine rounds the DCF value to the nearest ₹10; unrounded it is ₹${n0(X.mv('dcf').value)}, the figure in the cross-check table above.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close: the IT sector-factor set and the healthcare/BPM set', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs own median', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...F5.rows.map(r => { const p = P[r.s]; return [shortName(r.s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(r.move), n1(p.evEbitda), p.roe + '%']; }),
    ...FHC.rows.map(r => { const p = P[r.s]; return [`${shortName(r.s)} (healthcare/BPM)`, n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(r.move), n1(p.evEbitda), p.roe + '%']; }),
    { hl: true, cells: ['**Firstsource**', `**${n0(mcap)}**`, `**${n0(X.A.sales[X.b])}**`, `**${FS.ebitdaMargin}%**`, `**${n1(OWN.cur)}**`, `**${pc1(OWN.move)}**`, `**${n1(OWN.curEv)}**`, `**${FS.roe}%**`] },
  ], source: `Screener.in at the NSE close on 30-Sep-2026 (asof-peers); Tech Mahindra excluded from the IT set (FY24 trough, PLAYBOOK 7c). P/E is Screener's trailing series (Firstsource 22.7x; ${n1(price / X.EPS26)}x on FY26 reported EPS). "vs own median" is the trailing P/E against the stock's own median since 30-Sep-2021 or listing. Firstsource market value on ${X.SH} cr shares in issue (asof-peers uses the EPS-implied ${n1(X.F.shares)} cr: ₹${n0(FS.mcapCr)} cr).` } },
];
module.exports = { blocks };
