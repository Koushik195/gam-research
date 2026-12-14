// JWL report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in JWL.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}).
const X = require('./JWL.ctx');
const { C, F, V, A, n0, n1, SQ, SA, b, price, OWN, WIN, MULT, ALT, altTp, epsSep, rating, latest, medTp, fwdNow, fwd27, mv, BL, YRS, LBL, LINES, seriesOn, repEps, FROM, grid, ASOF, pc, sector, SOTP } = X;
const P2 = require('./JWL.part2'), P3 = require('./JWL.part3'), P4 = require('./JWL.part4'), P5 = require('./JWL.part5'), P6 = require('./JWL.part6');
const OB = C.orderBook.history, obEnd = OB.at(-1)[1], vs = v => pc((v / price - 1) * 100);

const cover = {
  headline: 'The wagon boom is over, the next tender has not come, and the wheel plant is still a building site',
  lead: `Jupiter Wagons makes freight wagons, and wheelsets, brakes and truck bodies alongside them. FY26 was bad: a shortage of wheels cut wagon sales from 8,718 to 5,498, revenue fell 26% and EPS fell from ₹${n1(A.eps[b - 1])} to ₹${n1(A.eps[b])}. The order book has shrunk for nine quarters, to ₹${n0(obEnd)} cr, and we found no sign that the next large Railways tender had been floated. Jupiter is meanwhile borrowing to build a ₹2,600 cr wheel plant in Odisha, due in 2028. We forecast revenue of ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr and EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} (FY27-29E): a recovery, but not back to FY25. The street uses **P/E** (median target ₹${n0(medTp)}; no Buy). Our rule applies **${MULT.base}x** (the stock's ${n1(OWN.med)}x median forward P/E since April 2021, adjusted ${pc(sector)} for the move in railway stocks) to **Sep-28E EPS of ₹${n1(epsSep.base)}**, which gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The target is sensitive to the period used: prices since April 2023 alone give ₹${n0(altTp.since23)} (${vs(altTp.since23)}), also a SELL. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Orders are running out faster than they come in', p: `The book fell from ₹7,102 cr (Mar-2024) to ₹${n0(obEnd)} cr. Q1FY27 brought ₹475 cr of orders against ₹671 cr of revenue. Of ~7,400 wagons on order in March, only ~2,000 were for the Railways. A tender for about one lakh wagons has been reported, but not floated. Our FY28-29E numbers already assume it arrives.` },
    { h: 'FY26 was a real trough, and the recovery is partial', p: `One-offs explain only ~₹0.4 of the ₹5 fall in EPS. The rest is volume, fixed costs and losses at the battery and brake subsidiaries (₹54 cr). Q1FY27 revenue rose 46% but the EBITDA margin slipped to 9.7% from 13.0%, as materials cost more and wheelset sales collapsed to 1,282 from 5,290 in the quarter before.` },
    { h: 'Odisha brings debt first, profit later', p: `The plant will make 100,000 wheelsets a year, half for export, with Lucchini RS as partner. It is 65% debt-funded and 25% will belong to Lucchini and SIMEST. We see net debt of ~₹${n0(-F.treasury[2])} cr by Mar-2029, and almost no net profit from the plant in its first full year.` },
    { h: `Valuation: ${rating}, with a caveat on the number`, p: `At ₹${n0(price)} the stock trades at ${n1(fwd27)}x our FY27E EPS and ${n1(fwdNow)}x FY28E. The house rule gives ₹${n0(V.tp)}. Jefferies' method on our EPS gives ₹${n0(SOTP.atBook35)}; the period since April 2023 gives ₹${n0(altTp.since23)}; the most generous window gives ₹${n0(altTp.since24)}, a HOLD. No version gives a BUY.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): wagon count, wheelset recovery, and whether the margin is back above 11%.',
    'The large Railways wagon tender: the notice, the award and Jupiter\'s share. The biggest risk to our SELL.',
    'Closing of the Lucchini and SIMEST investment (~₹290 cr for 25% of JTRWF).',
    'Start of the Odisha axle line (guided for March 2027).',
    'Any new share sale under the QIP approval sought at the September 2026 AGM.',
  ],
};

const fwd = seriesOn(repEps, FROM, grid, true);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: boom, bust, and our partial recovery', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates' },
      { type: 'column', title: 'EPS stays below FY25 even in FY29E', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (FY21-22 on post-merger shares); GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Order book: nine quarters of decline', unit: 'Order book (₹ crore)', x: OB.map(o => o[0]), series: [{ name: 'Order book', values: OB.map(o => o[1]), fmt: 'num' }], labels: 'ends', source: 'Quarterly results presentations' },
      { type: 'column', title: 'Wagons sold per quarter: half the FY25 rate', unit: 'Wagons (number)', x: SQ.map(q => q.q), series: [{ name: 'Wagons', values: SQ.map(q => q.wagons), fmt: 'num' }], labels: 'all', source: 'Quarterly results presentations' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 16% two years ago, 10% now', unit: 'Consolidated EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.rev * 1000) / 10), fmt: 'pct' }], labels: 'ends', min: 6, max: 18, source: 'Screener.in (consolidated quarters)' },
      { type: 'stacked', title: 'Our revenue build: wheels add most in FY29E', unit: "Revenue by business (₹ '000 crore)", x: ['FY26', ...YRS], series: LINES.map(k => ({ name: LBL[k], values: ['FY26', ...YRS].map(y => Math.round(BL[y][k] / 100) / 10), fmt: 'n1' })), labels: 'none', source: 'AR FY26; GAM Research estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Forward P/E: a different price tag before and after 2023', unit: 'Price ÷ next full-year EPS (x)', x: [...fwd.map(x => x[0]), ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: WIN.since23.med, text: `Since Apr-2023: ${n1(WIN.since23.med)}x`, color: '#cf8f1f' }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); GAM estimates for FY27-28E. Medians leave out Apr-2024 to Mar-2026, which are on the collapsed FY26-27E EPS.' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jun-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM, since Apr-2023', 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), altTp.since23, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker views via the press (Jun-Aug 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};
if (!mv('ev') || ALT.since23 < MULT.base || SA.length !== 6) throw new Error('JWL research checks');

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.orders, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
