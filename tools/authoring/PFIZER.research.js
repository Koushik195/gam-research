// Pfizer Ltd report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in PFIZER.ctx.js. Forecast
// and valuation figures are live tokens ({{...}}) or computed from the model, so they follow assumptions.json. As of 30-Sep-2026.
const X = require('./PFIZER.ctx');
const { F, V, SC, n0, n1, pc, pc1, SQ, QL, price, mv, MULT, HB, sBaseWk, epsSep, rating, withTp, peFY28, peSep28, SET_FACTOR, ownDr, derate, SET, shortName, shortDate, SA, YRS, post23, SENS, val, medTp, maxTp, mpShare, cashShare, streetSep, fromPeak, PEAK, BL, build } = X;
const P2 = require('./PFIZER.part2'), P3 = require('./PFIZER.part3'), P4 = require('./PFIZER.part4'), P5 = require('./PFIZER.part5'), P6 = require('./PFIZER.part6');
const post23Val = val(SENS.post23), r10 = v => Math.round(v / 10) * 10;

const cover = {
  headline: 'Pfizer Inc\'s Indian shop window: launches are working and the stock trades at 20x forward earnings, but the parent just took away a top-five brand; on the house rule {{dcf.upside|chg}} upside, and we would underwrite less',
  lead: `Pfizer Ltd is 63.92% owned by Pfizer Inc and sells its medicines and vaccines in India: ₹2,520 cr of FY26 revenue, an EBITDA margin of 35.9% (37.9% in Q1FY27), no debt and ₹${n0(X.netCashCo)} cr of net cash (~${Math.round(cashShare)}% of market value). Revenue grew only 2.4% a year since FY21 because the parent moved the Upjohn brands to Mylan; new products (Eliquis, Prevenar 20, hospital antibiotics) now drive growth while old brands shrink. On 7-Sep-2026 Pfizer stopped selling Minipress XL (~${n1(mpShare)}% of revenue, our estimate) after Pfizer Inc ended global manufacturing; Novartis paid Pfizer Inc ₹1,250 cr for the trademarks, the listed company got US$13.9 mn. At ₹${n0(price)} the stock is ${Math.abs(Math.round(fromPeak))}% below its 2025 peak and trades at ${n1(peSep28)}x Sep-28E EPS against a ${n1(HB.med)}x forward median since 2021. The street values Pfizer on **P/E** (28x FY28E). Applying **${MULT.base}x to Sep-28E EPS of ₹${n1(epsSep.base)}** (the ${n1(HB.med)}x median on EPS before one-offs × the pharma sector factor of 1.082) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The target is above every broker (median ₹${n0(medTp)}). The multiple stepped down after the Upjohn exit; on the post-Apr-2023 window the value is **₹${n0(post23Val)}**, which is the value we would underwrite. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The new products are working', p: 'Pfizer\'s IQVIA sales grew 12.9% in the year to Jun-26: Eliquis +21.5% (#1 NOAC), anti-infectives +69.6% (Magnex, Meronem, Zavicefta, Emblaveo), Prevenar 20 ₹116 cr in its first year. Q1FY27 revenue grew 8.3% and EBITDA 18%.' },
    { h: 'But the parent decides the shelf', p: `Old brands (Becosules, Gelusil, Prevenar 13) shrink 2-6% a year, and twice in four years the parent has taken established brands out: the Upjohn portfolio (FY23) and Minipress XL (Sep-2026). We cut FY27-28E revenue growth to {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} (8.5-9% without Minipress) and forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}.` },
    { h: 'A cash-rich, clean balance sheet', p: `No debt, ₹${n0(X.netCashCo)} cr of net cash, no royalty to the parent, capex ~₹25 cr a year, and a regular dividend raised to ₹75 for FY26 (45% of EPS before one-offs). ROE is only ~18% because of the cash.` },
    { h: 'Valuation: cheap on history and the street, priced for more exits', p: `${n1(peFY28)}x FY28E vs a ${n1(HB.med)}x forward median and the street's 28x; Pfizer's trailing P/E is ${Math.abs(ownDr).toFixed(1)}% below its five-year median while pharma is ${SET_FACTOR}% above. The rule gives ${MULT.base}x and {{dcf.tp|inr}}; the post-2023 window gives ₹${n0(post23Val)}, the street's 28x on our EPS ₹${n0(r10(streetSep))}. Only Pfizer's own de-rating (₹${n0(val(SENS.own))}) justifies today's price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Balance sheet', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter with part of the Minipress XL loss and the US$13.9 mn lump sum.',
    'Any further product moves by Pfizer Inc, in or out of the listed company (stock-exchange filings).',
    'Prevenar 20 and Eliquis monthly IQVIA trends; Emblaveo and Nurtec uptake.',
    'Cipla\'s performance with Corex, Dolonex and Neksium under the supply agreement.',
    'FY27 dividend (May-2027): payout on ₹3,000 cr+ of cash.',
    'Price policy: April-2027 WPI revision for NLEM drugs; any new NLEM list.',
  ],
};

const sortedPeers = [...SET].sort((a, c) => derate[c] - derate[a]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Quarterly revenue: +8.3% in Q1FY27', unit: 'Revenue from operations (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.revenue), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Screener.in quarterly results' },
      { type: 'stacked', title: 'Our build: products grow ~9%, Minipress XL disappears', unit: 'Revenue (₹ crore); FY26 Minipress split = GAM estimate', x: ['FY26', ...YRS], series: [{ name: 'Products excl. Minipress', values: [BL.base.products, ...build.products].map(Math.round), fmt: 'num' }, { name: 'Minipress XL', values: [BL.base.minipress, ...build.minipress].map(Math.round), fmt: 'num' }, { name: 'Group services', values: [BL.base.services, ...build.services].map(Math.round), fmt: 'num', color: '#7a7a7a' }], minLabel: 60, source: 'AR FY26 note 22; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 29% (FY24) to 36% (FY26); we hold 36.5-37%', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 20, max: 45, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'EPS before one-offs: ₹109 (FY21) to ₹166 (FY26); ~7% a year next', unit: 'EPS before exceptional items (₹); FY27-29E = GAM', x: [...SA.filter(a => a.fy !== 'FY20').map(a => a.fy), ...YRS], series: [{ name: 'EPS', values: [...SA.filter(a => a.fy !== 'FY20').map(a => a.epsBeforeOneOffs), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Annual reports; GAM' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFY28)}x on FY28E vs a ${n1(HB.med)}x median (${n1(post23.med)}x since Apr-2023)`, unit: 'Price ÷ next full-year EPS before one-offs (x), weekly', x: sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before exceptional items; GAM estimates FY27-28E' },
      { type: 'hbar', title: `Pharma re-rated (+${SET_FACTOR}%); Pfizer de-rated (${pc1(ownDr)})`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'GSK India', 'Pfizer'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => Math.round(derate[s] * 10) / 10), Math.round(derate.GLAXO * 10) / 10, Math.round(ownDr * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Pfizer', source: 'Screener.in P/E series; asof-peers.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (28/29-Jul-2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['CMP', 'DCF', 'Bear case', 'Street 28x on our EPS', 'Post-2023 multiple', 'GAM target', 'EV/EBITDA', 'Bull case'], series: [{ name: 'Value', values: [price, Math.round(mv('dcf').value), SC.bear.tp, r10(streetSep), post23Val, V.tp, Math.round(mv('ev').value), SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.vaccines, P3.internal, P3.hospitals, P3.parent, P3.pricing, P3.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
