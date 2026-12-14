// P&G Hygiene and Health Care report, part 5b: the forward-P/E history and the year each date is matched to, valuation
// sensitivities with the rating each would give, scenarios, DCF detail, risks & honest summary.
const X = require('./PGHH.ctx');
const { ratingFor } = require('../../src/ratings');
const { C, F, V, AS, SC, n0, n1, n2, pc, pc1, price, mv, HB, HW, HV, HAM, HBRK, HA24, H12, sWk, FWDFY, peFY27, peFY28, peSep28, peTtm, SET_FACTOR, FBRK, F12, ownDr, k, MULT, epsSep, val, keV, SENS, evHist, HEV, EVM, evTtmNow, rating, ruleText, buyBelow, sellAbove, divYield, SHARES, hpcPeers, HPC_PEERS, CHANGE, shortDate, D, ST } = X;
const epsNow = (F.eps[0] + F.eps[1]) / 2; // half FY27E + half FY28E, the one-year-forward EPS today (like for like with Sep-28E a year from now)
const up = v => (v / price - 1) * 100, TX = C.tax, r10 = v => Math.round(v / 10) * 10, perPt = F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES;
const line = (view, mult, v, why) => [view, mult, n0(v), pc(up(v)), ratingFor(up(v)), why], row = (view, m, why, note = '') => line(view, `${m}x${note}`, val(m), why);

const valuationMore = [
  { h: 'The forward P/E history, and which year each date is matched to' },
  { pair: [
    { type: 'line', title: `Forward P/E: 60-75x for four years, ${n1(peFY28)}x now`, unit: 'Price ÷ EPS of the next full 12-month year (x), every weekly close', x: sWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS by 12-month year (June years to Jan-2025, March years after); GAM estimates FY27-28E' },
    { type: 'line', title: `EV/EBITDA: median ${n1(HEV.med)}x, ${n1(evTtmNow)}x now`, unit: 'Market value less cash ÷ trailing four-quarter EBITDA (x)', x: evHist.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: evHist.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices, quarterly margins and balance sheets; GAM Research' },
  ] },
  { exhibit: { type: 'table', title: 'Forward year used for each period of dates (financial-year change approved 23-Jan-2025)', head: ['Dates', 'Calendar then', 'Forward year', 'EPS (₹)', 'How we know the EPS', 'Median P/E (x)', 'Weeks'], rows: FWDFY.map(f => {
    const jun = f.key[0] === 'J', y = +f.key.slice(1);
    const dates = jun ? (y === 2022 ? 'Apr to Jun 2021' : y === 2026 ? `Jul-2024 to ${shortDate(CHANGE)}` : `Jul-${y - 2} to Jun-${y - 1}`) : (y === 2026 ? `${shortDate(CHANGE)} to Mar-2025` : y === 2028 ? 'Apr to Sep 2026' : `Apr-${y - 2} to Mar-${y - 1}`);
    return [dates, jun ? 'July-June' : 'April-March', f.name, n2(f.eps), f.rebuilt ? 'Never reported as a year: sum of four reported quarters' : y >= 2027 && !jun ? 'GAM estimate' : 'Reported', n1(f.med), String(f.n)];
  }), source: 'Annual reports and quarterly results; Screener.in prices; GAM Research. The nine-month FY2024-25 (EPS ₹196.11) is not used' } },
  { exhibit: { type: 'table', title: 'What other multiples would give, and the rating each would mean', head: ['View', 'Multiple', 'Value (₹)', 'vs price', 'Rating', 'Comment'], wide: [5], rows: [
    { hl: true, cells: ['**Base: own forward median × sector factor**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', `**${rating}**`, 'The house rule, as written'] },
    row(`Since Apr-2025 (${n1(HBRK.med)}x × peers' ${FBRK}%)`, SENS.brk, 'More believable: covers the period of flat sales'),
    row(`Last 12 months (${n1(H12.med)}x × peers' ${F12}%)`, SENS.w12, 'More believable, but a short window'),
    row(`Since Apr-2024 (${n1(HA24.med)}x × peers' −28.4%)`, SENS.a24, 'Includes the last months of the old multiple'),
    line('Motilal Oswal’s 35x on our Sep-28E EPS', '35x', val(35), 'The only dated street multiple'),
    line(`Today’s multiple held (price ÷ Sep-27E EPS of ₹${n1(epsNow)})`, `${SENS.today}x`, r10(price / epsNow * epsSep.base), 'No re-rating: the return is EPS growth only'),
    row(`PGHH's own de-rating (${pc1(ownDr)}) instead of the sector's`, SENS.own, 'Assumes the market is now right for good'),
    row('Halfway between sector and own de-rating', SENS.mid, 'We do not blend'),
    row('April-March years throughout', SENS.aprMar, `Median ${n1(HAM.med)}x; a different way to handle the year change`),
    row('Every weekly close, not every fifth', SENS.allWeeks, `Median ${n1(HW.med)}x`),
    row('EPS before one-off items', SENS.vrs, `Median ${n1(HV.med)}x`),
    row(`Home and personal care peers only (${pc1(hpcPeers)})`, SENS.hpc, `${HPC_PEERS.length} of the ten companies`),
    row('No sector factor', SENS.noFactor, 'Shows how much the factor takes off'),
    line('Base multiple on bear-case EPS', `${MULT.base}x`, r10(MULT.base * epsSep.bear), `Sep-28E EPS of ₹${n1(epsSep.bear)}`),
    line('EV/EBITDA cross-check', `${EVM.base}x EBITDA`, r10(mv('ev').value), 'Same old multiples; not independent'),
    line('DCF cross-check', '–', r10(mv('dcf').value), 'Cash flows only'),
  ], source: 'GAM Research. Rating bands: BUY at +15% or more, HOLD from −5% to +15%, SELL below −5%' } },
  { callout: `**So does the rating hold?** It is BUY on the rule, on both recent windows and on the one street multiple. It becomes HOLD if the multiple stays where it is today, or if PGHH's own de-rating is permanent, and SELL on the DCF. The call therefore rests on some recovery in the multiple, not on earnings growth alone. An EBITDA margin one point lower in FY28E and FY29E would take about ₹${n0(perPt * MULT.base / 10) * 10} off the target, far less than the choice of multiple.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2pp a year, EBITDA margin +2pp (EPS ₹${n0(SC.bull.eps[1])} in FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3pp a year, margin −3.5pp (EPS ₹${n0(SC.bear.eps[1])} in FY28E); ${MULT.bear}x (25th percentile × factor).`],
  ], source: 'GAM Research' } },
  { p: `**The bear case is not the floor.** It uses ${MULT.bear}x, the lower quarter of the five-year range, which is still far above today's ${n1(peFY28)}x. Bear-case EPS at today's ${SENS.today}x would be worth about ₹${n0(r10(SENS.today * epsSep.bear))}, ${n0(Math.abs(up(SENS.today * epsSep.bear)))}% below the price.` },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (6.5% + 0.8 × 6%)', '{{dcf.ke|pct}}'],
  ], source: `GAM Research. Revenue growth fades to ${AS.dcf.fadeGrowthTo}% and the EBITDA margin moves to ${AS.dcf.fadeMarginTo}% by FY42E; the ₹${n0(TX.contingent.mar26.total)} cr of disputed claims is not deducted` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: two good brands, one of them slipping, at half the old multiple. ${rating}, with low confidence in the size of the upside`,
  blocks: [
    { callout: `**What you are buying:** the leader in sanitary pads and the leader in cough and cold remedies, a 24-27% EBITDA margin, no debt and a ${n1(divYield)}% dividend yield from a business that needs almost no capital. **What you are not buying:** growth (${n1(X.compCagr('revenue', 2022, 2026))}% a year in sales since FY22), clear disclosure, or a settled management team.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS, ${n1(peFY27)}x FY27E and ${n1(peSep28)}x Sep-28E, after a 63% fall from the November 2023 peak. Our rule gives {{dcf.tp|inr}}. We would plan on ₹${n0(val(SENS.w12))}-${n0(val(SENS.brk))}, based on what investors have paid more recently. If nothing changes in the multiple, the return is about ${n0(up(price / epsNow * epsSep.base))}% plus the dividend.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Sales growth back above 4% for two quarters', 'Medium', 'Quarterly revenue; the September 2025 quarter (+1.3%) is an easy base'],
      ['Whisper’s share stops falling', 'Medium', 'Management comments; there is no regular disclosure'],
      ['Gross margin back above 61%', 'Medium', 'Crude, resin and pulp prices; cost of goods each quarter'],
      ['A price increase that sticks', 'Low-medium', 'Whisper pack prices; management calls it the last option'],
      ['FMCG shares re-rate', 'Low-medium', 'Peer P/E against five-year medians'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['New brands keep taking share and sales stay flat', 'Medium-high', `Bear case: growth 3pp a year lower, EPS ₹${n0(SC.bear.eps[1])} in FY28E`],
      ['Brand spending rises before sales do', 'High', `Each point of margin is about ₹${n1(perPt)} of FY28E EPS (${n1(perPt / F.eps[1] * 100)}%)`],
      ['The multiple does not recover', 'Medium-high', `At ${SENS.today}x the value in a year is ₹${n0(r10(price / epsNow * epsSep.base))}; on that view the stock is a HOLD`],
      ['Tax claims are lost', 'Low', `₹${n0(TX.contingent.mar26.total)} cr, about ₹${n0(TX.contingent.mar26.total / SHARES)} a share if all go against the company`],
      ['P&G raises royalties or prices inside the group', 'Low-medium', `Royalty was 5.0-5.4% of revenue in most years and 4.4% in FY26; a return to 5.4% would cost about ₹${n1(perPt)} of EPS`],
      ['The new team changes course', 'Medium', 'Heads of finance, sales and feminine care all started in July-August 2026'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act.** ${ruleText} On the rule the stock stays a BUY up to about ₹${n0(buyBelow)}. We would not wait for that level: on the more believable range we would stop buying near ₹${n0(r10(val(SENS.w12) / 1.15))}. The Q2FY27 results (due by mid-November 2026) are the first real test. Another quarter of falling sales would mean our FY27E is too high.` },
  ],
};

module.exports = { valuationMore, risks, _u: { V, D, ST, SET_FACTOR } };
