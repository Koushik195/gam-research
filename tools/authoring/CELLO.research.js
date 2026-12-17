// Cello World report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// segments, plants and costs, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in CELLO.ctx.js; forecast and valuation figures are live tokens ({{...}})
// that follow assumptions.json. As of 30-Sep-2026.
const X = require('./CELLO.ctx');
const { F, V, A, SA, SQ, n0, n1, pc, pc1, price, mv, MULT, epsSep, rating, medTp, Q1, Q1P, sa, C, D, ix, tpAt, sepNow, fwdNow, peakPx, withTp, shortDate, mosl, pl } = X;
const XM = X.X;
const P2 = require('./CELLO.part2'), P3 = require('./CELLO.part3'), P4 = require('./CELLO.part4'), P5 = require('./CELLO.part5'), P6 = require('./CELLO.part6');
const ipoChg = (price / C.listing.issuePrice - 1) * 100, fromPeak = (price / peakPx - 1) * 100;
const rev2426 = (Math.pow(sa('FY26').revenue / sa('FY24').revenue, 1 / 2) - 1) * 100;

const cover = {
  headline: `Cello has lost two-thirds of its value since 2024 and trades at ${n1(sepNow)}x Sep-28E EPS: the house rule gives BUY at ₹${n0(V.tp)}, far above the street, and only if the market pays again a multiple it has stopped paying`,
  lead: `Cello World sells Cello plasticware, bottles, flasks, glass and opal tableware (69% of FY26 revenue), Unomax and, since Q4FY26, Cello pens (16%), and moulded plastic furniture (15%) through 5,000+ distributors, 77% of it made in its own 14 plants. Since the Nov-2023 listing (offer for sale at ₹${C.listing.issuePrice}) revenue has grown only ${n1(rev2426)}% a year and the EBITDA margin fell from ${n1(sa('FY24').marginPct)}% (FY24) to ${n1(sa('FY26').marginPct)}% (FY26) and ${n1(Q1.ebitdaExOI / Q1.revenue * 100)}% in Q1FY27, as a new glass plant and steel-bottle lines ran below capacity. The stock is ${pc(fromPeak)} from its peak and ${pc(ipoChg)} vs the IPO price. On the house rule (own forward P/E since listing, moved with the peers) the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}); the street median is ₹${n0(medTp)} and our DCF ₹${n0(mv('dcf').value)}.`,
  arguments: [
    { h: 'A good franchise that stopped growing', p: `Cello is a 60-year-old household brand with a ~50% gross margin, net cash of ₹${n0(X.netCash26)} cr and 77% in-house manufacturing. But revenue grew ${n1(rev2426)}% a year in FY24-26, EPS fell from ₹16.16 (FY25) to ₹14.70 (FY26), and Q1FY27 revenue was flat (₹${n1(Q1.revenue)} cr) with profit down 9%. Consumerware fell ${n1((Q1.segments.consumerware / Q1P.segments.consumerware - 1) * -100)}% in Q1 after steel-bottle stock-outs and 7-20% price rises.` },
    { h: 'The fixes are in Cello\'s hands, mostly', p: `Management puts 3-3.5 points of lost margin on three things it controls: the Falna glass plant (~60% used; healthy profit at 70-75%), eight in-house steel-bottle lines (20-25 SKUs today, 50-55 planned; peak ~₹300 cr) and the Cello pen range (loss-making SKUs being cut). We model EBITDA margins of ${F.ebitdaMargin.map(n1).join(' / ')}% for FY27-29E, less than half the recovery management describes, and EPS of ₹${F.eps.map(n1).join(' / ')}.` },
    { h: 'Chinese imports and weak demand are not', p: 'Chinese glassware is being dumped below Cello\'s cost; gas for the furnace cost ~80% more in Q1FY27 than in March; polymer prices rose 12-20%. Management says no further price rises are possible. Furniture is a crowded, price-led business with no growth. FY27 guidance was withheld ("a tough year").' },
    { h: 'Valuation: the rule and the market disagree', p: `At ₹${n0(price)} Cello trades at ${n1(fwdNow)}x FY28E and ${n1(sepNow)}x Sep-28E EPS, against a ${n1(XM.HB.med)}x forward median since Dec-2023 (when it was a 15-25% grower). The peers' move over the same window is ${pc1(XM.FACTOR.pe)}, so the rule gives ${MULT.base}x and {{dcf.tp|inr}}. Cello's own de-rating (${pc1(XM.FACTOR.own)}) is far deeper than the peers': the last 12 months give ${XM.SENS.last12m}x (₹${n0(tpAt(XM.SENS.last12m))}), the brokers use 22-23x (₹${n0(tpAt(22))}-${n0(tpAt(23))} on our EPS) and the DCF ₹${n0(mv('dcf').value)}. We publish on the rule and flag the gap.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the festive quarter, whether consumerware returns to growth after the price rises, and whether management gives FY27 guidance as promised.',
    'Steel-bottle ramp-up: SKUs from 20-25 towards 50-55, and the extra lines planned for early FY28.',
    'Falna glass plant utilisation from ~60% towards 70-75% (management\'s level for healthy profit), against Chinese dumping; any anti-dumping action.',
    'Cello pen gross margin back to Unomax levels (management: "in the next couple of quarters").',
    'Any change of control: press reports of a promoter stake sale in Mar-2026 (unconfirmed) and Aug-2026 (Bain Capital; the company called it speculative); use of the ~₹710 cr of net cash for an acquisition.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const segQ = SQ.filter(q => q.q !== 'Q2+Q3FY26');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: fast to FY24, single digits since; we see 7-10% for FY27-29E', unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => A.sales[ix(y)]), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'Segments: consumerware two-thirds; writing jumps with the Cello pen brand', unit: '₹ crore', x: SA.map(r => r.fy), series: [{ name: 'Consumerware', values: SA.map(r => r.consumerware), fmt: 'num' }, { name: 'Writing instruments', values: SA.map(r => r.writing), fmt: 'num' }, { name: 'Moulded furniture', values: SA.map(r => r.furniture), fmt: 'num' }], labels: 'none', source: 'Q1FY27 investor presentation (segment revenue, Rs crore rounded)' },
    ] },
    { pair: [
      { type: 'line', title: 'Gross margin by segment: all three lower in FY26', unit: 'Gross margin (%)', x: SA.map(r => r.fy), series: [{ name: 'Consumerware', values: SA.map(r => r.gmConsumerware), fmt: 'pct' }, { name: 'Writing instruments', values: SA.map(r => r.gmWriting), fmt: 'pct' }, { name: 'Moulded furniture', values: SA.map(r => r.gmFurniture), fmt: 'pct' }], labels: 'last', min: 30, max: 65, source: 'Q1FY27 investor presentation' },
      { type: 'line', title: 'EBITDA margin by quarter: 26% (Q4FY24) to 19% (Q1FY27)', unit: 'EBITDA margin (%)', x: X.M.quarterly.labels, series: [{ name: 'EBITDA margin', values: X.M.quarterly.opm, fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: 'Screener.in (consolidated quarterly results; excludes other income)' },
    ] },
    { pair: [
      { type: 'column', title: 'Q1FY27 by segment: writing +52%, consumerware −8%, furniture −11%', unit: '₹ crore', x: segQ.map(q => q.q), series: [{ name: 'Consumerware', values: segQ.map(q => q.consumerware), fmt: 'num' }, { name: 'Writing instruments', values: segQ.map(q => q.writing), fmt: 'num' }, { name: 'Moulded furniture', values: segQ.map(q => q.furniture), fmt: 'num' }], labels: 'all', source: 'Company presentation; PL Capital Q1FY27 note (10-Aug-2026)' },
      { type: 'column', title: 'EPS: down in FY26 and FY27E, recovery in FY28-29E (our view)', unit: 'EPS (₹)', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EPS', values: [sa('FY24').eps, sa('FY25').eps, sa('FY26').eps, ...F.eps.map(e => Math.round(e * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'Company (FY25-26 restated on 22.55 cr shares; FY24 pre-scheme); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(fwdNow)}x FY28E now vs ${n1(XM.HB.med)}x median since Dec-2023`, unit: 'Price ÷ next full-year EPS (x)', x: XM.sBase.map(x => x[0]), series: [{ name: 'Forward P/E', values: XM.sBase.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; company EPS FY25-26 (restated), GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the cross-checks', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => s.broker.replace(' (Prabhudas Lilladher)', '').replace(' Institutional Equities', '')), 'Street median', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [...withTp.map(s => s.tp), medTp, Math.round(mv('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', source: `Broker notes ${shortDate(mosl.date)}-${shortDate(X.kotak.date)} (standing on 30-Sep-2026); GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.plants, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
