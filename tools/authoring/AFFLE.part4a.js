// AFFLE report, part 4a: valuation blocks after the derivation: how firm the HOLD is, scenarios, the DCF cross-check and the
// peer tables. Spread into the valuation chapter by AFFLE.part4.js.
const X = require('./AFFLE.ctx');
const { V, F, SC, n0, n1, pc1, ASOF_TXT, price, epsSep28, peMult, HB, F5, FINT, P, MULT, shortName, ebitM, mcap, AS, CB, buyBelow, sellAbove, rating, SENSV, streetMult, PG, INT } = X;
const k = 1 + F5.pe / 100, t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t;
const { RULE } = require('../../src/ratings');
const tpBuy = price * (1 + RULE.buy / 100), multToBuy = tpBuy / epsSep28; // lowest target that would make the stock a BUY
const pmkt = price / epsSep28, bearEps = SC.bear.blend.methods.find(m => m.key === 'pe').metric, bullEps = SC.bull.blend.methods.find(m => m.key === 'pe').metric;
const bearAtMkt = Math.round(pmkt * bearEps / 10) * 10;

const blocks = [
  { h: `How firm the ${rating} is` },
  { p: `The target is ${pc1(V.upside)} from the ${ASOF_TXT} close; the rule's BUY line is +15%, so on our numbers the stock is a BUY below ~₹${n0(buyBelow)} and a SELL only above ~₹${n0(sellAbove)}. To become a BUY at ₹${n0(price)} the target would need to reach ~₹${n0(tpBuy)}: a multiple of ~${n1(multToBuy)}x our Sep-28E EPS (vs ${peMult}x), or Sep-28E EPS ~${n1((tpBuy / peMult / epsSep28 - 1) * 100)}% above ours at ${peMult}x. None of the rule-based rows gets there (post-bubble ${SENSV[1].m}x, internet ${SENSV[2].m}x, last six months ${SENSV[3].m}x); only Affle's own move (${SENSV[4].m}x, not the rule) and the street's ${streetMult}x FY28E would. Each 1 pt of EBITDA margin is ~₹${n0(ptPat)} cr of FY28E profit, ~₹${n1(ptPat / F.shares)} of EPS, worth ~₹${n0(ptPat / F.shares * peMult)} a share at ${peMult}x. **The honest caveat:** this is a HOLD close to the BUY line; a quarter or two of 22-25% growth with a stable gross margin would lift our numbers enough to change it.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${AS.scenarios.bull.marginDelta} pt a year vs base (Sep-28E EPS ₹${n1(bullEps)}); multiple ${MULT.pe.bull}x (75th-percentile forward P/E since Apr-2021, ${n1(HB.p75)}x, × ${k.toFixed(3)}).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +${AS.revenueGrowth.join('% / +')}% (FY27-29E): conversions +${CB.conversionsGrowthPct.join('% / +')}%, CPCU +${CB.cpcuGrowthPct.map(x => x.toFixed(1)).join('% / +')}%; EBITDA margin ${AS.ebitdaMargin.join('% / ')}% (EBIT ${ebitM.map(m => n1(m)).join('% / ')}%); ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${AS.scenarios.bear.marginDelta} pt a year vs base (Sep-28E EPS ₹${n1(bearEps)}); multiple ${MULT.pe.bear}x (25th percentile, ${n1(HB.p25)}x, × ${k.toFixed(3)}).`],
    ['Bear at today\'s multiple (not the rule)', `₹${n0(bearAtMkt)}`, pc1((bearAtMkt / price - 1) * 100), `Bear-case EPS at the ${n1(pmkt)}x the market pays today.`],
  ], source: 'GAM Research. Bull and bear multiples are the 75th and 25th percentiles of the same five-year history times the same sector factor (PLAYBOOK 4).' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (cash, deposits and funds less debt; excl. the warrant money)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${n1(V.ke)}% (rf ${AS.dcf.rf}%, beta ${AS.dcf.beta}, ERP ${AS.dcf.erp}%), terminal growth ${AS.dcf.terminalGrowth}%; revenue growth fades to ${AS.dcf.fadeGrowthTo}% and EBITDA margin to ${AS.dcf.fadeMarginTo}% by FY42E; capex (capitalised software) ${AS.dcf.fadeCapexPctTo}% of revenue, D&A ${AS.dcf.depPctOfSales}%; working capital ~${Math.round(F.owcPct)}% of revenue. The engine discounts at the cost of equity (no debt).` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Indian internet/platform companies (the sensitivity set) at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs five-year median', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...FINT.rows.map(r => { const p = P[r.s]; return [shortName(r.s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(r.move), n1(p.evEbitda), p.roe + '%']; }),
    { hl: true, cells: ['**Affle 3i**', `**${n0(mcap)}**`, `**${n0(X.A.sales[X.b])}**`, `**${P.AFFLE.ebitdaMargin}%**`, `**${n1(P.AFFLE.pe)}**`, `**${pc1(X.OWN.move)}**`, `**${n1(P.AFFLE.evEbitda)}**`, `**${P.AFFLE.roe}%**`] },
  ], source: 'asof-peers (Screener.in, NSE close 30-Sep-2026); Affle market value on 14.09 cr shares in issue. Just Dial revenue is the latest year in its Screener file.' } },
  { exhibit: { type: 'table', title: 'Listed IT-services peers, the sector-factor set (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'FY26 growth', 'EBITDA margin', 'P/E (x)', 'vs five-year median', 'EV/EBITDA (x)'], rows: [
    ...F5.rows.map(r => { const p = P[r.s]; return [shortName(r.s), n0(p.mcapCr), n0(p.revenue), pc1(PG[r.s].fy26), p.ebitdaMargin + '%', n1(p.pe), pc1(r.move), n1(p.evEbitda)]; }),
  ], source: 'asof-peers (Screener.in, NSE close 30-Sep-2026); Tech Mahindra excluded from the set (FY24 trough, PLAYBOOK 7c). The set prices the market\'s view of Indian technology services; Affle grows 2-4x faster than most of it.' } },
];
module.exports = { blocks };
