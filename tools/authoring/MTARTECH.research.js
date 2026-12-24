// MTAR Technologies report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in MTARTECH.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./MTARTECH.ctx');
const { F, V, n0, n1, pc, price, mv, OWN, OWNB, MULT, ALT, altTp, epsSep, rating, medTp, latest, nBuy, tpMin, tpMax, fwd28, trailPe, epsCagr, BUS, Q1, SG } = X;
const P2 = require('./MTARTECH.part2'), P3 = require('./MTARTECH.part3'), P4 = require('./MTARTECH.part4'), P5 = require('./MTARTECH.part5'), P6 = require('./MTARTECH.part6');

const cover = {
  headline: 'Riding Bloom Energy\'s data-centre boom with a record order book; the house rule says BUY, but only on the stock\'s full history',
  lead: `MTAR Technologies machines fuel-cell hot boxes for Bloom Energy (its one customer above 10% of revenue, ${n1(BUS.topCustomer.shareFy26)}% in FY26, per AR note 40; the note does not name it), reactor assemblies for NPCIL, rocket-engine parts for ISRO and actuators and structures for defence and MNC aerospace customers. After two flat years (FY24-25) revenue grew 30% in FY26 and 130% in Q1FY27, the order book reached ₹${n0(Q1.orderBook)} cr and management guides +80% revenue for FY27 at a 24% margin. The street values it on **P/E (Motilal Oswal 50x FY28E, Arihant 45x FY29E, JM Financial 42x FY29E)**; targets range ₹${n0(tpMin)}-${n0(tpMax)} (median ₹${n0(medTp)}). Our EPS is in the brokers' range (₹{{F.eps.1|num}} for FY28E), but the stock's own forward P/E since 2021 is higher than theirs: **${MULT.base}x Sep-28E EPS of ₹${n0(epsSep.base)}** (own median ${n1(OWN.med)}x, moved by the defence sector's ${pc(X.sector)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. The rating rests on the window: since Apr-2024 the same method gives ~₹${n0(altTp.postBreak)} (SELL), and leaving out the FY24-25 dip years ~₹${n0(altTp.exDip)} (HOLD); we would underwrite nearer the latter.`,
  arguments: [
    { h: 'The demand is real and booked', p: `Order book ₹${n0(Q1.orderBook)} cr at 30-Jun-2026 (clean energy ₹${n0(Q1.orderBookCleanEnergy)} cr, nuclear ₹${n0(Q1.orderBookNuclear)} cr), plus ~₹3,100 cr of orders announced on 30-Jul-2026 for FY28 delivery and ₹127 cr of NPCIL orders in August. Capacity, not demand, sets the pace: fuel-cell Phase 2 from Oct-2026, Phase 3 ("multifold") by Mar-2027.` },
    { h: 'One customer decides', p: `The largest customer (Bloom, by our reading of AR note 40) bought ₹${n0(BUS.topCustomer.FY26)} cr of ₹865 cr in FY26. When its orders paused in FY24-25, MTAR's revenue went flat, the margin fell from 27% to 18% and EPS halved. Nuclear, aerospace and products should cut that share to about half by FY29E in our build, but only nuclear is backed by a firm order book.` },
    { h: 'Our numbers', p: `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E), EBITDA margin 24-25%, EPS ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} (~${Math.round(epsCagr)}% a year), between Arihant and Motilal Oswal. Working capital fell to 59 days at Jun-2026 on new payment terms; our engine keeps FY26's level, which overstates debt in the cross-checks.` },
    { h: 'The price is the question', p: `At ₹${n0(price)} MTAR trades at ${n1(trailPe)}x trailing and ${n1(fwd28)}x our FY28E EPS, after rising ~6x from Mar-2025. Its forward P/E has run from ${n1(OWN.min)}x to ${n1(OWN.max)}x since 2021 (median ${n1(OWN.med)}x; ${n1(OWNB.med)}x since Apr-2024). The brokers' 45-50x on our EPS gives ₹${n0(altTp.arihant)}-${n0(altTp.mosl)}; the DCF only ₹${n0(mv('dcf').value)} (₹${n0(X.DCFALT.owc100d)} with 100-day working capital).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): FY27 guidance (management hinted it could beat 80%), nuclear execution, working capital.',
    'Fuel-cell Phase 2 (Oct-2026) and Phase 3 (by Mar-2027) commissioning; oil & gas plant (Oct-2026).',
    'Further Bloom orders for FY28; Bloom\'s own capacity and data-centre contracts.',
    'Nuclear: refurbishment orders and the Mahi Banswara 4x700 MW EPC awards; new fast-breeder reactors.',
    'LCA Tejas Mk-1A actuator orders; SLB data-centre qualification and volume orders.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: flat FY24-25, then a step up we forecast to continue', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Fuel cells are 61-70% of revenue; products jumped in Q1FY27', unit: 'Revenue by sector (₹ crore)', x: ['Clean energy', 'Products & others', 'Aerospace & defence', 'Civil nuclear'], series: [{ name: 'FY26', values: [BUS.sectorsFy26.clean, BUS.sectorsFy26.products, BUS.sectorsFy26.aero, BUS.sectorsFy26.nuclear], fmt: 'num' }, { name: 'Q1FY27 x4', values: [BUS.sectorsQ1fy27.clean * 4, BUS.sectorsQ1fy27.products * 4, BUS.sectorsQ1fy27.aero * 4, BUS.sectorsQ1fy27.nuclear * 4].map(v => Math.round(v)), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (Jul-2026); Q1 annualised by GAM' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly revenue more than doubled in a year', unit: 'Revenue (₹ crore)', x: 'Q.labels', from: 'Q1FY25', series: [{ name: 'Revenue', ref: 'Q.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Order book: ₹2,582 cr to ₹5,143 cr in one quarter', unit: '₹ crore', x: ['Mar-2026', 'Jun-2026'], series: [{ name: 'Order book', values: [SG.quarterly[0].orderBook, SG.quarterly[1].orderBook], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 24% in Q1FY27, from 13% in Q2FY26', unit: 'EBITDA margin, excl. other income (%)', x: 'Q.labels', from: 'Q1FY25', series: [{ name: 'EBITDA margin', ref: 'Q.opm', fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'EPS: ₹30.6 in FY26; we forecast ~₹170 by FY29E', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since 2021, ${n1(OWNB.med)}x since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }], source: 'Screener.in prices (house sampling); actual EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker PDFs and press reports (May-Sep 2026); median ₹${n0(medTp)}, ${nBuy} of ${latest.length} Buy` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.clean, P3.others, P3.moat, p.financials, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
